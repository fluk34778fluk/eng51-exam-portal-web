"use strict";

async function sendToGoogleAppsScript({
  webhookUrl,
  secret = "",
  payload,
  timeoutMs = 10000,
  fetchImpl = globalThis.fetch,
}) {
  const url = String(webhookUrl || "").trim();
  if (!url) {
    return {
      sent: false,
      status: "not_configured",
      message: "ยังไม่ได้ตั้งค่า GAS_WEBHOOK_URL (บันทึกผลลงเซิร์ฟเวอร์แล้ว)",
    };
  }

  if (!/^https?:\/\//i.test(url)) {
    return {
      sent: false,
      status: "failed",
      message: "GAS_WEBHOOK_URL ไม่ถูกต้อง ต้องขึ้นต้นด้วย https:// หรือ http://",
    };
  }

  try {
    const res = await fetchImpl(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        secret,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (res.url && res.url.includes("accounts.google.com")) {
      return {
        sent: false,
        status: "failed",
        message:
          "Google Apps Script ถูกจำกัดสิทธิ์: กรุณา Deploy เป็น Web App และตั้ง Who has access เป็น 'Anyone' (ทุกคน)",
      };
    }

    const rawText = await res.text();
    let parsed = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!res.ok) {
      return {
        sent: false,
        status: "failed",
        message: `Google Apps Script ตอบกลับ HTTP ${res.status}`,
      };
    }

    if (parsed && parsed.ok === false) {
      return {
        sent: false,
        status: "failed",
        message: parsed.error || "Google Apps Script ปฏิเสธคำขอ",
      };
    }

    return {
      sent: true,
      status: "sent",
      message: parsed?.message || "ส่งแจ้งเตือนเข้าอีเมลและบันทึก Google Sheets สำเร็จ",
    };
  } catch (err) {
    return {
      sent: false,
      status: "failed",
      message: `เชื่อมต่อ Google Apps Script ไม่สำเร็จ: ${err.message || "Unknown error"}`,
    };
  }
}

module.exports = { sendToGoogleAppsScript };
