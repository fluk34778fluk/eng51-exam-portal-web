// Authoritative question bank for ENG51 0109, ENG51 0110, & English Proficiency Exam
"use strict";

const { QUESTIONS_ENGLISH } = require("./englishQuestions");

const frac = (t, b) => `<span class="frac"><span>${t}</span><span>${b}</span></span>`;
    const defInt = (l, h) => `<span class="int-wrap"><span class="int-sym">∫</span><span class="int-limits"><span>${h}</span><span>${l}</span></span></span>`;
    const dblIntSub = (sub) => `<span class="int-wrap"><span class="int-sym">∬</span><span class="int-sub">${sub}</span></span>`;

    const QUESTIONS_0109 = [
      {
        id: 1, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ (3x<sup>2</sup> + 4x − 5) dx =</div>`,
        choices: {
          ก: `<span class="math">x<sup>3</sup> + 2x<sup>2</sup> − 5x + C</span>`,
          ข: `<span class="math">3x<sup>3</sup> + 4x<sup>2</sup> − 5 + C</span>`,
          ค: `<span class="math">x<sup>3</sup> + 4x<sup>2</sup> − 5x + C</span>`,
          ง: `<span class="math">6x + 4 − 5 + C</span>`,
          จ: `<span class="math">x<sup>3</sup> + 2x<sup>2</sup> + C</span>`
        },
        answer: "ก",
        concept: `กฎยกกำลัง <span class="math">∫ x<sup>n</sup> dx = ${frac("x<sup>n+1</sup>", "n+1")} + C</span> และ <span class="math">∫ k dx = kx + C</span>`,
        steps: `กระจายอินทิกรัลทีละพจน์: <span class="math">3(${frac("x<sup>3</sup>", "3")}) + 4(${frac("x<sup>2</sup>", "2")}) − 5x + C = x<sup>3</sup> + 2x<sup>2</sup> − 5x + C</span>`
      },
      {
        id: 2, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ x<sup>4</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">x<sup>5</sup> + C</span>`,
          ข: `<span class="math">${frac("x<sup>5</sup>", "5")} + C</span>`,
          ค: `<span class="math">5x<sup>4</sup> + C</span>`,
          ง: `<span class="math">${frac("x<sup>4</sup>", "5")} + C</span>`,
          จ: `<span class="math">4x<sup>5</sup> + C</span>`
        },
        answer: "ข",
        concept: `กฎยกกำลัง <span class="math">∫ x<sup>n</sup> dx = ${frac("x<sup>n+1</sup>", "n+1")} + C</span> (เมื่อ <span class="math">n ≠ −1</span>)`,
        steps: `แทน <span class="math">n = 4</span> จะได้ <span class="math">${frac("x<sup>4+1</sup>", "4+1")} + C = ${frac("x<sup>5</sup>", "5")} + C</span>`
      },
      {
        id: 3, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ 6 dx =</div>`,
        choices: {
          ก: `<span class="math">6 + C</span>`,
          ข: `<span class="math">x<sup>6</sup> + C</span>`,
          ค: `<span class="math">6x + C</span>`,
          ง: `<span class="math">3x<sup>2</sup> + C</span>`,
          จ: `<span class="math">12x + C</span>`
        },
        answer: "ค",
        concept: `ปริพันธ์ของค่าคงตัว <span class="math">∫ k dx = kx + C</span>`,
        steps: `เนื่องจาก <span class="math">${frac("d", "dx")}(6x) = 6</span> ดังนั้น <span class="math">∫ 6 dx = 6x + C</span>`
      },
      {
        id: 4, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ x<sup>−2</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">x<sup>−1</sup> + C</span>`,
          ข: `<span class="math">−x<sup>−1</sup> + C</span>`,
          ค: `<span class="math">ln|x| + C</span>`,
          ง: `<span class="math">−2x<sup>−3</sup> + C</span>`,
          จ: `<span class="math">${frac("x<sup>−3</sup>", "3")} + C</span>`
        },
        answer: "ข",
        concept: `กฎยกกำลังสำหรับเลขชี้กำลังติดลบ <span class="math">n = −2</span>`,
        steps: `<span class="math">∫ x<sup>−2</sup> dx = ${frac("x<sup>−2+1</sup>", "−2+1")} + C = ${frac("x<sup>−1</sup>", "−1")} + C = −x<sup>−1</sup> + C</span>`
      },
      {
        id: 5, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ ${frac("1", "x")} dx =</div>`,
        choices: {
          ก: `<span class="math">1/x + C</span>`,
          ข: `<span class="math">−1/x + C</span>`,
          ค: `<span class="math">x + C</span>`,
          ง: `<span class="math">ln|x| + C</span>`,
          จ: `<span class="math">(ln x)<sup>2</sup> + C</span>`
        },
        answer: "ง",
        concept: `สูตรลอการิทึมธรรมชาติ (กรณี <span class="math">x<sup>−1</sup></span> ไม่ใช้กฎยกกำลัง)`,
        steps: `เนื่องจาก <span class="math">${frac("d", "dx")}(ln|x|) = ${frac("1", "x")}</span> จะได้ <span class="math">∫ ${frac("1", "x")} dx = ln|x| + C</span>`
      },
      {
        id: 6, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ √x dx =</div>`,
        choices: {
          ก: `<span class="math">${frac("2", "3")}x<sup>3/2</sup> + C</span>`,
          ข: `<span class="math">2√x + C</span>`,
          ค: `<span class="math">x<sup>3/2</sup> + C</span>`,
          ง: `<span class="math">${frac("1", "2")}x<sup>2</sup> + C</span>`,
          จ: `<span class="math">x + C</span>`
        },
        answer: "ก",
        concept: `จัดรูปกรณฑ์เป็นเลขชี้กำลังเศษส่วน <span class="math">√x = x<sup>1/2</sup></span>`,
        steps: `<span class="math">∫ x<sup>1/2</sup> dx = ${frac("x<sup>1/2 + 1</sup>", "1/2 + 1")} + C = ${frac("x<sup>3/2</sup>", "3/2")} + C = ${frac("2", "3")}x<sup>3/2</sup> + C</span>`
      },
      {
        id: 7, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ ${frac("1", "√x")} dx =</div>`,
        choices: {
          ก: `<span class="math">2√x + C</span>`,
          ข: `<span class="math">−2/√x + C</span>`,
          ค: `<span class="math">ln|x| + C</span>`,
          ง: `<span class="math">x<sup>−1</sup> + C</span>`,
          จ: `<span class="math">x + C</span>`
        },
        answer: "ก",
        concept: `ย้ายตัวส่วนขึ้นเป็นเลขชี้กำลังติดลบ <span class="math">${frac("1", "√x")} = x<sup>−1/2</sup></span>`,
        steps: `<span class="math">∫ x<sup>−1/2</sup> dx = ${frac("x<sup>−1/2 + 1</sup>", "−1/2 + 1")} + C = ${frac("x<sup>1/2</sup>", "1/2")} + C = 2√x + C</span>`
      },
      {
        id: 8, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ sin x dx =</div>`,
        choices: {
          ก: `<span class="math">cos x + C</span>`,
          ข: `<span class="math">−cos x + C</span>`,
          ค: `<span class="math">−sin x + C</span>`,
          ง: `<span class="math">sin x + C</span>`,
          จ: `<span class="math">tan x + C</span>`
        },
        answer: "ข",
        concept: `สูตรปริพันธ์ตรีโกณมิติพื้นฐาน (ระวังเครื่องหมายลบ)`,
        steps: `ตรวจสอบย้อนกลับ: <span class="math">${frac("d", "dx")}(−cos x) = −(−sin x) = sin x</span> ดังนั้นตอบ <span class="math">−cos x + C</span>`
      },
      {
        id: 9, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ cos x dx =</div>`,
        choices: {
          ก: `<span class="math">sin x + C</span>`,
          ข: `<span class="math">−sin x + C</span>`,
          ค: `<span class="math">cos x + C</span>`,
          ง: `<span class="math">−cos x + C</span>`,
          จ: `<span class="math">tan x + C</span>`
        },
        answer: "ก",
        concept: `สูตรปริพันธ์ตรีโกณมิติพื้นฐาน`,
        steps: `ตรวจสอบย้อนกลับ: <span class="math">${frac("d", "dx")}(sin x) = cos x</span> ดังนั้น <span class="math">∫ cos x dx = sin x + C</span>`
      },
      {
        id: 10, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ sec<sup>2</sup> x dx =</div>`,
        choices: {
          ก: `<span class="math">sec x + C</span>`,
          ข: `<span class="math">tan x + C</span>`,
          ค: `<span class="math">−tan x + C</span>`,
          ง: `<span class="math">cot x + C</span>`,
          จ: `<span class="math">−cot x + C</span>`
        },
        answer: "ข",
        concept: `คู่ผกผันของอนุพันธ์ <span class="math">${frac("d", "dx")}(tan x) = sec<sup>2</sup> x</span>`,
        steps: `อินทิเกรต <span class="math">sec<sup>2</sup> x</span> ได้ <span class="math">tan x + C</span> โดยตรง`
      },
      {
        id: 11, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ sin(2x) dx =</div>`,
        choices: {
          ก: `<span class="math">−2cos 2x + C</span>`,
          ข: `<span class="math">−${frac("1", "2")}cos 2x + C</span>`,
          ค: `<span class="math">${frac("1", "2")}cos 2x + C</span>`,
          ง: `<span class="math">sin 2x + C</span>`,
          จ: `<span class="math">2sin 2x + C</span>`
        },
        answer: "ข",
        concept: `สูตร <span class="math">∫ sin(kx) dx = −${frac("1", "k")}cos(kx) + C</span> (หารด้วยสัมประสิทธิ์หน้า <span class="math">x</span>)`,
        steps: `แทน <span class="math">k = 2</span> จะได้ <span class="math">−${frac("1", "2")}cos 2x + C</span>`
      },
      {
        id: 12, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ cos(3x) dx =</div>`,
        choices: {
          ก: `<span class="math">3sin 3x + C</span>`,
          ข: `<span class="math">${frac("1", "3")}sin 3x + C</span>`,
          ค: `<span class="math">−${frac("1", "3")}sin 3x + C</span>`,
          ง: `<span class="math">sin 3x + C</span>`,
          จ: `<span class="math">−sin 3x + C</span>`
        },
        answer: "ข",
        concept: `สูตร <span class="math">∫ cos(kx) dx = ${frac("1", "k")}sin(kx) + C</span>`,
        steps: `แทน <span class="math">k = 3</span> จะได้ <span class="math">${frac("1", "3")}sin 3x + C</span>`
      },
      {
        id: 13, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ e<sup>2x</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">e<sup>2x</sup> + C</span>`,
          ข: `<span class="math">2e<sup>2x</sup> + C</span>`,
          ค: `<span class="math">${frac("e<sup>2x</sup>", "2")} + C</span>`,
          ง: `<span class="math">e<sup>x</sup> + C</span>`,
          จ: `<span class="math">${frac("e<sup>x</sup>", "2")} + C</span>`
        },
        answer: "ค",
        concept: `ฟังก์ชันเอกซ์โพเนนเชียลฐาน <span class="math">e</span>: <span class="math">∫ e<sup>kx</sup> dx = ${frac("e<sup>kx</sup>", "k")} + C</span>`,
        steps: `แทน <span class="math">k = 2</span> จะได้ <span class="math">${frac("e<sup>2x</sup>", "2")} + C</span>`
      },
      {
        id: 14, topic: "basic", topicName: "สูตรปริพันธ์พื้นฐาน",
        prompt: `<div class="math-stage math">∫ 2<sup>x</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">2<sup>x</sup> + C</span>`,
          ข: `<span class="math">${frac("2<sup>x</sup>", "ln 2")} + C</span>`,
          ค: `<span class="math">2<sup>x</sup> ln 2 + C</span>`,
          ง: `<span class="math">x2<sup>x−1</sup> + C</span>`,
          จ: `<span class="math">2<sup>x+1</sup> + C</span>`
        },
        answer: "ข",
        concept: `ฟังก์ชันเอกซ์โพเนนเชียลฐาน <span class="math">a</span>: <span class="math">∫ a<sup>x</sup> dx = ${frac("a<sup>x</sup>", "ln a")} + C</span>`,
        steps: `แทนฐาน <span class="math">a = 2</span> จะได้ <span class="math">${frac("2<sup>x</sup>", "ln 2")} + C</span>`
      },
      {
        id: 15, topic: "usub", topicName: "การแทนค่า u",
        prompt: `<div class="math-stage math">u = x<sup>2</sup> + 1</div><div>อนุพันธ์ <span class="math">du</span> คือข้อใด</div>`,
        choices: {
          ก: `<span class="math">2x dx</span>`,
          ข: `<span class="math">x dx</span>`,
          ค: `<span class="math">(x<sup>2</sup> + 1) dx</span>`,
          ง: `<span class="math">dx</span>`,
          จ: `<span class="math">2 dx</span>`
        },
        answer: "ก",
        concept: `หาค่าเชิงอนุพันธ์ <span class="math">du = u'(x) dx</span>`,
        steps: `ดิฟ <span class="math">u = x<sup>2</sup> + 1</span> เทียบ <span class="math">x</span> ได้ <span class="math">${frac("du", "dx")} = 2x ⇒ du = 2x dx</span>`
      },
      {
        id: 16, topic: "usub", topicName: "การแทนค่า u",
        prompt: `<div class="math-stage math">∫ 2x(x<sup>2</sup> + 1)<sup>3</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">(x<sup>2</sup> + 1)<sup>3</sup> + C</span>`,
          ข: `<span class="math">(x<sup>2</sup> + 1)<sup>4</sup> + C</span>`,
          ค: `<span class="math">${frac("(x<sup>2</sup> + 1)<sup>4</sup>", "4")} + C</span>`,
          ง: `<span class="math">2(x<sup>2</sup> + 1)<sup>4</sup> + C</span>`,
          จ: `<span class="math">(x<sup>2</sup> + 1)<sup>2</sup> + C</span>`
        },
        answer: "ค",
        concept: `เทคนิคการแทนค่าตัวแปร <span class="math">u</span> (u-Substitution)`,
        steps: `กำหนด <span class="math">u = x<sup>2</sup> + 1</span> จะได้ <span class="math">du = 2x dx</span> เปลี่ยนโจทย์เป็น <span class="math">∫ u<sup>3</sup> du = ${frac("u<sup>4</sup>", "4")} + C = ${frac("(x<sup>2</sup> + 1)<sup>4</sup>", "4")} + C</span>`
      },
      {
        id: 17, topic: "usub", topicName: "การแทนค่า u",
        prompt: `<div class="math-stage math">∫ ${frac("2x", "x<sup>2</sup> + 4")} dx =</div>`,
        choices: {
          ก: `<span class="math">ln(x<sup>2</sup> + 4) + C</span>`,
          ข: `<span class="math">2ln|x| + C</span>`,
          ค: `<span class="math">${frac("1", "x<sup>2</sup> + 4")} + C</span>`,
          ง: `<span class="math">(x<sup>2</sup> + 4)<sup>2</sup> + C</span>`,
          จ: `<span class="math">x<sup>2</sup> + 4 + C</span>`
        },
        answer: "ก",
        concept: `รูปแบบ <span class="math">∫ ${frac("u'", "u")} dx = ln|u| + C</span>`,
        steps: `ให้ <span class="math">u = x<sup>2</sup> + 4 ⇒ du = 2x dx</span> จะได้ <span class="math">∫ ${frac("1", "u")} du = ln|x<sup>2</sup> + 4| + C = ln(x<sup>2</sup> + 4) + C</span> (เพราะ <span class="math">x<sup>2</sup> + 4 > 0</span> เสมอ)`
      },
      {
        id: 18, topic: "usub", topicName: "การแทนค่า u",
        prompt: `<div class="math-stage math">∫ cos x sin x dx =</div>`,
        choices: {
          ก: `<span class="math">sin<sup>2</sup> x + C</span>`,
          ข: `<span class="math">${frac("1", "2")}sin<sup>2</sup> x + C</span>`,
          ค: `<span class="math">cos<sup>2</sup> x + C</span>`,
          ง: `<span class="math">−cos x sin x + C</span>`,
          จ: `<span class="math">tan x + C</span>`
        },
        answer: "ข",
        concept: `เลือก <span class="math">u = sin x</span> เพราะมีอนุพันธ์ <span class="math">cos x dx</span> คูณอยู่`,
        steps: `ให้ <span class="math">u = sin x ⇒ du = cos x dx</span> จะได้ <span class="math">∫ u du = ${frac("u<sup>2</sup>", "2")} + C = ${frac("1", "2")}sin<sup>2</sup> x + C</span>`
      },
      {
        id: 19, topic: "definite", topicName: "ปริพันธ์จำกัดเขต",
        prompt: `<div class="math-stage math">${defInt("0", "2")} x dx =</div>`,
        choices: {
          ก: `<span class="math">1</span>`,
          ข: `<span class="math">2</span>`,
          ค: `<span class="math">3</span>`,
          ง: `<span class="math">4</span>`,
          จ: `<span class="math">5</span>`
        },
        answer: "ข",
        concept: `ทฤษฎีบทหลักมูลของแคลคูลัส <span class="math">${defInt("a", "b")} f(x) dx = F(b) − F(a)</span>`,
        steps: `<span class="math">[${frac("x<sup>2</sup>", "2")}]<sub>0</sub><sup>2</sup> = ${frac("2<sup>2</sup>", "2")} − ${frac("0<sup>2</sup>", "2")} = 2 − 0 = 2</span>`
      },
      {
        id: 20, topic: "definite", topicName: "ปริพันธ์จำกัดเขต",
        prompt: `<div class="math-stage math">${defInt("1", "3")} 2x dx =</div>`,
        choices: {
          ก: `<span class="math">4</span>`,
          ข: `<span class="math">6</span>`,
          ค: `<span class="math">8</span>`,
          ง: `<span class="math">10</span>`,
          จ: `<span class="math">12</span>`
        },
        answer: "ค",
        concept: `อินทิเกรต <span class="math">∫ 2x dx = x<sup>2</sup></span> แล้วแทนขอบเขตบนลบขอบเขตล่าง`,
        steps: `<span class="math">[x<sup>2</sup>]<sub>1</sub><sup>3</sup> = 3<sup>2</sup> − 1<sup>2</sup> = 9 − 1 = 8</span>`
      },
      {
        id: 21, topic: "definite", topicName: "ปริพันธ์จำกัดเขต",
        prompt: `<div class="math-stage math">${defInt("0", "1")} x<sup>2</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">1</span>`,
          ข: `<span class="math">${frac("1", "2")}</span>`,
          ค: `<span class="math">${frac("1", "3")}</span>`,
          ง: `<span class="math">${frac("2", "3")}</span>`,
          จ: `<span class="math">${frac("1", "4")}</span>`
        },
        answer: "ค",
        concept: `ปริพันธ์จำกัดเขตจาก <span class="math">0</span> ถึง <span class="math">1</span>`,
        steps: `<span class="math">[${frac("x<sup>3</sup>", "3")}]<sub>0</sub><sup>1</sup> = ${frac("1<sup>3</sup>", "3")} − ${frac("0<sup>3</sup>", "3")} = ${frac("1", "3")}</span>`
      },
      {
        id: 22, topic: "definite", topicName: "ปริพันธ์จำกัดเขต",
        prompt: `<div class="math-stage math">${defInt("0", "π/2")} cos x dx =</div>`,
        choices: {
          ก: `<span class="math">0</span>`,
          ข: `<span class="math">1</span>`,
          ค: `<span class="math">π/2</span>`,
          ง: `<span class="math">2</span>`,
          จ: `<span class="math">−1</span>`
        },
        answer: "ข",
        concept: `ค่าตรีโกณมิติที่มุมมาตรฐาน <span class="math">sin(${frac("π", "2")}) = 1</span> และ <span class="math">sin(0) = 0</span>`,
        steps: `<span class="math">[sin x]<sub>0</sub><sup>π/2</sup> = sin(${frac("π", "2")}) − sin(0) = 1 − 0 = 1</span>`
      },
      {
        id: 23, topic: "area", topicName: "พื้นที่ใต้กราฟ/ระหว่างกราฟ",
        prompt: `พื้นที่ใต้กราฟ <span class="math">y = x</span> จาก <span class="math">0</span> ถึง <span class="math">2</span> เท่ากับ`,
        choices: {
          ก: `<span class="math">1</span>`,
          ข: `<span class="math">2</span>`,
          ค: `<span class="math">3</span>`,
          ง: `<span class="math">4</span>`,
          จ: `<span class="math">5</span>`
        },
        answer: "ข",
        concept: `พื้นที่ใต้เส้นโค้ง <span class="math">A = ${defInt("a", "b")} f(x) dx</span> (เมื่อ <span class="math">f(x) ≥ 0</span>)`,
        steps: `<span class="math">A = ${defInt("0", "2")} x dx = [${frac("x<sup>2</sup>", "2")}]<sub>0</sub><sup>2</sup> = ${frac("4", "2")} − 0 = 2</span> ตารางหน่วย`
      },
      {
        id: 24, topic: "area", topicName: "พื้นที่ใต้กราฟ/ระหว่างกราฟ",
        prompt: `จุดตัดของ <span class="math">y = x</span> และ <span class="math">y = x<sup>2</sup></span>`,
        choices: {
          ก: `<span class="math">0 และ 1</span>`,
          ข: `<span class="math">1 และ 2</span>`,
          ค: `<span class="math">0 และ 2</span>`,
          ง: `<span class="math">−1 และ 1</span>`,
          จ: `<span class="math">−2 และ 0</span>`
        },
        answer: "ก",
        concept: `หาจุดตัดโดยจับสมการทั้งสองมาเท่ากัน <span class="math">f(x) = g(x)</span>`,
        steps: `<span class="math">x<sup>2</sup> = x ⇒ x<sup>2</sup> − x = 0 ⇒ x(x − 1) = 0</span> จะได้ค่า <span class="math">x = 0</span> และ <span class="math">x = 1</span>`
      },
      {
        id: 25, topic: "area", topicName: "พื้นที่ใต้กราฟ/ระหว่างกราฟ",
        prompt: `พื้นที่ระหว่าง <span class="math">y = x</span> และ <span class="math">y = x<sup>2</sup></span> จาก <span class="math">0</span> ถึง <span class="math">1</span>`,
        choices: {
          ก: `<span class="math">1/2</span>`,
          ข: `<span class="math">1/3</span>`,
          ค: `<span class="math">1/6</span>`,
          ง: `<span class="math">2/3</span>`,
          จ: `<span class="math">1/4</span>`
        },
        answer: "ค",
        concept: `ในช่วง <span class="math">[0, 1]</span> กราฟเส้นตรง <span class="math">y = x</span> อยู่เหนือพาราโบลา <span class="math">y = x<sup>2</sup></span>`,
        steps: `<span class="math">A = ${defInt("0", "1")} (x − x<sup>2</sup>) dx = [${frac("x<sup>2</sup>", "2")} − ${frac("x<sup>3</sup>", "3")}]<sub>0</sub><sup>1</sup> = ${frac("1", "2")} − ${frac("1", "3")} = ${frac("1", "6")}</span>`
      },
      {
        id: 26, topic: "area", topicName: "พื้นที่ใต้กราฟ/ระหว่างกราฟ",
        prompt: `ในการหาพื้นที่ระหว่างกราฟ ใช้สูตรใด`,
        choices: {
          ก: `กราฟล่าง − กราฟบน`,
          ข: `กราฟบน − กราฟล่าง`,
          ค: `กราฟบน + กราฟล่าง`,
          ง: `กราฟบน × กราฟล่าง`,
          จ: `กราฟบน ÷ กราฟล่าง`
        },
        answer: "ข",
        concept: `หลักการตั้งอินทิกรัลหาพื้นที่ปิดล้อมระหว่างกราฟ 2 เส้น`,
        steps: `ใช้ <span class="math">A = ${defInt("a", "b")} (y<sub>บน</sub> − y<sub>ล่าง</sub>) dx</span> เพื่อรับประกันว่าผลลัพธ์ของพื้นที่เป็นค่าบวกเสมอ`
      },
      {
        id: 27, topic: "mixed", topicName: "แนวผสมออกสอบบ่อย",
        prompt: `<div class="math-stage math">∫ (2sin x + 3cos x) dx =</div>`,
        choices: {
          ก: `<span class="math">−2cos x + 3sin x + C</span>`,
          ข: `<span class="math">2cos x + 3sin x + C</span>`,
          ค: `<span class="math">−2cos x − 3sin x + C</span>`,
          ง: `<span class="math">2sin x + 3cos x + C</span>`,
          จ: `<span class="math">3sin x + C</span>`
        },
        answer: "ก",
        concept: `สมบัติเชิงเส้นของปริพันธ์ <span class="math">∫ [af(x) + bg(x)] dx = a∫ f(x) dx + b∫ g(x) dx</span>`,
        steps: `<span class="math">2∫ sin x dx + 3∫ cos x dx = 2(−cos x) + 3(sin x) + C = −2cos x + 3sin x + C</span>`
      },
      {
        id: 28, topic: "mixed", topicName: "แนวผสมออกสอบบ่อย",
        prompt: `<div class="math-stage math">${defInt("0", "2")} (x<sup>2</sup> + x) dx =</div>`,
        choices: {
          ก: `<span class="math">8/3</span>`,
          ข: `<span class="math">10/3</span>`,
          ค: `<span class="math">14/3</span>`,
          ง: `<span class="math">16/3</span>`,
          จ: `<span class="math">20/3</span>`
        },
        answer: "ค",
        concept: `รวมพหุนามและการคำนวณเศษส่วนในปริพันธ์จำกัดเขต`,
        steps: `<span class="math">[${frac("x<sup>3</sup>", "3")} + ${frac("x<sup>2</sup>", "2")}]<sub>0</sub><sup>2</sup> = (${frac("8", "3")} + ${frac("4", "2")}) − 0 = ${frac("8", "3")} + 2 = ${frac("14", "3")}</span>`
      },
      {
        id: 29, topic: "mixed", topicName: "แนวผสมออกสอบบ่อย",
        prompt: `ข้อใดถูกต้อง`,
        choices: {
          ก: `ปริพันธ์จำกัดเขตต้องใส่ <span class="math">+ C</span>`,
          ข: `ปริพันธ์ไม่จำกัดเขตไม่ต้องใส่ <span class="math">+ C</span>`,
          ค: `ปริพันธ์ไม่จำกัดเขตต้องใส่ <span class="math">+ C</span>`,
          ง: `ทั้งสองกรณีไม่ต้องใส่ <span class="math">+ C</span>`,
          จ: `ทั้งสองกรณีต้องใส่ <span class="math">+ C</span>`
        },
        answer: "ค",
        concept: `ความแตกต่างระหว่าง Indefinite Integral และ Definite Integral`,
        steps: `ปริพันธ์ไม่จำกัดเขตให้ผลลัพธ์เป็นตระกูลฟังก์ชันจึงต้องมีค่าคงตัว <span class="math">+ C</span> ส่วนปริพันธ์จำกัดเขตให้ค่าตัวเลข (<span class="math">C</span> หักล้างกันหมด)`
      },
      {
        id: 30, topic: "mixed", topicName: "แนวผสมออกสอบบ่อย",
        prompt: `<div class="math-stage math">${defInt("0", "1")} 2x(x<sup>2</sup> + 1)<sup>3</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">7/4</span>`,
          ข: `<span class="math">15/4</span>`,
          ค: `<span class="math">4</span>`,
          ง: `<span class="math">5</span>`,
          จ: `<span class="math">6</span>`
        },
        answer: "ข",
        concept: `การแทนค่า <span class="math">u</span> ร่วมกับปริพันธ์จำกัดเขต (ระวังขอบเขตล่างไม่เป็นศูนย์)`,
        steps: `อินทิเกรตได้ <span class="math">[${frac("(x<sup>2</sup> + 1)<sup>4</sup>", "4")}]<sub>0</sub><sup>1</sup> = ${frac("(1 + 1)<sup>4</sup>", "4")} − ${frac("(0 + 1)<sup>4</sup>", "4")} = ${frac("16", "4")} − ${frac("1", "4")} = ${frac("15", "4")}</span>`
      }
    ];

    const QUESTIONS_0110 = [
      // Part A : Integration by Parts / Tabular (1-10)
      {
        id: 1, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `สูตร Integration by Parts คือข้อใด`,
        choices: {
          ก: `<span class="math">∫ u dv = uv + ∫ v du</span>`,
          ข: `<span class="math">∫ u dv = uv − ∫ v du</span>`,
          ค: `<span class="math">∫ u dv = v du − uv</span>`,
          ง: `<span class="math">∫ u dv = u/v − ∫ v du</span>`,
          จ: `<span class="math">∫ u dv = u du − v dv</span>`
        },
        answer: "ข",
        concept: `สูตรการหาปริพันธ์ทีละส่วน (Integration by Parts) มาจากกฎผลคูณของอนุพันธ์ <span class="math">d(uv) = u dv + v du</span>`,
        steps: `ย้ายข้างสมการจะได้ <span class="math">∫ u dv = uv − ∫ v du</span> (ระวังเครื่องหมายตรงกลางต้องเป็นลบเสมอ)`
      },
      {
        id: 2, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div class="math-stage math">∫ xe<sup>x</sup> dx =</div>`,
        choices: {
          ก: `<span class="math">xe<sup>x</sup> + e<sup>x</sup> + C</span>`,
          ข: `<span class="math">xe<sup>x</sup> − e<sup>x</sup> + C</span>`,
          ค: `<span class="math">e<sup>x</sup> + C</span>`,
          ง: `<span class="math">x<sup>2</sup>e<sup>x</sup>/2 + C</span>`,
          จ: `<span class="math">xe<sup>x</sup> + C</span>`
        },
        answer: "ข",
        concept: `ใช้สูตร <span class="math">∫ u dv = uv − ∫ v du</span> โดยเลือก <span class="math">u = x</span> และ <span class="math">dv = e<sup>x</sup> dx</span>`,
        steps: `จะได้ <span class="math">du = dx</span> และ <span class="math">v = e<sup>x</sup></span> แทนในสูตร: <span class="math">xe<sup>x</sup> − ∫ e<sup>x</sup> dx = xe<sup>x</sup> − e<sup>x</sup> + C</span>`
      },
      {
        id: 3, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div class="math-stage math">∫ x sin x dx =</div>`,
        choices: {
          ก: `<span class="math">x cos x − sin x + C</span>`,
          ข: `<span class="math">−x cos x − sin x + C</span>`,
          ค: `<span class="math">−x cos x + sin x + C</span>`,
          ง: `<span class="math">x sin x + cos x + C</span>`,
          จ: `<span class="math">sin x + C</span>`
        },
        answer: "ค",
        concept: `เลือก <span class="math">u = x</span> และ <span class="math">dv = sin x dx</span> (ระวังเครื่องหมายลบซ้อนลบ)`,
        steps: `<span class="math">du = dx, v = −cos x</span> จะได้ <span class="math">x(−cos x) − ∫ (−cos x) dx = −x cos x + sin x + C</span>`
      },
      {
        id: 4, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div class="math-stage math">∫ x cos x dx =</div>`,
        choices: {
          ก: `<span class="math">x sin x + cos x + C</span>`,
          ข: `<span class="math">x sin x − cos x + C</span>`,
          ค: `<span class="math">−x sin x + cos x + C</span>`,
          ง: `<span class="math">x cos x + sin x + C</span>`,
          จ: `<span class="math">cos x + C</span>`
        },
        answer: "ก",
        concept: `เลือก <span class="math">u = x</span> และ <span class="math">dv = cos x dx</span>`,
        steps: `<span class="math">du = dx, v = sin x</span> แทนในสูตรได้ <span class="math">x sin x − ∫ sin x dx = x sin x − (−cos x) + C = x sin x + cos x + C</span>`
      },
      {
        id: 5, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div>สำหรับ</div><div class="math-stage math">∫ x<sup>2</sup>e<sup>x</sup> dx</div><div>ควรใช้วิธีใด</div>`,
        choices: {
          ก: `u-substitution`,
          ข: `Partial Fraction`,
          ค: `Tabular Integration`,
          ง: `Double Integral`,
          จ: `Trig Substitution`
        },
        answer: "ค",
        concept: `เมื่อ <span class="math">u</span> เป็นพหุนามดีกรีตั้งแต่ 2 ขึ้นไปคูณกับ <span class="math">e<sup>ax</sup>, sin(ax), cos(ax)</span> วิธีสร้างตารางจะรวดเร็วและลดโอกาสผิดเครื่องหมาย`,
        steps: `เลือกใช้ <strong>Tabular Integration</strong> โดยดิฟ <span class="math">x<sup>2</sup></span> จนเหลือ 0 และอินทิเกรต <span class="math">e<sup>x</sup></span> คู่กัน`
      },
      {
        id: 6, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `เครื่องหมายในตาราง Tabular เริ่มอย่างไร`,
        choices: {
          ก: `<span class="math">−, +, −, +</span>`,
          ข: `<span class="math">+, −, +, −</span>`,
          ค: `<span class="math">+, +, −, −</span>`,
          ง: `<span class="math">−, −, +, +</span>`,
          จ: `<span class="math">+, +, +, +</span>`
        },
        answer: "ข",
        concept: `เครื่องหมายของพจน์คูณทแยงใน Tabular Integration สลับกันตามสูตร <span class="math">+u·v<sub>1</sub> − u'·v<sub>2</sub> + u''·v<sub>3</sub> − ...</span>`,
        steps: `เริ่มต้นแถวแรกด้วยเครื่องหมาย <strong>+</strong> แล้วสลับเป็น <strong>−, +, −</strong> ตามลำดับ`
      },
      {
        id: 7, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div class="math-stage math">∫ x<sup>2</sup>e<sup>x</sup> dx</div><div>มีคำตอบเป็น</div>`,
        choices: {
          ก: `<span class="math">e<sup>x</sup>(x<sup>2</sup> + 2x + 2) + C</span>`,
          ข: `<span class="math">e<sup>x</sup>(x<sup>2</sup> − 2x + 2) + C</span>`,
          ค: `<span class="math">x<sup>2</sup>e<sup>x</sup> + C</span>`,
          ง: `<span class="math">e<sup>x</sup>(x<sup>2</sup> − 2) + C</span>`,
          จ: `<span class="math">e<sup>x</sup>(x<sup>2</sup> + x + 1) + C</span>`
        },
        answer: "ข",
        concept: `ใช้ Tabular Integration: คอลัมน์ดิฟ <span class="math">x<sup>2</sup> → 2x → 2 → 0</span> คอลัมน์อินทิเกรต <span class="math">e<sup>x</sup> → e<sup>x</sup> → e<sup>x</sup> → e<sup>x</sup></span>`,
        steps: `คูณทแยงพร้อมเครื่องหมาย <span class="math">+ − +</span> ได้ <span class="math">+x<sup>2</sup>e<sup>x</sup> − 2xe<sup>x</sup> + 2e<sup>x</sup> + C = e<sup>x</sup>(x<sup>2</sup> − 2x + 2) + C</span>`
      },
      {
        id: 8, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div class="math-stage math">∫ x<sup>2</sup> sin x dx</div><div>ควรใช้วิธีใด</div>`,
        choices: {
          ก: `Partial Fraction`,
          ข: `Double Integral`,
          ค: `Trig Sub`,
          ง: `Tabular Integration`,
          จ: `Volume`
        },
        answer: "ง",
        concept: `พหุนาม <span class="math">x<sup>2</sup></span> (ดิฟ 3 ครั้งเป็นศูนย์) คูณกับฟังก์ชันตรีโกณมิติ <span class="math">sin x</span> (อินทิเกรตซ้ำได้ง่าย)`,
        steps: `ใช้ <strong>Tabular Integration</strong> แทนการทำ By Parts ซ้ำ 2 รอบ`
      },
      {
        id: 9, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `ใน LIATE ข้อใดควรเลือกเป็น <span class="math">u</span> ก่อน`,
        choices: {
          ก: `Exponential`,
          ข: `Trigonometric`,
          ค: `Algebraic`,
          ง: `Constant`,
          จ: `Radical`
        },
        answer: "ค",
        concept: `ลำดับการเลือก <span class="math">u</span> ตามหลัก <strong>L-I-A-T-E</strong>: Logarithmic → Inverse Trig → Algebraic → Trigonometric → Exponential`,
        steps: `ในบรรดาตัวเลือกที่ให้มา <strong>Algebraic (A)</strong> มาก่อน Trigonometric (T) และ Exponential (E)`
      },
      {
        id: 10, topic: "partA", topicName: "Part A: By Parts / Tabular",
        prompt: `<div class="math-stage math">∫ ln x dx</div><div>เลือก</div>`,
        choices: {
          ก: `<span class="math">u = dx</span>`,
          ข: `<span class="math">u = x</span>`,
          ค: `<span class="math">u = ln x</span>`,
          ง: `<span class="math">u = 1</span>`,
          จ: `<span class="math">u = x<sup>2</sup></span>`
        },
        answer: "ค",
        concept: `ตามหลัก LIATE ฟังก์ชันลอการิทึม (L) อยู่ลำดับแรกสุด และเราไม่มีสูตรอินทิเกรต <span class="math">ln x</span> โดยตรง`,
        steps: `เลือก <span class="math">u = ln x</span> และ <span class="math">dv = dx</span> จะได้ <span class="math">du = ${frac("1", "x")} dx</span> และ <span class="math">v = x</span>`
      },

      // Part B : Partial Fraction / Trig Substitution (11-20)
      {
        id: 11, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">${frac("1", "(x − 1)(x + 2)")}</div><div>ควรตั้งเป็น</div>`,
        choices: {
          ก: `<span class="math">${frac("A", "x − 1")} + ${frac("B", "x + 2")}</span>`,
          ข: `<span class="math">${frac("A", "(x − 1)<sup>2</sup>")}</span>`,
          ค: `<span class="math">${frac("Ax + B", "(x − 1)(x + 2)")}</span>`,
          ง: `<span class="math">${frac("A", "x − 1")} + ${frac("B", "(x − 1)<sup>2</sup>")}</span>`,
          จ: `<span class="math">${frac("A", "x + 2")}</span>`
        },
        answer: "ก",
        concept: `ตัวส่วนแยกตัวประกอบเป็นพหุนามเชิงเส้นที่ไม่ซ้ำกัน (Distinct Linear Factors)`,
        steps: `แยกเป็นเศษส่วนย่อยที่มีตัวเศษเป็นค่าคงตัว <span class="math">A, B</span> คือ <span class="math">${frac("A", "x − 1")} + ${frac("B", "x + 2")}</span>`
      },
      {
        id: 12, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `ก่อนทำ Partial Fraction ถ้าดีกรีเศษ ≥ ดีกรีส่วน ต้องทำอะไร`,
        choices: {
          ก: `ดิฟ`,
          ข: `อินทิเกรต`,
          ค: `หารพหุนาม`,
          ง: `แทนค่า u`,
          จ: `แทนค่า θ`
        },
        answer: "ค",
        concept: `เศษส่วนพหุนามต้องเป็นเศษส่วนแท้ (Proper Rational Function: ดีกรีเศษ < ดีกรีส่วน) ก่อนแยกเศษส่วนย่อย`,
        steps: `ต้องทำการ<strong>หารพหุนาม (Polynomial Long Division)</strong> ให้เหลือเศษที่มีดีกรีน้อยกว่าตัวส่วนก่อนเสมอ`
      },
      {
        id: 13, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">√(a<sup>2</sup> − x<sup>2</sup>)</div><div>ควรแทน</div>`,
        choices: {
          ก: `<span class="math">x = a tan θ</span>`,
          ข: `<span class="math">x = a sec θ</span>`,
          ค: `<span class="math">x = a sin θ</span>`,
          ง: `<span class="math">x = a cos θ</span>`,
          จ: `<span class="math">x = a cot θ</span>`
        },
        answer: "ค",
        concept: `รูปแบบค่าคงตัวลบตัวแปรกำลังสอง <span class="math">√(a<sup>2</sup> − x<sup>2</sup>)</span> ใช้คู่กับอัตลักษณ์ <span class="math">1 − sin<sup>2</sup> θ = cos<sup>2</sup> θ</span>`,
        steps: `แทน <span class="math">x = a sin θ</span> จะได้ <span class="math">√(a<sup>2</sup> − a<sup>2</sup>sin<sup>2</sup> θ) = a cos θ</span>`
      },
      {
        id: 14, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">√(a<sup>2</sup> + x<sup>2</sup>)</div><div>ควรแทน</div>`,
        choices: {
          ก: `<span class="math">x = a sin θ</span>`,
          ข: `<span class="math">x = a tan θ</span>`,
          ค: `<span class="math">x = a sec θ</span>`,
          ง: `<span class="math">x = a cos θ</span>`,
          จ: `<span class="math">x = a cot θ</span>`
        },
        answer: "ข",
        concept: `รูปแบบผลบวกกำลังสอง <span class="math">√(a<sup>2</sup> + x<sup>2</sup>)</span> ใช้คู่กับอัตลักษณ์ <span class="math">1 + tan<sup>2</sup> θ = sec<sup>2</sup> θ</span>`,
        steps: `แทน <span class="math">x = a tan θ</span> จะได้ <span class="math">√(a<sup>2</sup> + a<sup>2</sup>tan<sup>2</sup> θ) = a sec θ</span>`
      },
      {
        id: 15, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">√(x<sup>2</sup> − a<sup>2</sup>)</div><div>ควรแทน</div>`,
        choices: {
          ก: `<span class="math">x = a sin θ</span>`,
          ข: `<span class="math">x = a tan θ</span>`,
          ค: `<span class="math">x = a sec θ</span>`,
          ง: `<span class="math">x = a cos θ</span>`,
          จ: `<span class="math">x = a csc θ</span>`
        },
        answer: "ค",
        concept: `รูปแบบตัวแปรกำลังสองลบค่าคงตัว <span class="math">√(x<sup>2</sup> − a<sup>2</sup>)</span> ใช้คู่กับ <span class="math">sec<sup>2</sup> θ − 1 = tan<sup>2</sup> θ</span>`,
        steps: `แทน <span class="math">x = a sec θ</span> จะได้ <span class="math">√(a<sup>2</sup>sec<sup>2</sup> θ − a<sup>2</sup>) = a tan θ</span>`
      },
      {
        id: 16, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `อัตลักษณ์ที่ใช้บ่อยกับ <span class="math">tan</span> คือ`,
        choices: {
          ก: `<span class="math">1 − sin<sup>2</sup> θ = cos<sup>2</sup> θ</span>`,
          ข: `<span class="math">1 + tan<sup>2</sup> θ = sec<sup>2</sup> θ</span>`,
          ค: `<span class="math">sin<sup>2</sup> + cos<sup>2</sup> = 0</span>`,
          ง: `<span class="math">sec<sup>2</sup> + tan<sup>2</sup> = 1</span>`,
          จ: `<span class="math">cot<sup>2</sup> + 1 = sec<sup>2</sup></span>`
        },
        answer: "ข",
        concept: `อัตลักษณ์พีทาโกรัสของตรีโกณมิติ (เกิดจากการหาร <span class="math">sin<sup>2</sup> θ + cos<sup>2</sup> θ = 1</span> ด้วย <span class="math">cos<sup>2</sup> θ</span> ตลอดสมการ)`,
        steps: `จะได้ <span class="math">tan<sup>2</sup> θ + 1 = sec<sup>2</sup> θ</span> หรือ <span class="math">1 + tan<sup>2</sup> θ = sec<sup>2</sup> θ</span>`
      },
      {
        id: 17, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">∫ ${frac("dx", "x<sup>2</sup> + 1")}</div><div>คำตอบคือ</div>`,
        choices: {
          ก: `<span class="math">tan<sup>−1</sup> x + C</span>`,
          ข: `<span class="math">ln|x| + C</span>`,
          ค: `<span class="math">sec<sup>−1</sup> x + C</span>`,
          ง: `<span class="math">1/(x<sup>2</sup> + 1) + C</span>`,
          จ: `<span class="math">x + C</span>`
        },
        answer: "ก",
        concept: `สูตรปริพันธ์มาตรฐานของฟังก์ชันตรีโกณมิติผกผัน <span class="math">∫ ${frac("dx", "x<sup>2</sup> + a<sup>2</sup>")} = ${frac("1", "a")}tan<sup>−1</sup>(${frac("x", "a")}) + C</span>`,
        steps: `เมื่อ <span class="math">a = 1</span> จะได้ <span class="math">tan<sup>−1</sup> x + C</span> (หรือ <span class="math">arctan x + C</span>)`
      },
      {
        id: 18, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">∫ ${frac("dx", "√(9 − x<sup>2</sup>)")}</div><div>ใช้การแทนค่าแบบใด</div>`,
        choices: {
          ก: `<span class="math">x = 3 tan θ</span>`,
          ข: `<span class="math">x = 3 sec θ</span>`,
          ค: `<span class="math">x = 3 sin θ</span>`,
          ง: `<span class="math">x = 9 sin θ</span>`,
          จ: `<span class="math">x = sin θ</span>`
        },
        answer: "ค",
        concept: `จัดรูป <span class="math">√(9 − x<sup>2</sup>) = √(3<sup>2</sup> − x<sup>2</sup>)</span> ซึ่งตรงกับ <span class="math">√(a<sup>2</sup> − x<sup>2</sup>)</span> โดยที่ <span class="math">a = 3</span>`,
        steps: `แทนค่า <span class="math">x = a sin θ = 3 sin θ</span>`
      },
      {
        id: 19, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">∫ ${frac("dx", "x<sup>2</sup> − 1")}</div><div>เหมาะกับวิธีใด</div>`,
        choices: {
          ก: `Tabular`,
          ข: `Partial Fraction`,
          ค: `Double Integral`,
          ง: `Triple Integral`,
          จ: `Cylindrical`
        },
        answer: "ข",
        concept: `ตัวส่วนสามารถแยกตัวประกอบเป็นผลต่างกำลังสอง <span class="math">x<sup>2</sup> − 1 = (x − 1)(x + 1)</span>`,
        steps: `ใช้ <strong>Partial Fraction</strong> แยกเป็น <span class="math">${frac("A", "x − 1")} + ${frac("B", "x + 1")}</span> แล้วอินทิเกรตได้รูป <span class="math">ln</span>`
      },
      {
        id: 20, topic: "partB", topicName: "Part B: Partial Fraction / Trig Sub",
        prompt: `<div class="math-stage math">∫ ${frac("x", "x<sup>2</sup> + 4")} dx</div><div>เหมาะกับวิธีใด</div>`,
        choices: {
          ก: `Trig Sub`,
          ข: `Partial Fraction`,
          ค: `Double Integral`,
          ง: `u-substitution`,
          จ: `Triple Integral`
        },
        answer: "ง",
        concept: `สังเกตตัวเศษมีดีกรีน้อยกว่าตัวส่วนอยู่ 1 (<span class="math">x</span> กับ <span class="math">x<sup>2</sup></span>) ซึ่งเป็นอนุพันธ์ของตัวส่วน`,
        steps: `ใช้ <strong>u-substitution</strong> ให้ <span class="math">u = x<sup>2</sup> + 4 ⇒ du = 2x dx</span> ได้คำตอบ <span class="math">${frac("1", "2")}ln(x<sup>2</sup> + 4) + C</span>`
      },

      // Part C : Double / Triple Integrals (21-30)
      {
        id: 21, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `Double Integral ใช้หาสิ่งใดได้`,
        choices: {
          ก: `ระยะทาง`,
          ข: `พื้นที่`,
          ค: `ความเร่ง`,
          ง: `อัตราเร็ว`,
          จ: `มุม`
        },
        answer: "ข",
        concept: `เมื่อกำหนดฟังก์ชัน <span class="math">f(x, y) = 1</span> บนบริเวณ <span class="math">R</span> ในระนาบ 2 มิติ`,
        steps: `<span class="math">${dblIntSub("R")} 1 dA = พื้นที่ของบริเวณ R</span> (และหาก <span class="math">f(x, y) ≥ 0</span> จะได้ปริมาตรใต้พื้นผิว)`
      },
      {
        id: 22, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `Triple Integral ใช้หาสิ่งใดได้`,
        choices: {
          ก: `ปริมาตร`,
          ข: `ความสูง`,
          ค: `พื้นที่`,
          ง: `ความยาว`,
          จ: `แรง`
        },
        answer: "ก",
        concept: `เมื่อกำหนดฟังก์ชัน <span class="math">f(x, y, z) = 1</span> บนทรงตัน <span class="math">E</span> ในปริภูมิ 3 มิติ`,
        steps: `<span class="math">∭<sub>E</sub> 1 dV = ปริมาตรของทรงตัน E</span>`
      },
      {
        id: 23, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `<div>ลำดับการคำนวณของ</div><div class="math-stage math">${dblIntSub("R")} f(x, y) dA</div><div>คือ</div>`,
        choices: {
          ก: `นอกก่อน`,
          ข: `พร้อมกัน`,
          ค: `ในก่อน`,
          ง: `คูณทีเดียว`,
          จ: `ดิฟก่อน`
        },
        answer: "ค",
        concept: `การอินทิเกรตซ้อน (Iterated Integrals) ทำจากชั้นในสุดออกมาชั้นนอกสุด`,
        steps: `คำนวณ<strong>อินทิกรัลชั้นในก่อน (ในก่อน)</strong> โดยมองตัวแปรชั้นนอกเสมือนค่าคงตัว แล้วจึงอินทิเกรตชั้นนอก`
      },
      {
        id: 24, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `การเปลี่ยนลำดับอินทิเกรตต้องทำอะไรก่อน`,
        choices: {
          ก: `หาอนุพันธ์`,
          ข: `เขียนกราฟบริเวณ`,
          ค: `ใช้ LIATE`,
          ง: `ใช้ Partial Fraction`,
          จ: `แทนค่า θ`
        },
        answer: "ข",
        concept: `การสลับลำดับ <span class="math">dy dx ↔ dx dy</span> ไม่สามารถสลับตัวเลขขอบเขตตรงๆ ได้หากขอบเขตเป็นฟังก์ชัน`,
        steps: `ต้อง<strong>เขียนกราฟบริเวณ (Sketch Region R)</strong> จากขอบเขตเดิมก่อน เพื่ออ่านขอบเขตใหม่ในทิศทางตรงข้ามให้ถูกต้อง`
      },
      {
        id: 25, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `<div>ใน Cylindrical Coordinate</div><div class="math-stage math">x = r cos θ</div><div>ถูกหรือไม่</div>`,
        choices: {
          ก: `ถูก`,
          ข: `ผิด`,
          ค: `แล้วแต่โจทย์`,
          ง: `ใช้ได้เฉพาะ 2D`,
          จ: `ใช้ไม่ได้`
        },
        answer: "ก",
        concept: `พิกัดทรงกระบอก (Cylindrical Coordinates: <span class="math">(r, θ, z)</span>) คือการขยายพิกัดเชิงขั้วจาก 2 มิติ เพิ่มแกน <span class="math">z</span>`,
        steps: `<strong>ถูกต้อง</strong> ความสัมพันธ์การแปลงพิกัดคือ <span class="math">x = r cos θ, y = r sin θ, z = z</span>`
      },
      {
        id: 26, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `<div>ใน Cylindrical Coordinate</div><div class="math-stage math">y =</div>`,
        choices: {
          ก: `<span class="math">r cos θ</span>`,
          ข: `<span class="math">r sin θ</span>`,
          ค: `<span class="math">r<sup>2</sup></span>`,
          ง: `<span class="math">rθ</span>`,
          จ: `<span class="math">θ</span>`
        },
        answer: "ข",
        concept: `ความสัมพันธ์ระหว่างพิกัดฉากกับพิกัดเชิงขั้ว/พิกัดทรงกระบอก`,
        steps: `<span class="math">x = r cos θ</span> และ <span class="math">y = r sin θ</span>`
      },
      {
        id: 27, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `Jacobian ของ Cylindrical Coordinate เท่ากับ`,
        choices: {
          ก: `<span class="math">1</span>`,
          ข: `<span class="math">r</span>`,
          ค: `<span class="math">r<sup>2</sup></span>`,
          ง: `<span class="math">θ</span>`,
          จ: `<span class="math">2r</span>`
        },
        answer: "ข",
        concept: `ตัวประกอบการแปลงปริมาตร <span class="math">dV = dx dy dz</span> ในระบบพิกัดทรงกระบอก`,
        steps: `ค่า Jacobian คือ <span class="math">r</span> ดังนั้น <span class="math">dV = r dz dr dθ</span> (ห้ามลืมคูณ <span class="math">r</span> ก่อนอินทิเกรต)`
      },
      {
        id: 28, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `ปริมาตรทรงตันมักใช้`,
        choices: {
          ก: `Single Integral`,
          ข: `Double Integral`,
          ค: `Triple Integral`,
          ง: `Differentiation`,
          จ: `Matrix`
        },
        answer: "ค",
        concept: `การหาปริมาตรของทรงตัน 3 มิติทั่วไปที่มีขอบเขตซับซ้อนทั้งด้านบน-ล่างและด้านข้าง`,
        steps: `นิยมใช้ <strong>Triple Integral</strong> (<span class="math">V = ∭<sub>E</sub> dV</span>) ทั้งในพิกัดฉาก พิกัดทรงกระบอก และพิกัดทรงกลม`
      },
      {
        id: 29, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `ถ้าพื้นที่สมมาตรรอบแกน <span class="math">y</span> และฟังก์ชันเป็นฟังก์ชันคี่ ผลรวมจะได้`,
        choices: {
          ก: `<span class="math">1</span>`,
          ข: `<span class="math">−1</span>`,
          ค: `<span class="math">2</span>`,
          ง: `<span class="math">0</span>`,
          จ: `<span class="math">π</span>`
        },
        answer: "ง",
        concept: `สมบัติสมมาตรของปริพันธ์บนช่วง <span class="math">[−a, a]</span> สำหรับฟังก์ชันคี่ (<span class="math">f(−x) = −f(x)</span>)`,
        steps: `พื้นที่ฝั่งซ้ายและฝั่งขวาของแกน <span class="math">y</span> มีขนาดเท่ากันแต่เครื่องหมายตรงข้าม จึงหักล้างกันได้ <strong>0</strong> เสมอ`
      },
      {
        id: 30, topic: "partC", topicName: "Part C: Double / Triple Integrals",
        prompt: `วิธีที่สำคัญที่สุดของ 0110 คือข้อใด`,
        choices: {
          ก: `Integration by Parts`,
          ข: `Partial Fraction`,
          ค: `Double Integral`,
          ง: `Triple Integral`,
          จ: `ทุกข้อข้างต้น`
        },
        answer: "จ",
        concept: `ภาพรวมเนื้อหาหลักของรายวิชา ENG51 0110 ครอบคลุมทั้งเทคนิคการอินทิเกรตขั้นสูงและการอินทิเกรตหลายชั้น`,
        steps: `ทั้ง <strong>Integration by Parts, Partial Fraction, Double Integral และ Triple Integral</strong> ล้วนเป็นหัวใจสำคัญที่ออกสอบครบทุกส่วน`
      }
    ];

    const COURSES = {
      "0109": {
        code: "ENG51 0109",
        title: "Basic Integration — Mock Examination",
        subtitle: "แบบทดสอบมาตรฐานรายวิชาแคลคูลัส (30 ข้อ • 5 หมวดเนื้อหาหลัก)",
        durationSec: 45 * 60,
        choiceKeys: ["ก", "ข", "ค", "ง", "จ"],
        questions: QUESTIONS_0109,
        filters: [
          { id: "all", label: "ทั้งหมด (30)" },
          { id: "basic", label: "สูตรพื้นฐาน (1–14)" },
          { id: "usub", label: "แทนค่า u (15–18)" },
          { id: "definite", label: "จำกัดเขต (19–22)" },
          { id: "area", label: "พื้นที่ (23–26)" },
          { id: "mixed", label: "แนวผสม (27–30)" }
        ],
        groups: {
          basic: { label: "สูตรพื้นฐาน (1–14)", total: 14 },
          usub: { label: "การแทนค่า u (15–18)", total: 4 },
          definite: { label: "ปริพันธ์จำกัดเขต (19–22)", total: 4 },
          area: { label: "พื้นที่ใต้/ระหว่างกราฟ (23–26)", total: 4 },
          mixed: { label: "แนวผสมออกสอบบ่อย (27–30)", total: 4 }
        },
        verdicts: {
          high: ["ยอดเยี่ยม! พร้อมสำหรับสนามสอบจริง ENG51 0109", "พื้นฐานแม่นยำมาก แนะนำทบทวนเฉพาะจุดที่พลาดเล็กน้อยเพื่อเก็บคะแนนเต็ม"],
          mid: ["ผ่านเกณฑ์มาตรฐาน — ต่อยอดได้อีก", "เข้าใจโครงสร้างหลักแล้ว ลองกดดูตัวกรอง 'เฉพาะข้อที่ผิด' เพื่ออุดรอยรั่วในหมวดที่คะแนนยังต่ำ"],
          low: ["ควรทบทวนสูตรพื้นฐานเพิ่มเติม", "แนะนำเปิด 'โหมดติว (เฉลยทันทีที่เลือก)' และไล่ฝึกทีละหมวดตั้งแต่ข้อ 1–14 ก่อนทำจับเวลาอีกครั้ง"]
        }
      },
      "0110": {
        code: "ENG51 0110",
        title: "Integrals — Mock Examination",
        subtitle: "แบบทดสอบมาตรฐานรายวิชาแคลคูลัส (30 ข้อ • Part A / Part B / Part C)",
        durationSec: 45 * 60,
        choiceKeys: ["ก", "ข", "ค", "ง", "จ"],
        questions: QUESTIONS_0110,
        filters: [
          { id: "all", label: "ทั้งหมด (30)" },
          { id: "partA", label: "Part A: By Parts / Tabular (1–10)" },
          { id: "partB", label: "Part B: Partial Fraction / Trig Sub (11–20)" },
          { id: "partC", label: "Part C: Double / Triple Integrals (21–30)" }
        ],
        groups: {
          partA: { label: "Part A: By Parts / Tabular (1–10)", total: 10 },
          partB: { label: "Part B: Partial Fraction / Trig Sub (11–20)", total: 10 },
          partC: { label: "Part C: Double / Triple Integrals (21–30)", total: 10 }
        },
        verdicts: {
          high: ["ยอดเยี่ยม! พร้อมลุยข้อสอบ ENG51 0110", "แม่นยำครบทั้ง 3 พาร์ท แนะนำทบทวนเฉพาะจุดที่พลาดเล็กน้อยเพื่อเก็บคะแนนเต็ม"],
          mid: ["ผ่านเกณฑ์มาตรฐาน — ต่อยอดได้อีก", "จับหลักการหลักได้แล้ว ลองกดดูตัวกรอง 'เฉพาะข้อที่ผิด' เพื่อเช็กจุดที่ยังสับสนระหว่างสูตร"],
          low: ["ควรทบทวนหลักการแยกเทคนิคแต่ละพาร์ท", "แนะนำเปิด 'โหมดติว (เฉลยทันทีที่เลือก)' และไล่ฝึกทีละ Part (Part A → B → C) ก่อนจับเวลาใหม่"]
        }
      },
      "english": {
        code: "ENGLISH",
        title: "English Proficiency Exam — Mock Test",
        subtitle: "แนวข้อสอบวัดสมิทธิภาพภาษาอังกฤษ เมษายน 2027 (50 ข้อ • ระดับ A2–B1 • 60 นาที)",
        durationSec: 60 * 60,
        choiceKeys: ["ก", "ข", "ค", "ง"],
        questions: QUESTIONS_ENGLISH,
        filters: [
          { id: "all", label: "ทั้งหมด (50)" },
          { id: "vocab", label: "Part 1: Vocabulary (1–10)" },
          { id: "grammar", label: "Part 2: Grammar (11–25)" },
          { id: "conversation", label: "Part 3: Conversation (26–35)" },
          { id: "reading", label: "Part 4: Reading (36–45)" },
          { id: "error", label: "Part 5: Error & Sentence (46–50)" }
        ],
        groups: {
          vocab: { label: "Part 1: Vocabulary (1–10)", total: 10 },
          grammar: { label: "Part 2: Grammar (11–25)", total: 15 },
          conversation: { label: "Part 3: Conversation (26–35)", total: 10 },
          reading: { label: "Part 4: Reading (36–45)", total: 10 },
          error: { label: "Part 5: Error & Sentence (46–50)", total: 5 }
        },
        verdicts: {
          high: ["ดีเยี่ยม! (40–50 คะแนน) พื้นฐานภาษาอังกฤษแข็งแกร่ง", "พร้อมฝึกข้อสอบระดับยากขึ้น และทบทวนจุดที่พลาดเล็กน้อยเพื่อเก็บคะแนนเต็มในเดือนเมษายน 2027"],
          mid: ["ดี – ดีมาก (30–39 คะแนน) — ต่อยอดได้อีก", "เข้าใจโครงสร้างหลักแล้ว ลองกดดูตัวกรอง 'เฉพาะข้อที่ผิด' เพื่อทบทวน Grammar และ Reading เพิ่มเติม"],
          low: ["ควรทบทวนคำศัพท์และโครงสร้างประโยคพื้นฐาน", "แนะนำเปิด 'โหมดติว (เฉลยทันทีที่เลือก)' ฝึกแปลโจทย์และทบทวนทีละ Part ก่อนทำจับเวลาใหม่อีกครั้ง"]
        }
      }
    };

const EXAM_DURATION_SEC = 45 * 60;

module.exports = {
  frac,
  defInt,
  dblIntSub,
  QUESTIONS_0109,
  QUESTIONS_0110,
  QUESTIONS_ENGLISH,
  COURSES,
  EXAM_DURATION_SEC,
};
