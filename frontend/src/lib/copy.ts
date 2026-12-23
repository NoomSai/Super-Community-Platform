/**
 * Words on the home page in every language. To add a language, copy one block, translate it,
 * and add it to `copy` below: the switch on the page shows it by itself.
 */
const thai = {
  lang: "th",
  label: "ไทย",
  heading: ["แอ่วเชียงใหม่", "ทีละชุมชน"],
  intro: "แต่ละชุมชนมีร้าน มีเวิร์กช็อป และมีเรื่องเล่าของตัวเอง เลือกที่ที่อยากไป แล้วส่งคำขอจองถึงร้านได้เลย",
  browse: "ดูชุมชนทั้งหมด",
  releaseLanterns: "ปล่อยโคมยี่เป็ง",
  backToEvening: "กลับไปตอนเย็น",
  listHeading: "อยากไปชุมชนไหนก่อน",
  count: (communities: number) => `ตอนนี้มี ${communities} ชุมชน`,
  search: "ค้นชื่อชุมชน อำเภอ หรือสิ่งที่อยากทำ",
  noMatch: "ไม่เจอชุมชนที่ตรงกับคำนี้ ลองค้นด้วยชื่ออำเภอ หรือสิ่งที่อยากทำ",
  surprise: "ให้รถแดงเลือกให้",
  district: "อ.",
  loading: "กำลังโหลดชุมชน…",
  loadFailed: "โหลดรายชื่อชุมชนไม่สำเร็จ ลองรีเฟรชหน้านี้อีกครั้ง",
  empty: "ยังไม่มีชุมชนในระบบ",
  stepsHeading: "จองยังไง",
  numerals: ["๑", "๒", "๓"],
  steps: [
    { title: "เลือกเวิร์กช็อป", text: "ดูว่าแต่ละร้านสอนอะไร ใช้เวลาเท่าไร และราคาเท่าไร" },
    { title: "ส่งคำขอจอง", text: "บอกวันที่ จำนวนคน และอีเมล ไม่ต้องสมัครสมาชิก" },
    { title: "รอร้านตอบ แล้วไปเจอกัน", text: "ร้านยืนยันกลับทางอีเมล จ่ายเงินกับร้านโดยตรง" },
  ],
  trialNotice: "หน้านี้เป็นหน้าทดลองระบบ ชุมชนทั้งหมดเป็นเรื่องสมมุติ และยังจองจริงไม่ได้",
  team: "ทีม NoomSai วิชา 261361 Software Engineering มหาวิทยาลัยเชียงใหม่",
};

export type Copy = typeof thai;

const khamMueang: Copy = {
  lang: "nod",
  label: "คำเมือง",
  heading: ["แอ่วเจียงใหม่", "เตื้อละบ้าน"],
  intro: "แต่ละบ้านมีร้าน มีเวิร์กช็อป แล้วก็มีเรื่องเล่าของตั๋วเก่า เลือกบ้านตี้ใคร่ไป แล้วส่งกำขอจองหื้อร้านได้เลย",
  browse: "ผ่อบ้านตึงหมด",
  releaseLanterns: "ปล่อยโคมยี่เป็ง",
  backToEvening: "ปิ๊กไปตอนแลง",
  listHeading: "ใคร่ไปแอ่วบ้านใดก่อน",
  count: (communities) => `บ่าเดี่ยวนี้มี ${communities} บ้าน`,
  search: "หาจื้อบ้าน อำเภอ หรือสิ่งตี้ใคร่ยะ",
  noMatch: "หาบ่ปะบ้านตี้ตรงกับกำนี้ ลองหาโตยจื้ออำเภอ หรือสิ่งตี้ใคร่ยะ",
  surprise: "หื้อรถแดงเลือกหื้อ",
  district: "อ.",
  loading: "ถ้ากำเดียวเน้อ…",
  loadFailed: "โหลดรายชื่อบ้านบ่ได้ ลองรีเฟรชหน้านี้แหมกำเน้อ",
  empty: "ยังบ่มีบ้านในระบบ",
  stepsHeading: "จองจะใด",
  numerals: ["๑", "๒", "๓"],
  steps: [
    { title: "เลือกเวิร์กช็อป", text: "ผ่อว่าแต่ละร้านสอนอะหยัง เมินเต้าใด แล้วราคาเต้าใด" },
    { title: "ส่งกำขอจอง", text: "บอกวันตี้ จำนวนคน แล้วก็อีเมล บ่ต้องสมัครสมาชิก" },
    { title: "ถ้าร้านตอบ แล้วไปปะกั๋น", text: "ร้านยืนยันปิ๊กมาตางอีเมล จ่ายเงินกับร้านโดยตรง" },
  ],
  trialNotice: "หน้านี้เป็นหน้าทดลองระบบ บ้านตึงหมดเป็นเรื่องสมมุติ แล้วก็ยังจองแต๊บ่ได้",
  team: "ทีม NoomSai วิชา 261361 Software Engineering มหาวิทยาลัยเชียงใหม่",
};

const english: Copy = {
  lang: "en",
  label: "EN",
  heading: ["Chiang Mai,", "up close"],
  intro: "Every community has its own shops, workshops and stories. Pick one, then send the shop a booking request.",
  browse: "Browse",
  releaseLanterns: "Release lanterns",
  backToEvening: "Back to evening",
  listHeading: "Where do you want to go first?",
  count: (communities) =>
    communities === 1 ? "1 community so far" : `${communities} communities so far`,
  search: "Search in Thai: name, district, craft",
  noMatch: "No community matches this. Community names are in Thai, so try a Thai word.",
  surprise: "Let the red truck choose",
  district: "District: ",
  loading: "Loading communities…",
  loadFailed: "The communities could not be loaded. Please refresh this page.",
  empty: "There are no communities yet",
  stepsHeading: "How to book",
  numerals: ["1", "2", "3"],
  steps: [
    { title: "Choose a workshop", text: "See what each shop teaches, how long it takes and what it costs." },
    { title: "Send a request", text: "Give a date, the number of people and your email. No account needed." },
    { title: "Wait for the reply, then go", text: "The shop confirms by email. You pay the shop directly." },
  ],
  trialNotice: "This is a trial page. All the communities are made up, and you cannot book yet.",
  team: "Team NoomSai, 261361 Software Engineering, Chiang Mai University",
};

export const copy = { thai, khamMueang, english };

export type Language = keyof typeof copy;

/** What the driver of the red truck says, one line for each press. */
export const driverLines = [
  "ไปไหนเจ้า",
  "ขึ้นมาเลยเจ้า",
  "นั่งดีๆ เน้อ",
  "แอ่วหื้อม่วนเน้อเจ้า",
  "ปิ๊กบ้านกั๋นเต๊อะ",
];
