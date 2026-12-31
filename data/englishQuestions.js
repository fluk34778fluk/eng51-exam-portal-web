"use strict";

const PASSAGE_1 = `<div class="passage-box"><div class="passage-title">📖 Passage 1: Daily Routine (ใช้ตอบคำถามข้อ 36–40)</div><p>Anna is a university student. She wakes up at 6 a.m. every morning. She usually has breakfast with her family before going to university. She studies English and mathematics. In the afternoon, she works part-time at a coffee shop. She enjoys her job because she can meet many people. In her free time, she likes reading books and listening to music.</p></div>`;

const PASSAGE_2 = `<div class="passage-box"><div class="passage-title">📖 Passage 2: Healthy Lifestyle (ใช้ตอบคำถามข้อ 41–45)</div><p>Maintaining a healthy lifestyle is important for everyone. Regular exercise helps people stay physically fit and reduces stress. Eating a balanced diet that includes fruits and vegetables is also essential. In addition, getting enough sleep improves concentration and memory. Health experts recommend that adults sleep between seven and nine hours each night. Drinking enough water is another simple way to maintain good health.</p></div>`;

const QUESTIONS_ENGLISH = [
  // PART 1: Vocabulary (1–10)
  {
    id: 1, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `The word "purchase" means ______.`,
    choices: { ก: `Sell`, ข: `Buy`, ค: `Borrow`, ง: `Give` },
    answer: "ข",
    concept: `คำศัพท์ความหมายเหมือนกัน (Synonym)`,
    steps: `<strong>purchase</strong> แปลว่า ซื้อ มีความหมายเหมือนกับคำว่า <strong>Buy</strong> (ส่วน Sell = ขาย, Borrow = ยืม, Give = ให้)`
  },
  {
    id: 2, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `She is very ______. She always helps other people.`,
    choices: { ก: `Lazy`, ข: `Angry`, ค: `Kind`, ง: `Rude` },
    answer: "ค",
    concept: `คำคุณศัพท์บอกลักษณะนิสัย (Personality Adjectives)`,
    steps: `บริบทบอกว่า "เธอชอบช่วยเหลือผู้อื่นเสมอ" จึงตรงกับคำว่า <strong>Kind</strong> (ใจดี มีน้ำใจ)`
  },
  {
    id: 3, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `The opposite of "expensive" is ______.`,
    choices: { ก: `Cheap`, ข: `Difficult`, ค: `Beautiful`, ง: `Important` },
    answer: "ก",
    concept: `คำตรงข้าม (Antonym)`,
    steps: `<strong>expensive</strong> แปลว่า แพง คำตรงข้ามคือ <strong>Cheap</strong> (ราคาถูก)`
  },
  {
    id: 4, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `I usually ______ breakfast at 7 a.m.`,
    choices: { ก: `Do`, ข: `Make`, ค: `Take`, ง: `Have` },
    answer: "ง",
    concept: `การใช้คำคู่กัน (Collocation) กับมื้ออาหาร`,
    steps: `สำนวนภาษาอังกฤษใช้ <strong>have breakfast / lunch / dinner</strong> แปลว่า รับประทานอาหารเช้า/กลางวัน/เย็น`
  },
  {
    id: 5, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `The students must ______ their homework before Friday.`,
    choices: { ก: `Finish`, ข: `Forget`, ค: `Lose`, ง: `Break` },
    answer: "ก",
    concept: `คำกริยาให้เหมาะสมกับบริบท`,
    steps: `นักเรียนต้อง <strong>Finish</strong> (ทำ...ให้เสร็จ) การบ้านก่อนวันศุกร์`
  },
  {
    id: 6, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `The word "rapid" is closest in meaning to ______.`,
    choices: { ก: `Slow`, ข: `Fast`, ค: `Weak`, ง: `Small` },
    answer: "ข",
    concept: `คำศัพท์ความหมายใกล้เคียง (Synonym)`,
    steps: `<strong>rapid</strong> แปลว่า รวดเร็ว มีความหมายใกล้เคียงที่สุดกับ <strong>Fast</strong>`
  },
  {
    id: 7, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `My father works in a hospital. He is a ______.`,
    choices: { ก: `Farmer`, ข: `Driver`, ค: `Doctor`, ง: `Chef` },
    answer: "ค",
    concept: `คำศัพท์เกี่ยวกับอาชีพและสถานที่ทำงาน`,
    steps: `ทำงานในโรงพยาบาล (hospital) อาชีพที่สอดคล้องที่สุดคือ <strong>Doctor</strong> (แพทย์)`
  },
  {
    id: 8, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `Please ______ the lights before leaving the room.`,
    choices: { ก: `Turn on`, ข: `Look for`, ค: `Put on`, ง: `Turn off` },
    answer: "ง",
    concept: `กริยาวลี (Phrasal Verbs)`,
    steps: `ก่อนออกจากห้องควร <strong>Turn off</strong> (ปิด) ไฟ (Turn on = เปิด, Look for = มองหา, Put on = สวมใส่)`
  },
  {
    id: 9, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `The weather is very hot today. I feel ______.`,
    choices: { ก: `Thirsty`, ข: `Hungry`, ค: `Sleepy`, ง: `Angry` },
    answer: "ก",
    concept: `คำคุณศัพท์บอกความรู้สึกตามสภาพอากาศ`,
    steps: `อากาศร้อนมากจึงรู้สึก <strong>Thirsty</strong> (กระหายน้ำ)`
  },
  {
    id: 10, topic: "vocab", topicName: "Part 1: Vocabulary (คำศัพท์)",
    prompt: `The word "important" means ______.`,
    choices: { ก: `Dangerous`, ข: `Necessary`, ค: `Difficult`, ง: `Interesting` },
    answer: "ข",
    concept: `คำศัพท์ความหมายใกล้เคียง`,
    steps: `<strong>important</strong> (สำคัญ) ใกล้เคียงกับ <strong>Necessary</strong> (จำเป็น) มากที่สุดในตัวเลือก`
  },

  // PART 2: Grammar (11–25)
  {
    id: 11, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `She ______ to school every day.`,
    choices: { ก: `Go`, ข: `Goes`, ค: `Going`, ง: `Gone` },
    answer: "ข",
    concept: `Present Simple Tense (กิจวัตรประจำวัน + ประธานเอกพจน์)`,
    steps: `มีคำว่า <strong>every day</strong> และประธานคือ <strong>She</strong> กริยาต้องเติม -es เป็น <strong>Goes</strong>`
  },
  {
    id: 12, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `They ______ watching television now.`,
    choices: { ก: `Is`, ข: `Am`, ค: `Are`, ง: `Be` },
    answer: "ค",
    concept: `Present Continuous Tense (S + is/am/are + V.ing)`,
    steps: `ประธานพหูพจน์ <strong>They</strong> ใช้คู่กับ <strong>Are</strong>`
  },
  {
    id: 13, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `I ______ my homework yesterday.`,
    choices: { ก: `Do`, ข: `Does`, ค: `Doing`, ง: `Did` },
    answer: "ง",
    concept: `Past Simple Tense (เหตุการณ์ในอดีต)`,
    steps: `มีคำบอกเวลาในอดีต <strong>yesterday</strong> จึงต้องใช้กริยาช่อง 2 คือ <strong>Did</strong>`
  },
  {
    id: 14, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `He has lived in Bangkok ______ 2020.`,
    choices: { ก: `Since`, ข: `For`, ค: `During`, ง: `From` },
    answer: "ก",
    concept: `การใช้ Since กับ For ใน Present Perfect Tense`,
    steps: `<strong>2020</strong> เป็นจุดเริ่มต้นของเวลา (ปี ค.ศ.) จึงใช้ <strong>Since</strong> (ตั้งแต่) ส่วน For ใช้ตามด้วยระยะเวลา`
  },
  {
    id: 15, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `If it rains tomorrow, we ______ at home.`,
    choices: { ก: `Stay`, ข: `Will stay`, ค: `Stayed`, ง: `Staying` },
    answer: "ข",
    concept: `If-Clause Type 1 (เหตุการณ์ที่เป็นไปได้ในอนาคต)`,
    steps: `โครงสร้าง: <strong>If + Present Simple, S + will + V.inf</strong> จึงตอบ <strong>Will stay</strong>`
  },
  {
    id: 16, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `This book is ______ than that one.`,
    choices: { ก: `Interesting`, ข: `Most interesting`, ค: `More interesting`, ง: `Interest` },
    answer: "ค",
    concept: `การเปรียบเทียบขั้นกว่า (Comparative Degree)`,
    steps: `มีคำว่า <strong>than</strong> และคำคุณศัพท์ยาว (3 พยางค์ขึ้นไป) ใช้ <strong>More + adjective</strong> คือ <strong>More interesting</strong>`
  },
  {
    id: 17, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `There ______ many students in the classroom.`,
    choices: { ก: `Is`, ข: `Was`, ค: `Be`, ง: `Are` },
    answer: "ง",
    concept: `การใช้ There is / There are ตามคำนามที่ตามมา`,
    steps: `<strong>many students</strong> เป็นคำนามพหูพจน์ จึงใช้ <strong>Are</strong>`
  },
  {
    id: 18, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `She is good ______ speaking English.`,
    choices: { ก: `At`, ข: `On`, ค: `In`, ง: `For` },
    answer: "ก",
    concept: `คำบุพบทที่ใช้คู่กัน (Preposition Collocation)`,
    steps: `สำนวน "เก่งในเรื่อง..." ใช้ <strong>be good at + N / V.ing</strong>`
  },
  {
    id: 19, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `I have never ______ to Japan.`,
    choices: { ก: `Go`, ข: `Been`, ค: `Went`, ง: `Going` },
    answer: "ข",
    concept: `Present Perfect Tense บอกประสบการณ์ (have/has + V.3)`,
    steps: `"เคย/ไม่เคยไปที่ไหน" ใช้ <strong>have/has (never) been to + สถานที่</strong>`
  },
  {
    id: 20, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `English ______ in many countries.`,
    choices: { ก: `Speak`, ข: `Speaking`, ค: `Is spoken`, ง: `Spoke` },
    answer: "ค",
    concept: `Passive Voice (ประธานถูกกระทำ: S + is/am/are + V.3)`,
    steps: `ภาษาอังกฤษ "ถูกพูด" ในหลายประเทศ จึงใช้รูป Passive: <strong>Is spoken</strong>`
  },
  {
    id: 21, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `You ______ smoke in the hospital. It is prohibited.`,
    choices: { ก: `Must`, ข: `Should`, ค: `Can`, ง: `Must not` },
    answer: "ง",
    concept: `Modal Verbs แสดงการห้าม (Prohibition)`,
    steps: `ประโยคหลังบอกว่า "It is prohibited" (เป็นข้อห้าม) จึงใช้ <strong>Must not</strong> (ต้องไม่ / ห้าม)`
  },
  {
    id: 22, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `My brother is ______ engineer.`,
    choices: { ก: `An`, ข: `A`, ค: `The`, ง: `No article` },
    answer: "ก",
    concept: `การใช้ Article (a / an) หน้าอาชีพ`,
    steps: `<strong>engineer</strong> ขึ้นต้นด้วยเสียงสระ (/e/) จึงใช้นำหน้าด้วย <strong>An</strong>`
  },
  {
    id: 23, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `Neither John nor his friends ______ ready.`,
    choices: { ก: `Is`, ข: `Are`, ค: `Was`, ง: `Be` },
    answer: "ข",
    concept: `Subject-Verb Agreement กับโครงสร้าง Neither ... nor ...`,
    steps: `กริยาผันตามประธานตัวที่ใกล้กริยาที่สุด (หลัง nor) คือ <strong>his friends</strong> (พหูพจน์) จึงใช้ <strong>Are</strong>`
  },
  {
    id: 24, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `If I ______ rich, I would travel around the world.`,
    choices: { ก: `Am`, ข: `Was`, ค: `Were`, ง: `Be` },
    answer: "ค",
    concept: `If-Clause Type 2 (เรื่องสมมติที่ตรงข้ามความจริงในปัจจุบัน)`,
    steps: `ในประโยคเงื่อนไข Type 2 ใช้ <strong>Were</strong> กับประธานทุกตัวในภาษาทางการ`
  },
  {
    id: 25, topic: "grammar", topicName: "Part 2: Grammar (ไวยากรณ์)",
    prompt: `She asked me where I ______.`,
    choices: { ก: `Live`, ข: `Living`, ค: `Lives`, ง: `Lived` },
    answer: "ง",
    concept: `Reported Speech (การนำคำพูดมาเล่าต่อในรูปอดีต)`,
    steps: `กริยานำคือ <strong>asked</strong> (รูปอดีต) กริยาในประโยคย่อยต้องถอย Tense เป็นอดีตด้วย คือ <strong>Lived</strong>`
  },

  // PART 3: Conversation (26–35)
  {
    id: 26, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> How are you today?</div><div><strong>B:</strong> ______</div>`,
    choices: {
      ก: `I'm fine, thank you.`,
      ข: `I'm 25 years old.`,
      ค: `I live in Bangkok.`,
      ง: `I like English.`
    },
    answer: "ก",
    concept: `การทักทายและถามสารทุกข์สุกดิบ`,
    steps: `เมื่อถูกถามว่า "How are you today?" (วันนี้สบายดีไหม) คำตอบมาตรฐานคือ <strong>I'm fine, thank you.</strong>`
  },
  {
    id: 27, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> Thank you very much.</div><div><strong>B:</strong> ______</div>`,
    choices: { ก: `Excuse me.`, ข: `You're welcome.`, ค: `I'm sorry.`, ง: `Goodbye.` },
    answer: "ข",
    concept: `การตอบรับคำขอบคุณ`,
    steps: `เมื่อมีคนพูดขอบคุณ (Thank you) ใช้ <strong>You're welcome.</strong> (ด้วยความยินดี)`
  },
  {
    id: 28, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> Could you help me carry this bag?</div><div><strong>B:</strong> ______</div>`,
    choices: { ก: `Never mind.`, ข: `That's too bad.`, ค: `Of course.`, ง: `See you later.` },
    answer: "ค",
    concept: `การตอบรับคำขอความช่วยเหลืออย่างสุภาพ`,
    steps: `A ขอให้ช่วยถือกระเป๋า คำตอบรับที่เหมาะสมคือ <strong>Of course.</strong> (ได้สิ / แน่นอน)`
  },
  {
    id: 29, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> What do you do?</div><div><strong>B:</strong> ______</div>`,
    choices: { ก: `I'm fine.`, ข: `I'm at home.`, ค: `I'm 30 years old.`, ง: `I'm a teacher.` },
    answer: "ง",
    concept: `การถามเกี่ยวกับอาชีพ`,
    steps: `คำถาม <strong>What do you do?</strong> หมายถึง "คุณทำงานอะไร/อาชีพอะไร" จึงตอบ <strong>I'm a teacher.</strong>`
  },
  {
    id: 30, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> Would you like some coffee?</div><div><strong>B:</strong> ______</div>`,
    choices: { ก: `Yes, please.`, ข: `Yes, I am.`, ค: `Yes, I do.`, ง: `Yes, I have.` },
    answer: "ก",
    concept: `การตอบรับเมื่อมีคนเสนอเครื่องดื่มหรืออาหาร`,
    steps: `คำถาม <strong>Would you like...?</strong> ตอบรับอย่างสุภาพว่า <strong>Yes, please.</strong>`
  },
  {
    id: 31, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> I'm sorry I'm late.</div><div><strong>B:</strong> ______</div>`,
    choices: { ก: `Thank you.`, ข: `That's all right.`, ค: `Congratulations!`, ง: `Good luck!` },
    answer: "ข",
    concept: `การตอบรับคำขอโทษ`,
    steps: `เมื่ออีกฝ่ายขอโทษที่มาสาย ควรตอบว่า <strong>That's all right.</strong> (ไม่เป็นไร)`
  },
  {
    id: 32, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> How often do you exercise?</div><div><strong>B:</strong> ______</div>`,
    choices: {
      ก: `At the gym.`,
      ข: `With my friends.`,
      ค: `Three times a week.`,
      ง: `For two hours.`
    },
    answer: "ค",
    concept: `การถามความถี่ด้วย How often`,
    steps: `<strong>How often</strong> ถามถึงความบ่อย คำตอบต้องระบุจำนวนครั้งต่อช่วงเวลา คือ <strong>Three times a week.</strong>`
  },
  {
    id: 33, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> Excuse me. Where is the nearest bank?</div><div><strong>B:</strong> ______</div>`,
    choices: {
      ก: `I have no money.`,
      ข: `It is very expensive.`,
      ค: `I work at a bank.`,
      ง: `Go straight and turn left.`
    },
    answer: "ง",
    concept: `การถามและบอกเส้นทาง (Asking for Directions)`,
    steps: `A ถามทางไปธนาคารที่ใกล้ที่สุด จึงตอบบอกทางว่า <strong>Go straight and turn left.</strong> (ตรงไปแล้วเลี้ยวซ้าย)`
  },
  {
    id: 34, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> What do you think about this movie?</div><div><strong>B:</strong> ______</div>`,
    choices: {
      ก: `I think it's interesting.`,
      ข: `It's at 7 p.m.`,
      ค: `I went yesterday.`,
      ง: `It's near my house.`
    },
    answer: "ก",
    concept: `การถามและแสดงความคิดเห็น`,
    steps: `<strong>What do you think about...?</strong> ถามความเห็น จึงตอบด้วย <strong>I think it's interesting.</strong>`
  },
  {
    id: 35, topic: "conversation", topicName: "Part 3: Conversation (บทสนทนา)",
    prompt: `<div><strong>A:</strong> May I speak to Mr. Smith, please?</div><div><strong>B:</strong> ______</div>`,
    choices: {
      ก: `Yes, I speak English.`,
      ข: `Hold on, please.`,
      ค: `I am speaking.`,
      ง: `Yes, you may go.`
    },
    answer: "ข",
    concept: `การสนทนาทางโทรศัพท์ (Telephone Etiquette)`,
    steps: `เมื่อมีคนขอสายคุณสมิธ สำนวนสุภาพให้ถือสายรอคือ <strong>Hold on, please.</strong>`
  },

  // PART 4: Reading Comprehension (36–45)
  {
    id: 36, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_1}<div><strong>36.</strong> What is Anna?</div>`,
    choices: {
      ก: `A teacher`,
      ข: `A university student`,
      ค: `A doctor`,
      ง: `A businesswoman`
    },
    answer: "ข",
    concept: `การอ่านจับใจความสำคัญจากประโยคแรกของบทความ`,
    steps: `ในบทความระบุชัดเจนในประโยคแรกว่า "<strong>Anna is a university student.</strong>"`
  },
  {
    id: 37, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_1}<div><strong>37.</strong> What time does Anna wake up?</div>`,
    choices: { ก: `5 a.m.`, ข: `7 a.m.`, ค: `6 a.m.`, ง: `8 a.m.` },
    answer: "ค",
    concept: `การอ่านหาข้อมูลเฉพาะ (Scanning)`,
    steps: `บทความระบุว่า "She wakes up at <strong>6 a.m.</strong> every morning."`
  },
  {
    id: 38, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_1}<div><strong>38.</strong> Where does Anna work part-time?</div>`,
    choices: {
      ก: `At a hospital`,
      ข: `At a school`,
      ค: `At a supermarket`,
      ง: `At a coffee shop`
    },
    answer: "ง",
    concept: `การอ่านหาสถานที่จากบทความ`,
    steps: `บทความระบุว่า "In the afternoon, she works part-time at a <strong>coffee shop</strong>."`
  },
  {
    id: 39, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_1}<div><strong>39.</strong> Why does Anna enjoy her job?</div>`,
    choices: {
      ก: `She can meet many people.`,
      ข: `She earns a lot of money.`,
      ค: `She can travel abroad.`,
      ง: `She has no homework.`
    },
    answer: "ก",
    concept: `การหาเหตุผลจากคำเชื่อม because`,
    steps: `บทความระบุว่า "She enjoys her job because <strong>she can meet many people</strong>."`
  },
  {
    id: 40, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_1}<div><strong>40.</strong> What does Anna like doing in her free time?</div>`,
    choices: {
      ก: `Playing football`,
      ข: `Reading books and listening to music`,
      ค: `Cooking food`,
      ง: `Watching television`
    },
    answer: "ข",
    concept: `การอ่านรายละเอียดช่วงท้ายบทความ`,
    steps: `ประโยคสุดท้ายระบุว่า "In her free time, she likes <strong>reading books and listening to music</strong>."`
  },
  {
    id: 41, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_2}<div><strong>41.</strong> What is the main idea of the passage?</div>`,
    choices: {
      ก: `How to cook healthy food`,
      ข: `The importance of working hard`,
      ค: `Ways to maintain a healthy lifestyle`,
      ง: `The dangers of traveling`
    },
    answer: "ค",
    concept: `การหาใจความหลัก (Main Idea) ของบทความ`,
    steps: `บทความพูดถึงการออกกำลังกาย การกินอาหารสมดุล การนอน และการดื่มน้ำ ซึ่งรวมเป็น <strong>Ways to maintain a healthy lifestyle</strong> (วิธีดูแลรักษาสุขภาพให้ดี)`
  },
  {
    id: 42, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_2}<div><strong>42.</strong> According to the passage, exercise helps reduce ______.</div>`,
    choices: { ก: `Money`, ข: `Knowledge`, ค: `Sleep`, ง: `Stress` },
    answer: "ง",
    concept: `การอ่านหารายละเอียด (Detail)`,
    steps: `บทความระบุว่า "Regular exercise helps people stay physically fit and reduces <strong>stress</strong>."`
  },
  {
    id: 43, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_2}<div><strong>43.</strong> What should a balanced diet include?</div>`,
    choices: {
      ก: `Fruits and vegetables`,
      ข: `Only meat`,
      ค: `Fast food`,
      ง: `Soft drinks`
    },
    answer: "ก",
    concept: `การอ่านหารายละเอียดจากบทความ`,
    steps: `บทความระบุว่า "Eating a balanced diet that includes <strong>fruits and vegetables</strong> is also essential."`
  },
  {
    id: 44, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_2}<div><strong>44.</strong> How many hours should adults sleep each night?</div>`,
    choices: { ก: `4–5 hours`, ข: `7–9 hours`, ค: `10–12 hours`, ง: `3–4 hours` },
    answer: "ข",
    concept: `การอ่านหาตัวเลข/ข้อมูลจำเพาะ`,
    steps: `บทความระบุว่า "...adults sleep between <strong>seven and nine hours</strong> each night." (7–9 ชั่วโมง)`
  },
  {
    id: 45, topic: "reading", topicName: "Part 4: Reading Comprehension",
    prompt: `${PASSAGE_2}<div><strong>45.</strong> Getting enough sleep improves ______.</div>`,
    choices: {
      ก: `Height and weight`,
      ข: `Money and income`,
      ค: `Concentration and memory`,
      ง: `Transportation`
    },
    answer: "ค",
    concept: `การอ่านหารายละเอียดจากบทความ`,
    steps: `บทความระบุว่า "...getting enough sleep improves <strong>concentration and memory</strong>."`
  },

  // PART 5: Error Identification & Sentence Completion (46–50)
  {
    id: 46, topic: "error", topicName: "Part 5: Error & Sentence Completion",
    prompt: `Choose the grammatically correct sentence.`,
    choices: {
      ก: `She don't like coffee.`,
      ข: `She doesn't likes coffee.`,
      ค: `She not like coffee.`,
      ง: `She doesn't like coffee.`
    },
    answer: "ง",
    concept: `ประโยคปฏิเสธ Present Simple กับประธานเอกพจน์`,
    steps: `ประธาน <strong>She</strong> ใช้ <strong>doesn't + V.inf (like ไม่เติม s)</strong> ดังนั้น <strong>She doesn't like coffee.</strong> ถูกต้อง`
  },
  {
    id: 47, topic: "error", topicName: "Part 5: Error & Sentence Completion",
    prompt: `Choose the correct sentence.`,
    choices: {
      ก: `I have studied English for five years.`,
      ข: `I have study English for five years.`,
      ค: `I studying English for five years.`,
      ง: `I has studied English for five years.`
    },
    answer: "ก",
    concept: `โครงสร้าง Present Perfect Tense (S + have/has + V.3)`,
    steps: `ประธาน <strong>I</strong> ใช้ <strong>have + V.3 (studied)</strong> จึงตอบข้อ <strong>ก</strong>`
  },
  {
    id: 48, topic: "error", topicName: "Part 5: Error & Sentence Completion",
    prompt: `The meeting was postponed ______ the manager was sick.`,
    choices: { ก: `Although`, ข: `Because`, ค: `Despite`, ง: `Unless` },
    answer: "ข",
    concept: `คำเชื่อมบอกเหตุและผล (Conjunctions)`,
    steps: `การประชุมถูกเลื่อนออกไป <strong>Because</strong> (เพราะว่า) ผู้จัดการป่วย (ตามด้วยประโยค S + V)`
  },
  {
    id: 49, topic: "error", topicName: "Part 5: Error & Sentence Completion",
    prompt: `By the time we arrived, the movie ______.`,
    choices: { ก: `Starts`, ข: `Has started`, ค: `Had started`, ง: `Starting` },
    answer: "ค",
    concept: `Past Perfect Tense คู่กับ Past Simple (เหตุการณ์หนึ่งเกิดก่อนอีกเหตุการณ์ในอดีต)`,
    steps: `โครงสร้าง <strong>By the time + Past Simple, S + had + V.3</strong> จึงใช้ <strong>Had started</strong>`
  },
  {
    id: 50, topic: "error", topicName: "Part 5: Error & Sentence Completion",
    prompt: `If she had studied harder, she ______ the examination.`,
    choices: { ก: `Passes`, ข: `Will pass`, ค: `Would pass`, ง: `Would have passed` },
    answer: "ง",
    concept: `If-Clause Type 3 (สมมติเหตุการณ์ที่ตรงข้ามความจริงในอดีต)`,
    steps: `โครงสร้าง: <strong>If + Past Perfect (had + V.3), S + would have + V.3</strong> จึงตอบ <strong>Would have passed</strong>`
  }
];

module.exports = {
  QUESTIONS_ENGLISH,
};
