"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");

const {
  validateEmailAccess,
  signSessionToken,
  verifySessionToken,
  parseCsvList,
} = require("../lib/auth");
const { gradeSubmission } = require("../lib/grader");
const { sendToGoogleAppsScript } = require("../lib/gas");
const { COURSES, EXAM_DURATION_SEC } = require("../data/questions");
const { createApp } = require("../server");

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "eng51-test-"));
}

test("parseCsvList trims, lowercases, and optionally strips @", () => {
  assert.deepEqual(parseCsvList(" @SUT.AC.TH , gmail.com ", true), ["sut.ac.th", "gmail.com"]);
  assert.deepEqual(parseCsvList(" Alice@Test.com, bob@test.com "), ["alice@test.com", "bob@test.com"]);
});

test("validateEmailAccess validates format, domains, and whitelist", () => {
  assert.equal(validateEmailAccess("").ok, false);
  assert.equal(validateEmailAccess("not-an-email").ok, false);
  assert.equal(validateEmailAccess("Student@Example.com").email, "student@example.com");

  const domRestricted = validateEmailAccess("a@gmail.com", { allowedDomains: ["sut.ac.th"] });
  assert.equal(domRestricted.ok, false);

  const domAllowed = validateEmailAccess("b6612345@sut.ac.th", { allowedDomains: ["sut.ac.th"] });
  assert.equal(domAllowed.ok, true);

  const wlRejected = validateEmailAccess("other@sut.ac.th", {
    allowedEmails: ["vip@sut.ac.th"],
  });
  assert.equal(wlRejected.ok, false);
});

test("signSessionToken and verifySessionToken reject tampered tokens", () => {
  const secret = "super-secret-key-for-unit-test-123456";
  const token = signSessionToken({ email: "user@test.com", studentName: "Test" }, secret);
  const decoded = verifySessionToken(token, secret);
  assert.equal(decoded.email, "user@test.com");
  assert.equal(decoded.studentName, "Test");

  const tampered = token.slice(0, -2) + "xx";
  assert.equal(verifySessionToken(tampered, secret), null);
  assert.equal(verifySessionToken(token, "wrong-secret"), null);
});

test("gradeSubmission grades answers accurately and ignores invalid values", () => {
  const c0109 = COURSES["0109"];
  const allCorrect = {};
  for (const q of c0109.questions) {
    allCorrect[q.id] = q.answer;
  }
  const perfect = gradeSubmission(c0109, allCorrect, 1500, EXAM_DURATION_SEC);
  assert.equal(perfect.correct, 30);
  assert.equal(perfect.wrong, 0);
  assert.equal(perfect.skipped, 0);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.elapsedSec, EXAM_DURATION_SEC - 1500);
  assert.equal(perfect.elapsedFormatted, "20:00");

  const partial = gradeSubmission(
    c0109,
    { 1: c0109.questions[0].answer, 2: "ก", 3: "invalid-choice" },
    -50,
    EXAM_DURATION_SEC
  );
  assert.equal(partial.correct, 1);
  assert.equal(partial.wrong, 1);
  assert.equal(partial.skipped, 28);
  assert.equal(partial.elapsedSec, EXAM_DURATION_SEC);
  assert.equal(partial.elapsedFormatted, "45:00");
});

test("sendToGoogleAppsScript handles missing config, success, and Google login redirect", async () => {
  const unconfigured = await sendToGoogleAppsScript({ webhookUrl: "", payload: {} });
  assert.equal(unconfigured.sent, false);
  assert.equal(unconfigured.status, "not_configured");

  const redirectedToLogin = await sendToGoogleAppsScript({
    webhookUrl: "https://script.google.com/macros/s/abc/exec",
    payload: {},
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      url: "https://accounts.google.com/ServiceLogin",
      text: async () => "<html>Sign in</html>",
    }),
  });
  assert.equal(redirectedToLogin.sent, false);
  assert.equal(redirectedToLogin.status, "failed");
  assert.match(redirectedToLogin.message, /Anyone/);

  const okRes = await sendToGoogleAppsScript({
    webhookUrl: "https://script.google.com/macros/s/abc/exec",
    secret: "sec-1",
    payload: { email: "a@b.com" },
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      url: "https://script.googleusercontent.com/macros/echo",
      text: async () => JSON.stringify({ ok: true, message: "ส่งสำเร็จ" }),
    }),
  });
  assert.equal(okRes.sent, true);
  assert.equal(okRes.status, "sent");
});

test("Frontend HTML inline scripts have valid JavaScript syntax", () => {
  for (const rel of ["public/index.html", "public/admin.html"]) {
    const html = fs.readFileSync(path.join(__dirname, "..", rel), "utf8");
    const match = html.match(/<script>([\s\S]*?)<\/script>/);
    assert.ok(match, `Expected <script> block in ${rel}`);
    assert.doesNotThrow(() => new Function(match[1]), `Syntax error in ${rel}`);
  }
});

test("End-to-end API flow: login gate -> questions -> submit -> GAS webhook -> admin overview", async () => {
  const tmpDir = makeTempDir();
  const capturedWebhooks = [];

  const { server } = createApp({
    dataDir: tmpDir,
    sessionSecret: "integration-test-session-secret-012345",
    adminKey: "secret-admin-key",
    allowedDomains: ["sut.ac.th", "gmail.com"],
    gasWebhookUrl: "https://script.google.com/macros/s/mock/exec",
    gasSecret: "gas-secret-xyz",
    fetchImpl: async (url, init) => {
      capturedWebhooks.push({ url, body: JSON.parse(init.body) });
      return {
        ok: true,
        status: 200,
        url: "https://script.googleusercontent.com/macros/echo",
        text: async () => JSON.stringify({ ok: true, message: "Notified owner!" }),
      };
    },
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Unauthenticated access to questions & submit must be rejected
    const qUnauth = await fetch(`${baseUrl}/api/questions`);
    assert.equal(qUnauth.status, 401);

    const subUnauth = await fetch(`${baseUrl}/api/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId: "0109", answers: {} }),
    });
    assert.equal(subUnauth.status, 401);

    // 2. Disallowed domain must fail
    const badLogin = await fetch(`${baseUrl}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "user@yahoo.com" }),
    });
    assert.equal(badLogin.status, 400);

    // 3. Valid email login returns session cookie
    const goodLogin = await fetch(`${baseUrl}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "Student01@SUT.AC.TH", studentName: "นักศึกษาทดสอบ" }),
    });
    assert.equal(goodLogin.status, 200);
    const loginData = await goodLogin.json();
    assert.equal(loginData.user.email, "student01@sut.ac.th");

    const setCookie = goodLogin.headers.get("set-cookie");
    assert.ok(setCookie && setCookie.includes("eng51_session="));
    const cookiePair = setCookie.split(";")[0];

    // 4. Authenticated GET /api/questions succeeds
    const qAuth = await fetch(`${baseUrl}/api/questions`, {
      headers: { Cookie: cookiePair },
    });
    assert.equal(qAuth.status, 200);
    const qJson = await qAuth.json();
    assert.equal(qJson.courses["0109"].questions.length, 30);
    assert.equal(qJson.courses["0110"].questions.length, 30);

    // 5. Submit exam answers & verify server grading + GAS notification
    const answers = {};
    COURSES["0110"].questions.forEach((q, idx) => {
      answers[q.id] = idx < 24 ? q.answer : "ก";
    });
    const subRes = await fetch(`${baseUrl}/api/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookiePair,
      },
      body: JSON.stringify({
        courseId: "0110",
        answers,
        remainingSec: 2100,
      }),
    });
    assert.equal(subRes.status, 200);
    const subJson = await subRes.json();
    assert.equal(subJson.ok, true);
    assert.equal(subJson.submission.email, "student01@sut.ac.th");
    assert.equal(subJson.submission.courseCode, "ENG51 0110");
    assert.equal(subJson.submission.elapsedFormatted, "10:00");
    assert.equal(subJson.notification.sent, true);

    assert.equal(capturedWebhooks.length, 1);
    assert.equal(capturedWebhooks[0].body.secret, "gas-secret-xyz");
    assert.equal(capturedWebhooks[0].body.email, "student01@sut.ac.th");
    assert.equal(capturedWebhooks[0].body.correct, subJson.submission.correct);

    // 6. Admin endpoints enforce x-admin-key and return submission
    const adminNoKey = await fetch(`${baseUrl}/api/admin/overview`);
    assert.equal(adminNoKey.status, 401);

    const adminOk = await fetch(`${baseUrl}/api/admin/overview`, {
      headers: { "x-admin-key": "secret-admin-key" },
    });
    assert.equal(adminOk.status, 200);
    const adminData = await adminOk.json();
    assert.equal(adminData.stats.totalSubmissions, 1);
    assert.equal(adminData.submissions[0].email, "student01@sut.ac.th");

    const csvRes = await fetch(`${baseUrl}/api/admin/export.csv`, {
      headers: { "x-admin-key": "secret-admin-key" },
    });
    assert.equal(csvRes.status, 200);
    const csvText = await csvRes.text();
    assert.ok(csvText.includes("student01@sut.ac.th"));

    // 7. Favicon returns 204 (no 404 console error) and invalid JSON returns 400
    const favRes = await fetch(`${baseUrl}/favicon.ico`);
    assert.equal(favRes.status, 204);

    const badJsonRes = await fetch(`${baseUrl}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad json",
    });
    assert.equal(badJsonRes.status, 400);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("Netlify serverless function handler supports login, questions, submit, and admin overview", async () => {
  const { createNetlifyHandler } = require("../netlify/functions/api");
  const gasCalls = [];

  const handler = createNetlifyHandler({
    env: {
      ADMIN_KEY: "Nanthawat",
      GAS_WEBHOOK_URL: "https://script.google.com/macros/s/mock/exec",
      GAS_SECRET: "gas-sec",
    },
    fetchImpl: async (url, init) => {
      const payload = JSON.parse(init.body);
      gasCalls.push(payload);
      if (payload.type === "list") {
        return {
          ok: true,
          status: 200,
          url: "https://script.googleusercontent.com/macros/echo",
          text: async () =>
            JSON.stringify({
              ok: true,
              submissions: [
                {
                  email: "netlify-user@example.com",
                  courseCode: "ENG51 0109",
                  correct: 20,
                  total: 30,
                  percentage: 67,
                  elapsedFormatted: "15:00",
                },
              ],
            }),
        };
      }
      return {
        ok: true,
        status: 200,
        url: "https://script.googleusercontent.com/macros/echo",
        text: async () => JSON.stringify({ ok: true, message: "Saved & emailed" }),
      };
    },
  });

  // 1. Login
  const loginRes = await handler({
    httpMethod: "POST",
    path: "/api/login",
    headers: { "x-forwarded-proto": "https" },
    body: JSON.stringify({ email: "netlify-user@example.com", studentName: "Netlify Tester" }),
  });
  assert.equal(loginRes.statusCode, 200);
  const setCookie = loginRes.headers["Set-Cookie"];
  assert.ok(setCookie.includes("eng51_session="));
  assert.ok(setCookie.includes("Secure"));
  const cookiePair = setCookie.split(";")[0];

  // 2. Questions
  const qRes = await handler({
    httpMethod: "GET",
    path: "/api/questions",
    headers: { cookie: cookiePair },
  });
  assert.equal(qRes.statusCode, 200);
  const qBody = JSON.parse(qRes.body);
  assert.equal(qBody.courses["0109"].questions.length, 30);

  // 3. Submit
  const subRes = await handler({
    httpMethod: "POST",
    path: "/api/submit",
    headers: { cookie: cookiePair },
    body: JSON.stringify({
      courseId: "0109",
      answers: { 1: COURSES["0109"].questions[0].answer },
      remainingSec: 1800,
    }),
  });
  assert.equal(subRes.statusCode, 200);
  const subBody = JSON.parse(subRes.body);
  assert.equal(subBody.submission.correct, 1);
  assert.equal(subBody.notification.sent, true);

  // 4. Admin overview
  const adminRes = await handler({
    httpMethod: "GET",
    path: "/api/admin/overview",
    headers: { "x-admin-key": "Nanthawat" },
  });
  assert.equal(adminRes.statusCode, 200);
  const adminBody = JSON.parse(adminRes.body);
  assert.equal(adminBody.submissions.length, 1);
  assert.equal(adminBody.submissions[0].email, "netlify-user@example.com");
});

test("English Proficiency Exam has 50 valid 4-choice questions and grades 60-minute duration", () => {
  const eng = COURSES["english"];
  assert.ok(eng);
  assert.equal(eng.questions.length, 50);
  assert.equal(eng.durationSec, 3600);
  assert.deepEqual(eng.choiceKeys, ["ก", "ข", "ค", "ง"]);

  const allCorrect = {};
  for (const q of eng.questions) {
    assert.deepEqual(Object.keys(q.choices), ["ก", "ข", "ค", "ง"]);
    assert.ok(q.choices[q.answer], `Invalid answer on English Q${q.id}`);
    allCorrect[q.id] = q.answer;
  }

  const graded = gradeSubmission(eng, allCorrect, 3000, EXAM_DURATION_SEC);
  assert.equal(graded.correct, 50);
  assert.equal(graded.total, 50);
  assert.equal(graded.percentage, 100);
  assert.equal(graded.elapsedSec, 600);
  assert.equal(graded.elapsedFormatted, "10:00");

  // Choice "จ" must be ignored for 4-choice English exam
  const withInvalid = gradeSubmission(eng, { 1: "จ", 2: eng.questions[1].answer }, 3600, EXAM_DURATION_SEC);
  assert.equal(withInvalid.correct, 1);
  assert.equal(withInvalid.answered, 1);
});
