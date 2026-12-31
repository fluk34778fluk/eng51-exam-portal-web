"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const SESSION_COOKIE_NAME = "eng51_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function parseCsvList(raw, stripAt = false) {
  if (!raw || typeof raw !== "string") return [];
  return raw
    .split(",")
    .map((item) => {
      let s = item.trim().toLowerCase();
      if (stripAt && s.startsWith("@")) s = s.slice(1);
      return s;
    })
    .filter(Boolean);
}

function validateEmailAccess(emailInput, { allowedDomains = [], allowedEmails = [] } = {}) {
  const email = String(emailInput || "").trim().toLowerCase();
  if (!email) {
    return { ok: false, error: "กรุณากรอกอีเมลก่อนเข้าใช้งาน" };
  }
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: "รูปแบบอีเมลไม่ถูกต้อง (ตัวอย่าง: student@example.com)" };
  }

  const domain = email.split("@")[1];

  if (allowedEmails.length > 0 && !allowedEmails.includes(email)) {
    return {
      ok: false,
      error: "อีเมลนี้ไม่อยู่ในรายชื่อที่ได้รับอนุญาตให้เข้าทำข้อสอบ",
    };
  }

  if (allowedDomains.length > 0 && !allowedDomains.includes(domain)) {
    return {
      ok: false,
      error: `อนุญาตเฉพาะอีเมลโดเมน: ${allowedDomains.map((d) => "@" + d).join(", ")}`,
    };
  }

  return { ok: true, email, domain };
}

function getSessionSecret(dataDir, envSecret) {
  if (envSecret && envSecret !== "change-this-to-a-long-random-secret") {
    return envSecret;
  }
  fs.mkdirSync(dataDir, { recursive: true });
  const secretFile = path.join(dataDir, ".session-secret");
  if (fs.existsSync(secretFile)) {
    const existing = fs.readFileSync(secretFile, "utf8").trim();
    if (existing.length >= 32) return existing;
  }
  const generated = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(secretFile, generated, { encoding: "utf8", mode: 0o600 });
  return generated;
}

function base64UrlEncode(str) {
  return Buffer.from(str, "utf8").toString("base64url");
}

function base64UrlDecode(str) {
  return Buffer.from(str, "base64url").toString("utf8");
}

function signSessionToken(payload, secret) {
  const now = Date.now();
  const data = {
    email: payload.email,
    studentName: payload.studentName || "",
    iat: now,
    exp: now + SESSION_TTL_MS,
  };
  const body = base64UrlEncode(JSON.stringify(data));
  const sig = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifySessionToken(token, secret) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig) return null;

  const expectedSig = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const data = JSON.parse(base64UrlDecode(body));
    if (!data || !data.email || typeof data.exp !== "number") return null;
    if (Date.now() > data.exp) return null;
    return {
      email: data.email,
      studentName: data.studentName || "",
      iat: data.iat,
      exp: data.exp,
    };
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== "string") return cookies;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

function buildCookieHeader(name, value, maxAgeSec) {
  const attrs = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSec}`,
  ];
  return attrs.join("; ");
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = {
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
};
