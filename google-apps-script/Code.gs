/**
 * Google Apps Script สำหรับรับผลสอบ ENG51 จาก Node.js Backend
 * ทำหน้าที่ 2 อย่างอัตโนมัติ:
 *   1. บันทึกคะแนนลง Google Sheets (สร้างหัวตารางให้อัตโนมัติ)
 *   2. ส่งอีเมลแจ้งเตือนเจ้าของข้อสอบทันทีว่าอีเมลใดเข้าทำ ได้คะแนนเท่าไหร่
 *
 * วิธีตั้งค่า:
 *   1. สร้าง Google Sheet ใหม่ -> เมนู Extensions (ส่วนขยาย) -> Apps Script
 *   2. ลบโค้ดเดิมทั้งหมดแล้ววางโค้ดนี้ลงไป
 *   3. แก้ไขค่า OWNER_EMAIL และ SECRET_TOKEN (ให้ตรงกับ GAS_SECRET ในไฟล์ .env)
 *   4. กด Deploy -> New deployment -> เลือก Type: Web app
 *      - Execute as: Me (ฉัน)
 *      - Who has access: Anyone (ทุกคน)
 *   5. คัดลอก Web App URL (.../exec) ไปใส่ใน GAS_WEBHOOK_URL ในไฟล์ .env
 */

// ใส่อีเมลของคุณที่ต้องการรับแจ้งเตือน (ถ้าเว้นว่าง "" จะใช้อีเมลเจ้าของสคริปต์อัตโนมัติ)
const OWNER_EMAIL = "";

// ตั้งรหัสลับให้ตรงกับค่า GAS_SECRET ในไฟล์ .env ของฝั่ง Node.js
const SECRET_TOKEN = "eng51-gas-secret-2026";

// ชื่อแท็บใน Google Sheet
const SHEET_NAME = "ผลสอบ ENG51";

function doGet() {
  return jsonResponse({
    ok: true,
    service: "ENG51 Calculus Exam Notification Webhook",
    timestamp: new Date().toISOString(),
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    if (SECRET_TOKEN && data.secret !== SECRET_TOKEN) {
      return jsonResponse({ ok: false, error: "Unauthorized: Invalid secret token" });
    }

    const recipient = OWNER_EMAIL || Session.getEffectiveUser().getEmail();
    if (!recipient) {
      return jsonResponse({ ok: false, error: "ไม่พบอีเมลปลายทาง (OWNER_EMAIL)" });
    }

    if (data.type === "test") {
      sendScoreEmail(recipient, data, true);
      return jsonResponse({
        ok: true,
        message: "ทดสอบส่งอีเมลแจ้งเตือนไปยัง " + recipient + " เรียบร้อยแล้ว",
      });
    }

    if (data.type === "list") {
      const submissions = readSubmissionsFromSheet(data.courseId || "", data.email || "");
      return jsonResponse({ ok: true, submissions: submissions });
    }

    const sheetUrl = appendScoreToSheet(data);
    sendScoreEmail(recipient, data, false, sheetUrl);

    return jsonResponse({
      ok: true,
      message: "บันทึก Google Sheets และส่งอีเมลแจ้งเตือนเรียบร้อยแล้ว",
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
}

function readSubmissionsFromSheet(courseIdFilter, emailFilter) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) return [];
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) return [];

  const values = sheet.getDataRange().getValues();
  const rows = [];
  for (let i = values.length - 1; i >= 1; i--) {
    const r = values[i];
    const email = String(r[1] || "");
    const courseCode = String(r[3] || "");
    const courseId = courseCode.indexOf("0110") !== -1
      ? "0110"
      : courseCode.indexOf("0109") !== -1
      ? "0109"
      : courseCode.indexOf("ENGLISH") !== -1
      ? "english"
      : "";

    if (courseIdFilter && courseId !== courseIdFilter) continue;
    if (emailFilter && email.toLowerCase().indexOf(String(emailFilter).toLowerCase()) === -1) continue;

    const pctRaw = String(r[6] || "0").replace("%", "");
    rows.push({
      submittedAt: String(r[0] || ""),
      email: email,
      studentName: String(r[2] || ""),
      courseId: courseId,
      courseCode: courseCode,
      correct: Number(r[4] || 0),
      total: Number(r[5] || 30),
      percentage: Number(pctRaw || 0),
      wrong: Number(r[8] || 0),
      skipped: Number(r[9] || 0),
      elapsedFormatted: String(r[10] || "-"),
      id: String(r[12] || ""),
      notification: { sent: true, status: "sent", message: "บันทึกใน Google Sheets แล้ว" },
    });
  }
  return rows;
}

function appendScoreToSheet(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) return "";

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "วัน-เวลาที่ส่ง (ไทย)",
      "อีเมลผู้สอบ",
      "ชื่อ / รหัสนักศึกษา",
      "รายวิชา",
      "คะแนนที่ได้",
      "คะแนนเต็ม",
      "เปอร์เซ็นต์",
      "ตอบถูก",
      "ตอบผิด",
      "ไม่ได้ตอบ",
      "เวลาที่ใช้",
      "คะแนนแยกตามหมวดหมู่",
      "Submission ID",
    ]);
    sheet.getRange(1, 1, 1, 13).setFontWeight("bold").setBackground("#e2e8f0");
    sheet.setFrozenRows(1);
  }

  const submittedDate = data.submittedAt ? new Date(data.submittedAt) : new Date();
  const thaiTime = Utilities.formatDate(submittedDate, "Asia/Bangkok", "yyyy-MM-dd HH:mm:ss");

  const topicSummary = Array.isArray(data.topicBreakdown)
    ? data.topicBreakdown
        .map((t) => `${t.label}: ${t.ok}/${t.total} (${t.percentage}%)`)
        .join(" | ")
    : "";

  sheet.appendRow([
    thaiTime,
    data.email || "",
    data.studentName || "-",
    data.courseCode || data.courseId || "",
    Number(data.correct || 0),
    Number(data.total || 30),
    `${Number(data.percentage || 0)}%`,
    Number(data.correct || 0),
    Number(data.wrong || 0),
    Number(data.skipped || 0),
    data.elapsedFormatted || "-",
    topicSummary,
    data.submissionId || "",
  ]);

  return ss.getUrl();
}

function sendScoreEmail(recipient, data, isTest, sheetUrl) {
  const pct = Number(data.percentage || 0);
  const scoreColor = pct >= 80 ? "#15803d" : pct >= 60 ? "#b45309" : "#b91c1c";
  const prefix = isTest ? "[TEST] " : "";
  const courseCode = data.courseCode || data.courseId || "ENG51";
  const subject = `${prefix}[ENG51 Exam] ${data.email} ทำข้อสอบ ${courseCode} ได้ ${data.correct}/${data.total} (${pct}%)`;

  const submittedDate = data.submittedAt ? new Date(data.submittedAt) : new Date();
  const thaiTime = Utilities.formatDate(submittedDate, "Asia/Bangkok", "dd/MM/yyyy HH:mm:ss");

  let topicRowsHtml = "";
  if (Array.isArray(data.topicBreakdown) && data.topicBreakdown.length > 0) {
    topicRowsHtml = data.topicBreakdown
      .map(
        (t) => `
        <tr>
          <td style="padding: 8px 10px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(t.label)}</td>
          <td style="padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600;">
            ${t.ok}/${t.total} (${t.percentage}%)
          </td>
        </tr>`
      )
      .join("");
  }

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Tahoma, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0f766e; color: #ffffff; padding: 18px 22px;">
        <h2 style="margin: 0; font-size: 18px;">${isTest ? "🧪 ทดสอบระบบแจ้งเตือนผลสอบ" : "📝 มีผู้เข้าทำข้อสอบ ENG51 สำเร็จ"}</h2>
        <p style="margin: 4px 0 0 0; font-size: 13px; opacity: 0.9;">ระบบรายงานคะแนนอัตโนมัติ (${escapeHtml(courseCode)})</p>
      </div>
      <div style="padding: 20px 22px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
          <tr>
            <td style="padding: 6px 0; color: #64748b; width: 140px;">อีเมลผู้เข้าสอบ:</td>
            <td style="padding: 6px 0; font-weight: 700;">${escapeHtml(data.email || "-")}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">ชื่อ / รหัส:</td>
            <td style="padding: 6px 0;">${escapeHtml(data.studentName || "-")}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">รายวิชา:</td>
            <td style="padding: 6px 0; font-weight: 600;">${escapeHtml(courseCode)} — ${escapeHtml(data.courseTitle || "")}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">เวลาที่ใช้ทำ:</td>
            <td style="padding: 6px 0;">${escapeHtml(data.elapsedFormatted || "-")}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;">เวลาที่ส่ง:</td>
            <td style="padding: 6px 0;">${thaiTime} น.</td>
          </tr>
        </table>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid ${scoreColor}; border-radius: 8px; padding: 14px 16px; margin-bottom: 18px;">
          <div style="font-size: 13px; color: #64748b;">คะแนนรวมที่ได้</div>
          <div style="font-size: 28px; font-weight: 800; color: ${scoreColor}; margin: 4px 0;">
            ${data.correct} / ${data.total} คะแนน (${pct}%)
          </div>
          <div style="font-size: 13px; color: #475569;">
            ตอบถูก ${data.correct} ข้อ • ตอบผิด ${data.wrong} ข้อ • ไม่ได้ตอบ ${data.skipped} ข้อ
          </div>
        </div>

        ${
          topicRowsHtml
            ? `<h3 style="font-size: 14px; margin: 0 0 8px 0; color: #334155;">คะแนนแยกตามหมวดหมู่</h3>
               <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 16px;">
                 ${topicRowsHtml}
               </table>`
            : ""
        }

        ${
          sheetUrl
            ? `<p style="margin: 14px 0 0 0; font-size: 13px;">
                 📊 <a href="${sheetUrl}" style="color: #0f766e; font-weight: 600;">เปิดดูตารางคะแนนทั้งหมดใน Google Sheets</a>
               </p>`
            : ""
        }
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    htmlBody: htmlBody,
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
