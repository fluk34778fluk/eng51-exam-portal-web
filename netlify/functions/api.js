"use strict";

const crypto = require("crypto");
const {
  SESSION_COOKIE_NAME,
  SESSION_TTL_MS,
  parseCsvList,
  validateEmailAccess,
  signSessionToken,
  verifySessionToken,
  parseCookies,
  buildCookieHeader,
  safeEqual,
} = require("../../lib/auth");
const { gradeSubmission } = require("../../lib/grader");
const { sendToGoogleAppsScript } = require("../../lib/gas");
const { COURSES, EXAM_DURATION_SEC } = require("../../data/questions");

function jsonResponse(statusCode, data, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
    body: JSON.stringify(data),
  };
}

function getHeader(headers, name) {
  if (!headers) return "";
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) return String(v || "");
  }
  return "";
}

function getConfig(env = process.env) {
  const adminKey = env.ADMIN_KEY || "Nanthawat";
  let sessionSecret = env.SESSION_SECRET || "";
  if (!sessionSecret || sessionSecret === "change-this-to-a-long-random-secret") {
    // Derive a deterministic fallback from ADMIN_KEY + GAS_SECRET so serverless cold starts stay consistent
    sessionSecret = crypto
      .createHash("sha256")
      .update(`eng51-session:${adminKey}:${env.GAS_SECRET || "default"}`)
      .digest("hex");
  }
  return {
    sessionSecret,
    adminKey,
    allowedDomains: parseCsvList(env.ALLOWED_EMAIL_DOMAINS, true),
    allowedEmails: parseCsvList(env.ALLOWED_EMAILS, false),
    gasWebhookUrl: String(env.GAS_WEBHOOK_URL || "").trim(),
    gasSecret: String(env.GAS_SECRET || "").trim(),
  };
}

function parseJsonBody(event) {
  if (!event || !event.body) return {};
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : String(event.body);
  if (!raw.trim()) return {};
  return JSON.parse(raw);
}

function csvEscape(val) {
  const s = String(val ?? "");
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

async function fetchSubmissionsFromGas(config, { courseId = "", email = "" } = {}, fetchImpl = globalThis.fetch) {
  if (!config.gasWebhookUrl) {
    return { configured: false, submissions: [] };
  }
  try {
    const res = await fetchImpl(config.gasWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "list",
        secret: config.gasSecret,
        courseId,
        email,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    const text = await res.text();
    const parsed = JSON.parse(text);
    if (parsed && parsed.ok && Array.isArray(parsed.submissions)) {
      return { configured: true, submissions: parsed.submissions };
    }
    return { configured: true, submissions: [], error: parsed?.error || "Failed to read Google Sheets" };
  } catch (err) {
    return { configured: true, submissions: [], error: err?.message || "GAS read error" };
  }
}

function createNetlifyHandler(options = {}) {
  const fetchImpl = options.fetchImpl || globalThis.fetch;

  return async function handler(event) {
    const config = getConfig(options.env || process.env);
    const method = (event.httpMethod || "GET").toUpperCase();
    const rawUrl = event.rawUrl || `https://localhost${event.path || "/"}`;
    const urlObj = new URL(rawUrl);
    let pathname = event.path || urlObj.pathname || "/";
    if (pathname.startsWith("/.netlify/functions/api")) {
      pathname = pathname.slice("/.netlify/functions/api".length) || "/";
      if (!pathname.startsWith("/api/")) pathname = `/api${pathname === "/" ? "" : pathname}`;
    }

    const proto = getHeader(event.headers, "x-forwarded-proto") || urlObj.protocol.replace(":", "");
    const isHttps = proto === "https";
    const cookieSuffix = isHttps ? "; Secure" : "";

    const getSessionUser = () => {
      const cookies = parseCookies(getHeader(event.headers, "cookie"));
      return verifySessionToken(cookies[SESSION_COOKIE_NAME], config.sessionSecret);
    };

    const isAdminAuthorized = () => {
      const provided = getHeader(event.headers, "x-admin-key");
      return Boolean(provided && config.adminKey && safeEqual(provided, config.adminKey));
    };

    try {
      if (method === "GET" && pathname === "/api/health") {
        return jsonResponse(200, { ok: true, platform: "netlify", time: new Date().toISOString() });
      }

      if (method === "GET" && pathname === "/api/me") {
        const user = getSessionUser();
        return jsonResponse(200, {
          authenticated: Boolean(user),
          user: user ? { email: user.email, studentName: user.studentName } : null,
          allowedDomains: config.allowedDomains,
          requiresWhitelist: config.allowedEmails.length > 0,
        });
      }

      if (method === "POST" && pathname === "/api/login") {
        let body;
        try {
          body = parseJsonBody(event);
        } catch {
          return jsonResponse(400, { ok: false, error: "Invalid JSON body" });
        }

        const check = validateEmailAccess(body.email, {
          allowedDomains: config.allowedDomains,
          allowedEmails: config.allowedEmails,
        });

        if (!check.ok) {
          return jsonResponse(400, { ok: false, error: check.error });
        }

        const studentName = String(body.studentName || "").trim().slice(0, 120);
        const token = signSessionToken(
          { email: check.email, studentName },
          config.sessionSecret
        );

        return jsonResponse(
          200,
          { ok: true, user: { email: check.email, studentName } },
          {
            "Set-Cookie":
              buildCookieHeader(SESSION_COOKIE_NAME, token, Math.floor(SESSION_TTL_MS / 1000)) +
              cookieSuffix,
          }
        );
      }

      if (method === "POST" && pathname === "/api/logout") {
        return jsonResponse(
          200,
          { ok: true },
          {
            "Set-Cookie": buildCookieHeader(SESSION_COOKIE_NAME, "", 0) + cookieSuffix,
          }
        );
      }

      if (method === "GET" && pathname === "/api/questions") {
        const user = getSessionUser();
        if (!user) {
          return jsonResponse(401, { ok: false, error: "กรุณาล็อกอินด้วยอีเมลก่อนเข้าทำข้อสอบ" });
        }
        return jsonResponse(200, {
          ok: true,
          courses: COURSES,
          examDurationSec: EXAM_DURATION_SEC,
        });
      }

      if (method === "GET" && pathname === "/api/my-submissions") {
        const user = getSessionUser();
        if (!user) {
          return jsonResponse(401, { ok: false, error: "กรุณาล็อกอินด้วยอีเมลก่อน" });
        }
        const gasRes = await fetchSubmissionsFromGas(config, { email: user.email }, fetchImpl);
        const mine = gasRes.submissions.filter(
          (s) => String(s.email || "").toLowerCase() === user.email.toLowerCase()
        );
        return jsonResponse(200, { ok: true, submissions: mine });
      }

      if (method === "POST" && pathname === "/api/submit") {
        const user = getSessionUser();
        if (!user) {
          return jsonResponse(401, { ok: false, error: "กรุณาล็อกอินด้วยอีเมลก่อนส่งข้อสอบ" });
        }

        let body;
        try {
          body = parseJsonBody(event);
        } catch {
          return jsonResponse(400, { ok: false, error: "Invalid JSON body" });
        }

        const courseId = String(body.courseId || "");
        const courseObj = COURSES[courseId];
        if (!courseObj) {
          return jsonResponse(400, { ok: false, error: "ไม่พบรหัสวิชาที่ระบุ" });
        }

        const graded = gradeSubmission(
          courseObj,
          body.answers,
          body.remainingSec,
          EXAM_DURATION_SEC
        );

        const submissionId = crypto.randomUUID();
        const submittedAt = new Date().toISOString();

        const notification = await sendToGoogleAppsScript({
          webhookUrl: config.gasWebhookUrl,
          secret: config.gasSecret,
          fetchImpl,
          payload: {
            type: "submission",
            submissionId,
            email: user.email,
            studentName: user.studentName || "",
            courseId,
            courseCode: graded.courseCode,
            courseTitle: graded.courseTitle,
            correct: graded.correct,
            wrong: graded.wrong,
            skipped: graded.skipped,
            total: graded.total,
            percentage: graded.percentage,
            elapsedSec: graded.elapsedSec,
            elapsedFormatted: graded.elapsedFormatted,
            topicBreakdown: graded.topicBreakdown,
            submittedAt,
          },
        });

        return jsonResponse(200, {
          ok: true,
          submission: {
            id: submissionId,
            email: user.email,
            studentName: user.studentName || "",
            courseId,
            courseCode: graded.courseCode,
            correct: graded.correct,
            wrong: graded.wrong,
            skipped: graded.skipped,
            total: graded.total,
            percentage: graded.percentage,
            elapsedSec: graded.elapsedSec,
            elapsedFormatted: graded.elapsedFormatted,
            topicBreakdown: graded.topicBreakdown,
            verdictTitle: graded.verdictTitle,
            verdictAdvice: graded.verdictAdvice,
            submittedAt,
          },
          notification,
        });
      }

      if (method === "GET" && pathname === "/api/admin/overview") {
        if (!isAdminAuthorized()) {
          return jsonResponse(401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
        }
        const courseId = urlObj.searchParams.get("courseId") || event.queryStringParameters?.courseId || "";
        const email = urlObj.searchParams.get("email") || event.queryStringParameters?.email || "";
        const gasRes = await fetchSubmissionsFromGas(config, { courseId, email }, fetchImpl);
        const submissions = gasRes.submissions;
        const uniqueEmails = new Set(submissions.map((s) => s.email));
        const avgPct =
          submissions.length > 0
            ? Math.round(
                submissions.reduce((sum, s) => sum + (Number(s.percentage) || 0), 0) /
                  submissions.length
              )
            : 0;

        return jsonResponse(200, {
          ok: true,
          gasConfigured: Boolean(config.gasWebhookUrl),
          allowedDomains: config.allowedDomains,
          stats: {
            totalSubmissions: submissions.length,
            uniqueExaminees: uniqueEmails.size,
            averagePercentage: avgPct,
            totalLogins: 0,
          },
          submissions,
          logins: [],
        });
      }

      if (method === "GET" && pathname === "/api/admin/export.csv") {
        if (!isAdminAuthorized()) {
          return jsonResponse(401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
        }
        const gasRes = await fetchSubmissionsFromGas(config, {}, fetchImpl);
        const submissions = gasRes.submissions;
        const header = [
          "วัน-เวลา",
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

        return {
          statusCode: 200,
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": 'attachment; filename="eng51-submissions.csv"',
            "Cache-Control": "no-store",
          },
          body: csv,
        };
      }

      if (method === "POST" && pathname === "/api/admin/test-gas") {
        if (!isAdminAuthorized()) {
          return jsonResponse(401, { ok: false, error: "รหัสผู้ดูแล (ADMIN_KEY) ไม่ถูกต้อง" });
        }
        const result = await sendToGoogleAppsScript({
          webhookUrl: config.gasWebhookUrl,
          secret: config.gasSecret,
          fetchImpl,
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
        return jsonResponse(200, { ok: true, result });
      }

      return jsonResponse(404, { ok: false, error: "Endpoint not found" });
    } catch (err) {
      return jsonResponse(500, { ok: false, error: err?.message || "Internal Server Error" });
    }
  };
}

exports.handler = createNetlifyHandler();
exports.createNetlifyHandler = createNetlifyHandler;
