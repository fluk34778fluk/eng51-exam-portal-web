"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { loadEnv } = require("./lib/env");
const {
  SESSION_COOKIE_NAME,
  SESSION_TTL_MS,
  parseCsvList,
  validateEmailAccess,
  getSessionSecret,
  signSessionToken,
  verifySessionToken,
  parseCookies,
  buildCookieHeader,
  safeEqual,
} = require("./lib/auth");
const { gradeSubmission } = require("./lib/grader");
const { sendToGoogleAppsScript } = require("./lib/gas");
const { JsonStore } = require("./lib/store");
const { COURSES, EXAM_DURATION_SEC } = require("./data/questions");

const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

function sendJson(res, statusCode, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

function sendFile(res, filePath, contentType) {
  if (!fs.existsSync(filePath)) {
    sendJson(res, 404, { error: "Not Found" });
    return;
  }
  const content = fs.readFileSync(filePath);
  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": "no-cache",
  });
  res.end(content);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Payload too large"), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error("Invalid JSON body"), { statusCode: 400 }));
      }
    });
    req.on("error", (err) => reject(err));
  });
}

function csvEscape(val) {
  const s = String(val ?? "");
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function createApp(options = {}) {
  const rootDir = options.rootDir || __dirname;
  const dataDir = options.dataDir || path.join(rootDir, "data");
  const publicDir = options.publicDir || path.join(rootDir, "public");

  const config = {
    port: Number(options.port ?? process.env.PORT ?? 3000),
    sessionSecret: getSessionSecret(dataDir, options.sessionSecret ?? process.env.SESSION_SECRET),
    adminKey: options.adminKey ?? process.env.ADMIN_KEY ?? "eng51-admin-2026",
    allowedDomains: options.allowedDomains ?? parseCsvList(process.env.ALLOWED_EMAIL_DOMAINS, true),
    allowedEmails: options.allowedEmails ?? parseCsvList(process.env.ALLOWED_EMAILS, false),
    gasWebhookUrl: String(options.gasWebhookUrl ?? process.env.GAS_WEBHOOK_URL ?? "").trim(),
    gasSecret: String(options.gasSecret ?? process.env.GAS_SECRET ?? "").trim(),
    fetchImpl: options.fetchImpl || globalThis.fetch,
  };

  const store = new JsonStore(path.join(dataDir, "store.json"));

  function getSessionUser(req) {
    const cookies = parseCookies(req.headers.cookie);
    const token = cookies[SESSION_COOKIE_NAME];
    return verifySessionToken(token, config.sessionSecret);
  }

  function isAdminAuthorized(req) {
    const provided = req.headers["x-admin-key"];
    if (!provided || !config.adminKey) return false;
    return safeEqual(String(provided), String(config.adminKey));
  }

  async function handler(req, res) {
    const urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = urlObj.pathname;
    const method = (req.method || "GET").toUpperCase();

    try {
      // Static Pages
      if (method === "GET" && (pathname === "/" || pathname === "/index.html")) {
        sendFile(res, path.join(publicDir, "index.html"), "text/html; charset=utf-8");
        return;
      }
      if (method === "GET" && (pathname === "/admin" || pathname === "/admin.html")) {
        sendFile(res, path.join(publicDir, "admin.html"), "text/html; charset=utf-8");
        return;
      }
      if (method === "GET" && pathname === "/favicon.ico") {
        res.writeHead(204, { "Cache-Control": "public, max-age=86400" });
        res.end();
        return;
      }

      // Health check
      if (method === "GET" && pathname === "/api/health") {
        sendJson(res, 200, { ok: true, time: new Date().toISOString() });
        return;
      }

      // Current session info
      if (method === "GET" && pathname === "/api/me") {
        const user = getSessionUser(req);
        sendJson(res, 200, {
          authenticated: Boolean(user),
          user: user ? { email: user.email, studentName: user.studentName } : null,
          allowedDomains: config.allowedDomains,
          requiresWhitelist: config.allowedEmails.length > 0,
        });
        return;
      }

      // Email Login Gate
      if (method === "POST" && pathname === "/api/login") {
        const body = await readJsonBody(req);
        const check = validateEmailAccess(body.email, {
          allowedDomains: config.allowedDomains,
          allowedEmails: config.allowedEmails,
        });

        if (!check.ok) {
          sendJson(res, 400, { ok: false, error: check.error });
          return;
        }

        const studentName = String(body.studentName || "").trim().slice(0, 120);
        const token = signSessionToken(
          { email: check.email, studentName },
          config.sessionSecret
        );

        const ip =
          req.headers["x-forwarded-for"]?.toString().split(",")[0].trim() ||
          req.socket?.remoteAddress ||
          "";
        store.recordLogin({
          email: check.email,
          studentName,
          ip,
          userAgent: req.headers["user-agent"] || "",
        });

        console.log(`[LOGIN] ${check.email}${studentName ? ` (${studentName})` : ""}`);

        sendJson(
          res,
          200,
          {
            ok: true,
            user: { email: check.email, studentName },
          },
          {
            "Set-Cookie": buildCookieHeader(
              SESSION_COOKIE_NAME,
              token,
              Math.floor(SESSION_TTL_MS / 1000)
            ),
          }
        );
        return;
      }

      // Logout
      if (method === "POST" && pathname === "/api/logout") {
        sendJson(
          res,
          200,
          { ok: true },
          {
            "Set-Cookie": buildCookieHeader(SESSION_COOKIE_NAME, "", 0),
          }
        );
        return;
      }

      // Authenticated Question Bank
      if (method === "GET" && pathname === "/api/questions") {
        const user = getSessionUser(req);
        if (!user) {
          sendJson(res, 401, { ok: false, error: "กรุณาล็อกอินด้วยอีเมลก่อนเข้าทำข้อสอบ" });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          courses: COURSES,
          examDurationSec: EXAM_DURATION_SEC,
        });
        return;
      }

      // Authenticated user's submission history
      if (method === "GET" && pathname === "/api/my-submissions") {
        const user = getSessionUser(req);
        if (!user) {
          sendJson(res, 401, { ok: false, error: "กรุณาล็อกอินด้วยอีเมลก่อน" });
          return;
        }
        const mine = store.listSubmissions({ email: user.email }).filter((s) => s.email === user.email);
        sendJson(res, 200, { ok: true, submissions: mine });
        return;
      }

      // Submit & Grade Exam + Notify Owner via Google Apps Script
      if (method === "POST" && pathname === "/api/submit") {
        const user = getSessionUser(req);
        if (!user) {
          sendJson(res, 401, { ok: false, error: "กรุณาล็อกอินด้วยอีเมลก่อนส่งข้อสอบ" });
          return;
        }

        const body = await readJsonBody(req);
        const courseId = String(body.courseId || "");
        const courseObj = COURSES[courseId];
        if (!courseObj) {
          sendJson(res, 400, { ok: false, error: "ไม่พบรหัสวิชาที่ระบุ" });
          return;
        }

        const graded = gradeSubmission(
          courseObj,
          body.answers,
          body.remainingSec,
          EXAM_DURATION_SEC
        );

        const entry = store.recordSubmission({
          email: user.email,
          studentName: user.studentName || "",
          courseId,
          courseCode: graded.courseCode,
          courseTitle: graded.courseTitle,
          correct: graded.correct,
          wrong: graded.wrong,
          skipped: graded.skipped,
          answered: graded.answered,
          total: graded.total,
          percentage: graded.percentage,
          elapsedSec: graded.elapsedSec,
          elapsedFormatted: graded.elapsedFormatted,
          topicBreakdown: graded.topicBreakdown,
          answers: graded.answers,
          notification: { sent: false, status: "pending", message: "" },
        });

        const notification = await sendToGoogleAppsScript({
          webhookUrl: config.gasWebhookUrl,
          secret: config.gasSecret,
          fetchImpl: config.fetchImpl,
          payload: {
            type: "submission",
            submissionId: entry.id,
            email: entry.email,
            studentName: entry.studentName,
            courseId: entry.courseId,
            courseCode: entry.courseCode,
            courseTitle: entry.courseTitle,
            correct: entry.correct,
            wrong: entry.wrong,
            skipped: entry.skipped,
            total: entry.total,
            percentage: entry.percentage,
            elapsedSec: entry.elapsedSec,
            elapsedFormatted: entry.elapsedFormatted,
            topicBreakdown: entry.topicBreakdown,
            submittedAt: entry.submittedAt,
          },
        });

        store.updateSubmissionNotification(entry.id, notification);

        console.log(
          `[SUBMIT] ${entry.email} | ${entry.courseCode} | ${entry.correct}/${entry.total} (${entry.percentage}%) | GAS=${notification.status}`
        );

        sendJson(res, 200, {
          ok: true,
          submission: {
            id: entry.id,
            email: entry.email,
            studentName: entry.studentName,
            courseId: entry.courseId,
            courseCode: entry.courseCode,
            correct: entry.correct,
            wrong: entry.wrong,
            skipped: entry.skipped,
            total: entry.total,
            percentage: entry.percentage,
            elapsedSec: entry.elapsedSec,
            elapsedFormatted: entry.elapsedFormatted,
            topicBreakdown: entry.topicBreakdown,
            verdictTitle: graded.verdictTitle,
            verdictAdvice: graded.verdictAdvice,
            submittedAt: entry.submittedAt,
          },
          notification,
        });
        return;
      }

      // Admin Overview API
      if (method === "GET" && pathname === "/api/admin/overview") {
        if (!isAdminAuthorized(req)) {
          sendJson(res, 401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
          return;
        }
        const courseId = urlObj.searchParams.get("courseId") || "";
        const email = urlObj.searchParams.get("email") || "";
        const submissions = store.listSubmissions({ courseId, email });
        const logins = store.listLogins({ limit: 100 });

        const uniqueEmails = new Set(submissions.map((s) => s.email));
        const avgPct =
          submissions.length > 0
            ? Math.round(
                submissions.reduce((sum, s) => sum + (s.percentage || 0), 0) /
                  submissions.length
              )
            : 0;

        sendJson(res, 200, {
          ok: true,
          gasConfigured: Boolean(config.gasWebhookUrl),
          allowedDomains: config.allowedDomains,
          stats: {
            totalSubmissions: submissions.length,
            uniqueExaminees: uniqueEmails.size,
            averagePercentage: avgPct,
            totalLogins: logins.length,
          },
          submissions,
          logins,
        });
        return;
      }

      // Admin Export CSV
      if (method === "GET" && pathname === "/api/admin/export.csv") {
        if (!isAdminAuthorized(req)) {
          sendJson(res, 401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
          return;
        }
        const submissions = store.listSubmissions();
        const header = [
          "วัน-เวลา (ISO)",
          "อีเมล",
          "ชื่อ/รหัส",
          "รหัสวิชา",
          "ถูก",
          "ผิด",
          "ไม่ตอบ",
          "คะแนนเต็ม",
          "เปอร์เซ็นต์",
          "เวลาที่ใช้",
          "สถานะแจ้งเตือน",
        ];
        const rows = submissions.map((s) => [
          s.submittedAt,
          s.email,
          s.studentName || "",
          s.courseCode,
          s.correct,
          s.wrong,
          s.skipped,
          s.total,
          `${s.percentage}%`,
          s.elapsedFormatted,
          s.notification?.status || "",
        ]);
        const csv =
          "\uFEFF" +
          [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\r\n");

        res.writeHead(200, {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="eng51-submissions.csv"',
          "Cache-Control": "no-store",
        });
        res.end(csv);
        return;
      }

      // Admin Test Google Apps Script Webhook
      if (method === "POST" && pathname === "/api/admin/test-gas") {
        if (!isAdminAuthorized(req)) {
          sendJson(res, 401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
          return;
        }
        const result = await sendToGoogleAppsScript({
          webhookUrl: config.gasWebhookUrl,
          secret: config.gasSecret,
          fetchImpl: config.fetchImpl,
          payload: {
            type: "test",
            email: "test-student@example.com",
            studentName: "ผู้สอบทดสอบระบบ",
            courseId: "0109",
            courseCode: "ENG51 0109",
            courseTitle: "Basic Integration — Test",
            correct: 27,
            wrong: 2,
            skipped: 1,
            total: 30,
            percentage: 90,
            elapsedSec: 1200,
            elapsedFormatted: "20:00",
            topicBreakdown: [],
            submittedAt: new Date().toISOString(),
          },
        });
        sendJson(res, 200, { ok: true, result });
        return;
      }

      // Admin Retry Notification
      if (method === "POST" && pathname === "/api/admin/retry-notify") {
        if (!isAdminAuthorized(req)) {
          sendJson(res, 401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
          return;
        }
        const body = await readJsonBody(req);
        const entry = store.getSubmissionById(String(body.id || ""));
        if (!entry) {
          sendJson(res, 404, { ok: false, error: "ไม่พบรายการผลสอบนี้" });
          return;
        }
        const notification = await sendToGoogleAppsScript({
          webhookUrl: config.gasWebhookUrl,
          secret: config.gasSecret,
          fetchImpl: config.fetchImpl,
          payload: {
            type: "submission",
            submissionId: entry.id,
            email: entry.email,
            studentName: entry.studentName,
            courseId: entry.courseId,
            courseCode: entry.courseCode,
            courseTitle: entry.courseTitle,
            correct: entry.correct,
            wrong: entry.wrong,
            skipped: entry.skipped,
            total: entry.total,
            percentage: entry.percentage,
            elapsedSec: entry.elapsedSec,
            elapsedFormatted: entry.elapsedFormatted,
            topicBreakdown: entry.topicBreakdown,
            submittedAt: entry.submittedAt,
          },
        });
        store.updateSubmissionNotification(entry.id, notification);
        sendJson(res, 200, { ok: true, notification });
        return;
      }

      sendJson(res, 404, { ok: false, error: "Endpoint not found" });
    } catch (err) {
      const status = err.statusCode || 500;
      console.error("[ERROR]", err);
      sendJson(res, status, { ok: false, error: err.message || "Internal Server Error" });
    }
  }

  const server = http.createServer(handler);
  return { server, config, store };
}

if (require.main === module) {
  loadEnv();
  const { server, config } = createApp();
  server.listen(config.port, () => {
    console.log(`==================================================`);
    console.log(`ENG51 Exam Portal is running!`);
    console.log(`- Exam Portal : http://localhost:${config.port}`);
    console.log(`- Admin Panel : http://localhost:${config.port}/admin`);
    console.log(
      `- GAS Webhook : ${config.gasWebhookUrl ? "Configured" : "Not configured (saving locally only)"}`
    );
    if (config.allowedDomains.length > 0) {
      console.log(`- Allowed Domains: ${config.allowedDomains.join(", ")}`);
    }
    console.log(`==================================================`);
  });
}

module.exports = { createApp };
