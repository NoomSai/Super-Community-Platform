/**
 * Words on the home page in every language. To add a language, copy one block, translate it,
 * and add it to `copy` below: the switch on the page shows it by itself.
 */
const thai = {
  lang: "th",
  label: "ไทย",
  heading: ["แอ่วเชียงใหม่", "ทีละชุมชน"],
  intro: "เว็บนี้จะพาไปรู้จักชุมชนและเวิร์กช็อปในเชียงใหม่ ตอนนี้กำลังเตรียมข้อมูลอยู่",
  statusHeading: "สถานะระบบ",
  services: { frontend: "หน้าเว็บ", backend: "ระบบหลังบ้าน", database: "ฐานข้อมูล" },
  statuses: {
    checking: "กำลังเช็ค",
    up: "ใช้งานได้",
    down: "ใช้งานไม่ได้",
    unknown: "ยังเช็คไม่ได้",
  },
  communities: (count: number) => (count === 0 ? "ยังไม่มีชุมชน" : `มี ${count} ชุมชน`),
  checkAgain: "เช็คอีกครั้ง",
  checkedAt: (time: string) => `เช็คล่าสุด ${time} น.`,
  team: "ทีม NoomSai วิชา 261361 Software Engineering มหาวิทยาลัยเชียงใหม่",
};

export type Copy = typeof thai;

const khamMueang: Copy = {
  lang: "nod",
  label: "คำเมือง",
  heading: ["แอ่วเจียงใหม่", "เตื้อละบ้าน"],
  intro: "เว็บนี้จะปาไปฮู้จักบ้านกับเวิร์กช็อปในเจียงใหม่ บ่าเดี่ยวนี้กำลังเตรียมข้อมูลอยู่",
  statusHeading: "สถานะระบบ",
  services: { frontend: "หน้าเว็บ", backend: "ระบบหลังบ้าน", database: "ฐานข้อมูล" },
  statuses: {
    checking: "กำลังผ่อ",
    up: "ใจ้ได้",
    down: "ใจ้บ่ได้",
    unknown: "ยังผ่อบ่ได้",
  },
  communities: (count) => (count === 0 ? "ยังบ่มีบ้าน" : `มี ${count} บ้าน`),
  checkAgain: "ผ่อแหมกำ",
  checkedAt: (time) => `ผ่อล่าสุด ${time} น.`,
  team: "ทีม NoomSai วิชา 261361 Software Engineering มหาวิทยาลัยเชียงใหม่",
};

const english: Copy = {
  lang: "en",
  label: "EN",
  heading: ["Chiang Mai,", "up close"],
  intro: "This site will introduce communities and workshops in Chiang Mai. We are still preparing the information.",
  statusHeading: "System status",
  services: { frontend: "Website", backend: "Server", database: "Data" },
  statuses: {
    checking: "Checking",
    up: "Working",
    down: "Not working",
    unknown: "Cannot check",
  },
  communities: (count) => (count === 1 ? "1 community" : `${count || "no"} communities`),
  checkAgain: "Check again",
  checkedAt: (time) => `Last checked ${time}`,
  team: "Team NoomSai, 261361 Software Engineering, Chiang Mai University",
};

export const copy = { thai, khamMueang, english };

export type Language = keyof typeof copy;
