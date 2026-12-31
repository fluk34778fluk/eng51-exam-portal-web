# ENG51 Calculus Mock Exams Portal (0109 & 0110)

เว็บแอปพลิเคชันข้อสอบจำลองวิชา ENG51 0109 และ ENG51 0110 พร้อม Backend Node.js:
- แก้ไขบั๊กการทำงานทั้ง 7 จุดจากไฟล์ต้นฉบับครบถ้วน
- บังคับล็อกอินด้วยอีเมลก่อนเข้าทำข้อสอบ (รองรับการจำกัดโดเมนหรือรายชื่ออีเมล)
- ตรวจคะแนนฝั่งเซิร์ฟเวอร์ (Server-side Grading) ป้องกันการแก้คะแนนหลังส่ง
- แจ้งเตือนคะแนนเข้าอีเมลผู้สอน + บันทึกลง Google Sheets อัตโนมัติผ่าน Google Apps Script
- มีหน้า `/admin` สำหรับดูคะแนนทั้งหมด Export CSV และทดสอบการแจ้งเตือน

## วิธีเริ่มต้นใช้งาน

1. คัดลอกไฟล์ตั้งค่า:
   ```bash
   cp .env.example .env
   ```
2. (ตัวเลือก) แก้ไขไฟล์ `.env`:
   - `ADMIN_KEY`: รหัสผ่านสำหรับเข้าหน้าผู้ดูแล `http://localhost:3000/admin`
   - `ALLOWED_EMAIL_DOMAINS`: ระบุโดเมนที่อนุญาต เช่น `sut.ac.th,gmail.com` (เว้นว่างไว้หากรับทุกอีเมล)
   - `GAS_WEBHOOK_URL` และ `GAS_SECRET`: URL ของ Google Apps Script สำหรับส่งแจ้งเตือนเข้าอีเมล
3. รันเซิร์ฟเวอร์:
   ```bash
   npm start
   ```
4. เปิดเบราว์เซอร์:
   - หน้าข้อสอบสำหรับผู้สอบ: `http://localhost:3000`
   - หน้าสรุปคะแนนสำหรับผู้สอน: `http://localhost:3000/admin`

## วิธีเชื่อมต่อแจ้งเตือนเข้าอีเมล + Google Sheets (ฟรี)

1. สร้าง **Google Sheets** ใหม่ใน Google Drive ของคุณ
2. ไปที่เมนู **Extensions (ส่วนขยาย) > Apps Script**
3. นำโค้ดทั้งหมดจากไฟล์ `google-apps-script/Code.gs` ไปวางแทนโค้ดเดิม
4. กำหนดค่า `OWNER_EMAIL` (อีเมลรับแจ้งเตือน) และ `SECRET_TOKEN` ให้ตรงกับ `GAS_SECRET` ใน `.env`
5. กด **Deploy > New deployment**:
   - Type: **Web app**
   - Execute as: **Me (ฉัน)**
   - Who has access: **Anyone (ทุกคน)**
6. นำ **Web app URL** (ลงท้ายด้วย `/exec`) มาใส่ใน `GAS_WEBHOOK_URL` ในไฟล์ `.env` แล้วรีสตาร์ตเซิร์ฟเวอร์
7. เข้าหน้า `http://localhost:3000/admin` แล้วกดปุ่ม **"ทดสอบส่งแจ้งเตือน"** เพื่อตรวจสอบว่าอีเมลเข้าเรียบร้อย

## วิธีเอาขึ้น Host Netlify (ฟรี + ใช้งานออนไลน์ได้ทันที)

โปรเจกต์นี้รองรับ **Netlify Functions** (`netlify.toml` + `netlify/functions/api.js`) แล้ว:

1. อัปโหลดโฟลเดอร์ `eng51-exam-portal` ขึ้น GitHub (หรือใช้ `netlify-cli`: `npx netlify-cli deploy --prod`)
   > หมายเหตุ: อย่าใช้วิธีลากโฟลเดอร์ `public` ไปวางแบบ Drag & Drop อย่างเดียว เพราะวิธีนั้นจะไม่รัน Serverless Functions (`/api/*`)
2. ในหน้าตั้งค่าเว็บของ Netlify ไปที่ **Site configuration > Environment variables** แล้วเพิ่มตัวแปร:
   - `ADMIN_KEY` = `Nanthawat` (หรือรหัสที่คุณต้องการ)
   - `SESSION_SECRET` = ข้อความสุ่มยาวๆ
   - `GAS_WEBHOOK_URL` = URL ของ Google Apps Script (`.../exec`)
   - `GAS_SECRET` = `eng51-gas-secret-2026` (ต้องตรงกับ `SECRET_TOKEN` ใน `Code.gs`)
   - (ถ้าต้องการจำกัดโดเมน) `ALLOWED_EMAIL_DOMAINS` = เช่น `sut.ac.th,gmail.com`
3. กด **Deploy** แล้วสามารถแชร์ลิงก์ `.netlify.app` ให้ผู้สอบเข้าใช้งานได้ทันที!

