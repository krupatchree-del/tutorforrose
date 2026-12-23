import type { ModuleInfo, StudyWeekPlan, SubjectId, SubjectInfo } from '../types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'math',
    nameTh: 'คณิตศาสตร์',
    shortTh: 'คณิต',
    nameEn: 'Mathematics',
    color: '#2563EB',
    softBg: '#EFF6FF',
    giftedWeight: 0.35,
    satitWeight: 0.25,
    moduleCount: 8,
    tagline: 'เจาะลึก Gifted วิทย์–คณิต, สสวท. และโจทย์ประยุกต์หลายขั้นตอน'
  },
  {
    id: 'science',
    nameTh: 'วิทยาศาสตร์',
    shortTh: 'วิทย์',
    nameEn: 'Science',
    color: '#0D9488',
    softBg: '#F0FDFA',
    giftedWeight: 0.35,
    satitWeight: 0.25,
    moduleCount: 8,
    tagline: 'ออกแบบการทดลอง วิเคราะห์ตัวแปร แรง พลังงาน สาร และสิ่งมีชีวิต'
  },
  {
    id: 'english',
    nameTh: 'ภาษาอังกฤษ',
    shortTh: 'อังกฤษ',
    nameEn: 'English',
    color: '#D97706',
    softBg: '#FFFBEB',
    giftedWeight: 0.20,
    satitWeight: 0.20,
    moduleCount: 6,
    tagline: 'ต่อยอดจุดแข็งจำคำศัพท์ สู่ Reading, Grammar-in-Context และ Conversation'
  },
  {
    id: 'thai',
    nameTh: 'ภาษาไทย',
    shortTh: 'ไทย',
    nameEn: 'Thai Language',
    color: '#E11D48',
    softBg: '#FFF1F2',
    giftedWeight: 0.05,
    satitWeight: 0.15,
    moduleCount: 4,
    tagline: 'เก็บคะแนนชัวร์แนว รร.สาธิตฯ ทั้งหลักภาษา อ่านจับใจความ และร้อยกรอง'
  },
  {
    id: 'social',
    nameTh: 'สังคมศึกษาฯ',
    shortTh: 'สังคม',
    nameEn: 'Social Studies',
    color: '#4F46E5',
    softBg: '#EEF2FF',
    giftedWeight: 0.05,
    satitWeight: 0.15,
    moduleCount: 4,
    tagline: 'สรุปเป็นเรื่องเล่าและไทม์ไลน์จำง่าย ศาสนา กฎหมาย เศรษฐศาสตร์ ภูมิศาสตร์'
  }
];

export const SUBJECT_MAP: Record<SubjectId, SubjectInfo> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, SubjectInfo>
);

export const MODULES: ModuleInfo[] = [
  // Mathematics (8)
  {
    id: 'M1',
    subjectId: 'math',
    order: 1,
    titleTh: 'จำนวนนับ ตัวประกอบ ห.ร.ม. และ ค.ร.น.',
    shortTitleTh: 'ห.ร.ม. & ค.ร.น.',
    summaryTh: 'การแยกตัวประกอบ จำนวนเฉพาะ โจทย์ปัญหา ห.ร.ม./ค.ร.น. แบบมีเศษเหลือ และสมบัติการหารลงตัว',
    subSkills: ['การแยกตัวประกอบและจำนวนเฉพาะ', 'โจทย์ปัญหา ห.ร.ม./ค.ร.น. เศษเหลือ', 'สมบัติการหารลงตัวและตัวเลขหลักหน่วย'],
    examFocus: 'Gifted / สสวท. ออกแทบทุกปี',
    scheduledWeek: 1,
    estimatedHours: 10
  },
  {
    id: 'M2',
    subjectId: 'math',
    order: 2,
    titleTh: 'เศษส่วน ทศนิยม อัตราส่วน และร้อยละ',
    shortTitleTh: 'เศษส่วน & ร้อยละ',
    summaryTh: 'เศษส่วนซ้อน การเทียบอัตราส่วนต่อเนื่อง โจทย์กำไร–ขาดทุน ลดราคาซ้อน และโจทย์ของผสม',
    subSkills: ['เศษส่วนซ้อนและทศนิยมซ้ำ', 'กำไร–ขาดทุน–ลดราคาซ้อน', 'อัตราส่วนต่อเนื่องและของผสม'],
    examFocus: 'ออกสอบสูงสุดในกลุ่มโจทย์ปัญหา',
    scheduledWeek: 3,
    estimatedHours: 11
  },
  {
    id: 'M3',
    subjectId: 'math',
    order: 3,
    titleTh: 'สมการ อสมการ และแบบรูปความสัมพันธ์',
    shortTitleTh: 'สมการ & แบบรูป',
    summaryTh: 'การแปลงโจทย์ปัญหาเป็นสมการ (อายุ เงิน งาน) และการหาพจน์ทั่วไปของแบบรูปตัวเลข–รูปภาพ',
    subSkills: ['การตั้งสมการโจทย์อายุและเงิน', 'โจทย์การทำงานร่วมกัน', 'ลำดับ อนุกรม และแบบรูปเรขาคณิต'],
    examFocus: 'หัวใจของข้อสอบสาธิตฯ และ Gifted',
    scheduledWeek: 5,
    estimatedHours: 10
  },
  {
    id: 'M4',
    subjectId: 'math',
    order: 4,
    titleTh: 'เรขาคณิต 2 มิติ เส้นขนาน มุม และพื้นที่แรเงา',
    shortTitleTh: 'เรขาคณิต 2 มิติ',
    summaryTh: 'มุมภายใน–ภายนอกเส้นขนาน สมบัติรูปหลายเหลี่ยม พื้นที่วงกลม และเทคนิคตัดแปะหาพื้นที่แรเงา',
    subSkills: ['มุมเส้นขนานและรูปหลายเหลี่ยม', 'พื้นที่วงกลมและเซกเตอร์', 'เทคนิคตัดแปะและสัดส่วนพื้นที่แรเงา'],
    examFocus: 'ออกสอบ Gifted ประจำทุกสนาม',
    scheduledWeek: 7,
    estimatedHours: 11
  },
  {
    id: 'M5',
    subjectId: 'math',
    order: 5,
    titleTh: 'รูปเรขาคณิต 3 มิติ ปริมาตร พื้นที่ผิว และรูปคลี่',
    shortTitleTh: 'ปริมาตร & รูปคลี่',
    summaryTh: 'การมองภาพ 3 มิติ รูปคลี่ลูกบาศก์ ปริมาตรทรงตัน–ทรงกลวง และการแทนที่น้ำ',
    subSkills: ['รูปคลี่ลูกบาศก์และมุมมอง 3 มิติ', 'ปริมาตรและพื้นที่ผิวทรงกระบอก/ปริซึม', 'โจทย์การแทนที่น้ำและระดับน้ำ'],
    examFocus: 'ฝึกมิติสัมพันธ์สำหรับ รร.สาธิตฯ',
    scheduledWeek: 10,
    estimatedHours: 9
  },
  {
    id: 'M6',
    subjectId: 'math',
    order: 6,
    titleTh: 'สถิติ แผนภูมิ และความน่าจะเป็นเบื้องต้น',
    shortTitleTh: 'สถิติ & ความน่าจะเป็น',
    summaryTh: 'ค่าเฉลี่ยเลขคณิต ค่าเฉลี่ยถ่วงน้ำหนัก การอ่านแผนภูมิวงกลม และกฎการนับเบื้องต้น',
    subSkills: ['ค่าเฉลี่ยและค่าเฉลี่ยถ่วงน้ำหนัก', 'การวิเคราะห์แผนภูมิวงกลมและกราฟ', 'กฎการนับและความน่าจะเป็นเบื้องต้น'],
    examFocus: 'เก็บคะแนนเร็วและแม่นยำ',
    scheduledWeek: 13,
    estimatedHours: 9
  },
  {
    id: 'M7',
    subjectId: 'math',
    order: 7,
    titleTh: 'การวัด เวลา ระยะทาง อัตราเร็ว และกระแสน้ำ',
    shortTitleTh: 'อัตราเร็ว & เวลา',
    summaryTh: 'การเปลี่ยนหน่วย โจทย์วิ่งสวนทาง–วิ่งตามทัน รถไฟผ่านสะพาน กระแสน้ำ และมุมเข็มนาฬิกา',
    subSkills: ['อัตราเร็วเฉลี่ยและวิ่งสวน/ตามทัน', 'รถไฟผ่านสะพานและกระแสน้ำ', 'มุมเข็มนาฬิกาและการเปลี่ยนหน่วย'],
    examFocus: 'โจทย์แยกคนสอบติดห้อง Gifted',
    scheduledWeek: 15,
    estimatedHours: 10
  },
  {
    id: 'M8',
    subjectId: 'math',
    order: 8,
    titleTh: 'ตรรกศาสตร์ คณิตศาสตร์เชิงวิเคราะห์ (Gifted/สสวท.)',
    shortTitleTh: 'ตรรกศาสตร์ Gifted',
    summaryTh: 'แผนภาพเวนน์ หลักรังนกพิราบเบื้องต้น การให้เหตุผลเชิงตรรกะ และโจทย์ปัญหาสร้างสรรค์',
    subSkills: ['แผนภาพเวนน์และเซตเบื้องต้น', 'หลักรังนกพิราบและการนับกรณี', 'การให้เหตุผลเชิงตรรกะและเงื่อนไข'],
    examFocus: 'ไม้ตายพิชิตข้อสอบห้องพิเศษ',
    scheduledWeek: 18,
    estimatedHours: 10
  },

  // Science (8)
  {
    id: 'S1',
    subjectId: 'science',
    order: 1,
    titleTh: 'กระบวนการทางวิทยาศาสตร์ และการออกแบบการทดลอง',
    shortTitleTh: 'การทดลอง & ตัวแปร',
    summaryTh: 'ตัวแปรต้น–ตาม–ควบคุม การตั้งสมมติฐาน ทักษะกระบวนการวิทย์ และการอ่านกราฟสรุปผล',
    subSkills: ['การระบุตัวแปรต้น–ตาม–ควบคุม', 'การตั้งสมมติฐานและออกแบบการทดลอง', 'การอ่านกราฟ/ตารางและสรุปผล'],
    examFocus: 'ออกสอบ Gifted วิทย์–คณิต สูงสุด!',
    scheduledWeek: 1,
    estimatedHours: 10
  },
  {
    id: 'S2',
    subjectId: 'science',
    order: 2,
    titleTh: 'สิ่งมีชีวิต พืช การสังเคราะห์ด้วยแสง และการสืบพันธุ์',
    shortTitleTh: 'พืช & สังเคราะห์แสง',
    summaryTh: 'โครงสร้างราก–ลำต้น–ใบ ท่อลำเลียงน้ำ/อาหาร โครงสร้างดอก การถ่ายละอองเรณู และปัจจัยสังเคราะห์แสง',
    subSkills: ['โครงสร้างพืชและการลำเลียงน้ำ–อาหาร', 'การสังเคราะห์ด้วยแสงและทดสอบแป้ง', 'โครงสร้างดอกและการสืบพันธุ์ของพืช'],
    examFocus: 'ออกทั้งทดลองและจำแนกโครงสร้าง',
    scheduledWeek: 4,
    estimatedHours: 10
  },
  {
    id: 'S3',
    subjectId: 'science',
    order: 3,
    titleTh: 'ร่างกายมนุษย์ สารอาหาร ระบบย่อยอาหาร และพันธุกรรม',
    shortTitleTh: 'ร่างกาย & สารอาหาร',
    summaryTh: 'การทดสอบสารอาหาร 6 หมู่ เอนไซม์และอวัยวะย่อยอาหาร ระบบหายใจ–ไหลเวียนเลือด และพันธุกรรมเบื้องต้น',
    subSkills: ['สารอาหารและการทดสอบด้วยสารเคมี', 'ระบบย่อยอาหารและเอนไซม์', 'ระบบหายใจ–เลือด และลักษณะทางพันธุกรรม'],
    examFocus: 'เชื่อมโยงผลการทดลองกับชีวิตจริง',
    scheduledWeek: 6,
    estimatedHours: 10
  },
  {
    id: 'S4',
    subjectId: 'science',
    order: 4,
    titleTh: 'ระบบนิเวศ ห่วงโซ่อาหาร และสิ่งแวดล้อม',
    shortTitleTh: 'ระบบนิเวศ',
    summaryTh: 'ผู้ผลิต–ผู้บริโภค–ผู้ย่อยสลาย สายใยอาหาร การถ่ายทอดพลังงาน ความสัมพันธ์ (+/+, +/-, +/0) และมลพิษ',
    subSkills: ['ห่วงโซ่อาหารและสายใยอาหาร', 'ความสัมพันธ์ของสิ่งมีชีวิต (+/+, +/-, +/0)', 'สมดุลระบบนิเวศและมลพิษสิ่งแวดล้อม'],
    examFocus: 'โจทย์วิเคราะห์ผลกระทบเมื่อสายพันธุ์หายไป',
    scheduledWeek: 8,
    estimatedHours: 9
  },
  {
    id: 'S5',
    subjectId: 'science',
    order: 5,
    titleTh: 'สารรอบตัว การเปลี่ยนสถานะ สารละลาย และการแยกสาร',
    shortTitleTh: 'สาร & การแยกสาร',
    summaryTh: 'สมบัติของแข็ง–เหลว–แก๊ส การเปลี่ยนแปลงทางกายภาพ/เคมี กรด–เบส และวิธีแยกสารผสม',
    subSkills: ['การเปลี่ยนสถานะและการเปลี่ยนแปลงทางเคมี', 'สารละลาย กรด–เบส และอินดิเคเตอร์', 'การแยกสารผสม (กรอง กลั่น โครมาโทกราฟี)'],
    examFocus: 'ออกสอบบ่อยในแล็บเคมี ป.6–ม.1',
    scheduledWeek: 11,
    estimatedHours: 10
  },
  {
    id: 'S6',
    subjectId: 'science',
    order: 6,
    titleTh: 'แรง การเคลื่อนที่ ความดัน ของไหล และเครื่องกลอย่างง่าย',
    shortTitleTh: 'แรง & เครื่องกล',
    summaryTh: 'แรงลัพธ์ แรงเสียดทาน ความหนาแน่น–แรงลอยตัว ความดันอากาศ–ของเหลว คาน รอก และพื้นเอียง',
    subSkills: ['แรงลัพธ์ แรงเสียดทาน และสมดุล', 'ความหนาแน่น แรงลอยตัว และความดัน', 'เครื่องกลอย่างง่าย (คาน รอก พื้นเอียง)'],
    examFocus: 'ฟิสิกส์คำนวณเบื้องต้นสำหรับห้อง Gifted',
    scheduledWeek: 14,
    estimatedHours: 11
  },
  {
    id: 'S7',
    subjectId: 'science',
    order: 7,
    titleTh: 'พลังงาน แสง เสียง ความร้อน และไฟฟ้าเบื้องต้น',
    shortTitleTh: 'ไฟฟ้า แสง เสียง',
    summaryTh: 'วงจรไฟฟ้าอนุกรม–ขนาน ความสว่างหลอดไฟ การสะท้อน–หักเหแสง สมบัติเสียง และการถ่ายโอนความร้อน',
    subSkills: ['วงจรไฟฟ้าอนุกรม–ขนานและตัวนำ', 'การสะท้อนและหักเหของแสง', 'สมบัติเสียงและการถ่ายโอนความร้อน'],
    examFocus: 'โจทย์ต่อหลอดไฟและเลนส์ออกทุกปี',
    scheduledWeek: 16,
    estimatedHours: 11
  },
  {
    id: 'S8',
    subjectId: 'science',
    order: 8,
    titleTh: 'โลก หิน ดิน บรรยากาศ ลมฟ้าอากาศ และดาราศาสตร์',
    shortTitleTh: 'โลก & ดาราศาสตร์',
    summaryTh: 'วัฏจักรหิน ชั้นดิน ลมบก–ลมทะเล–มรสุม ข้างขึ้นข้างแรม อุปราคา ฤดูกาล และระบบสุริยะ',
    subSkills: ['วัฏจักรหิน ทรัพยากรดิน และลมฟ้าอากาศ', 'ข้างขึ้นข้างแรมและปรากฏการณ์อุปราคา', 'ระบบสุริยะ ฤดูกาล และเทคโนโลยีอวกาศ'],
    examFocus: 'วิเคราะห์แผนภาพดวงจันทร์และลมมรสุม',
    scheduledWeek: 19,
    estimatedHours: 9
  },

  // English (6)
  {
    id: 'E1',
    subjectId: 'english',
    order: 1,
    titleTh: 'Vocabulary Power & Context Clues',
    shortTitleTh: 'Vocab & Context',
    summaryTh: 'ต่อยอดจุดแข็งด้านคำศัพท์ของน้อง สู่ Synonyms/Antonyms, Prefixes/Suffixes และการเดาศัพท์จากบริบท',
    subSkills: ['Synonyms & Antonyms สอบเข้า ม.1', 'Word Formation (Prefix/Suffix)', 'Context Clues เดาความหมายจากประโยค'],
    examFocus: 'ต่อยอดจุดแข็งน้องโรส ทำคะแนนพุ่งไว!',
    scheduledWeek: 2,
    estimatedHours: 9
  },
  {
    id: 'E2',
    subjectId: 'english',
    order: 2,
    titleTh: 'Nouns, Articles, Pronouns & Quantifiers',
    shortTitleTh: 'Nouns & Quantifiers',
    summaryTh: 'นามนับได้/นับไม่ได้ การใช้ a/an/the สรรพนาม และคำบอกปริมาณ (some/any/much/many/few/little)',
    subSkills: ['Countable vs Uncountable Nouns', 'Articles (a / an / the / zero)', 'Pronouns & Quantifiers'],
    examFocus: 'จุดพลาดยอดฮิตในข้อสอบ Grammar',
    scheduledWeek: 6,
    estimatedHours: 9
  },
  {
    id: 'E3',
    subjectId: 'english',
    order: 3,
    titleTh: 'Tenses & Subject–Verb Agreement',
    shortTitleTh: 'Tenses & S-V',
    summaryTh: 'Tenses หลักที่ออกสอบเข้า ม.1, สังเกต Time Markers, Subject–Verb Agreement, If-Clause และ Passive เบื้องต้น',
    subSkills: ['Present / Past / Future Tenses', 'Subject–Verb Agreement', 'If-Clause & Passive Voice เบื้องต้น'],
    examFocus: 'หัวใจข้อสอบไวยากรณ์ทุกโรงเรียน',
    scheduledWeek: 9,
    estimatedHours: 10
  },
  {
    id: 'E4',
    subjectId: 'english',
    order: 4,
    titleTh: 'Prepositions, Conjunctions & Comparisons',
    shortTitleTh: 'Prep & Comparison',
    summaryTh: 'บุพบทเวลา–สถานที่ (in/on/at) คำสันธานเชื่อมเหตุผล–ขัดแย้ง และ Adjective/Adverb ขั้นกว่า–ขั้นสุด',
    subSkills: ['Prepositions of Time & Place', 'Conjunctions (because/although/so/but)', 'Adjectives, Adverbs & Comparisons'],
    examFocus: 'ออกบ่อยใน Cloze Test และ Sentence Completion',
    scheduledWeek: 12,
    estimatedHours: 9
  },
  {
    id: 'E5',
    subjectId: 'english',
    order: 5,
    titleTh: 'Everyday Conversation, Situations & Idioms',
    shortTitleTh: 'Conversation & Signs',
    summaryTh: 'บทสนทนาสถานการณ์จริง สำนวนสุภาพ การขอโทษ–ขอความช่วยเหลือ และการตีความป้ายประกาศ (Signs)',
    subSkills: ['Situational Dialogues & Politeness', 'Common M.1 Idioms & Phrasal Verbs', 'Signs, Notices & Charts'],
    examFocus: 'เก็บคะแนนง่ายมากในสนาม รร.สาธิตฯ',
    scheduledWeek: 15,
    estimatedHours: 8
  },
  {
    id: 'E6',
    subjectId: 'english',
    order: 6,
    titleTh: 'Reading Comprehension, Cloze Test & Error Check',
    shortTitleTh: 'Reading & Cloze',
    summaryTh: 'เทคนิค Skimming & Scanning หา Main Idea, Detail, Inference เติมคำใน Cloze Test และจับผิด Error ID',
    subSkills: ['Main Idea & Supporting Details', 'Inference & Reference', 'Cloze Test & Error Identification'],
    examFocus: 'ใช้คลังศัพท์น้องพิชิตข้อสอบ Reading ยาว',
    scheduledWeek: 18,
    estimatedHours: 10
  },

  // Thai (4)
  {
    id: 'T1',
    subjectId: 'thai',
    order: 1,
    titleTh: 'หลักภาษาไทย เสียง พยางค์ ไตรยางศ์ และอักษรนำ',
    shortTitleTh: 'ไตรยางศ์ & อักษรนำ',
    summaryTh: 'อักษร 3 หมู่ การผันวรรณยุกต์ คำเป็น–คำตาย คำควบกล้ำแท้/ไม่แท้ อักษรนำ และคำพ้องรูป–พ้องเสียง',
    subSkills: ['ไตรยางศ์และการผันวรรณยุกต์', 'คำเป็น–คำตาย และคำควบกล้ำ', 'อักษรนำและคำพ้องรูป–พ้องเสียง'],
    examFocus: 'ออกสอบตรงจุดทุกสนามสาธิตฯ',
    scheduledWeek: 2,
    estimatedHours: 8
  },
  {
    id: 'T2',
    subjectId: 'thai',
    order: 2,
    titleTh: 'ชนิดของคำ การสร้างคำ และคำยืมภาษาต่างประเทศ',
    shortTitleTh: 'ชนิดคำ & คำยืม',
    summaryTh: 'คำ 7 ชนิด การแยกคำประสม/คำซ้ำ/คำซ้อน และหลักสังเกตคำยืมบาลี สันสกฤต เขมร จีน อังกฤษ',
    subSkills: ['ชนิดของคำทั้ง 7 ชนิด', 'คำประสม คำซ้ำ และคำซ้อน', 'คำยืมภาษาต่างประเทศ (บาลี–สันสกฤต–เขมร–จีน)'],
    examFocus: 'ตัวลวงเยอะในข้อสอบ รร.แข่งขันสูง',
    scheduledWeek: 10,
    estimatedHours: 9
  },
  {
    id: 'T3',
    subjectId: 'thai',
    order: 3,
    titleTh: 'ประโยค ราชาศัพท์ สำนวน สุภาษิต และระดับภาษา',
    shortTitleTh: 'ราชาศัพท์ & สำนวน',
    summaryTh: 'ประโยคความเดียว/รวม/ซ้อน คำราชาศัพท์ที่ใช้บ่อย สำนวน–สุภาษิต–คำพังเพย และการเลือกใช้ระดับภาษา',
    subSkills: ['โครงสร้างประโยค (เดียว/รวม/ซ้อน)', 'คำราชาศัพท์และคำสุภาพ', 'สำนวน สุภาษิต และระดับภาษา'],
    examFocus: 'เก็บคะแนนชัวร์ถ้าจำบริบทถูก',
    scheduledWeek: 14,
    estimatedHours: 8
  },
  {
    id: 'T4',
    subjectId: 'thai',
    order: 4,
    titleTh: 'การอ่านจับใจความ อนุมาน และวรรณคดี–บทร้อยกรอง',
    shortTitleTh: 'จับใจความ & ร้อยกรอง',
    summaryTh: 'แยกใจความสำคัญ–พลความ น้ำเสียง–เจตนาผู้เขียน กลอนสุภาพ กาพย์ยานี 11 และโวหารภาพพจน์',
    subSkills: ['ใจความสำคัญและการอนุมานเจตนา', 'ฉันทลักษณ์กลอนสุภาพและกาพย์ยานี 11', 'โวหารภาพพจน์และรสวรรณคดีเบื้องต้น'],
    examFocus: 'วัดการคิดวิเคราะห์แนว รร.สาธิตฯ',
    scheduledWeek: 17,
    estimatedHours: 9
  },

  // Social (4)
  {
    id: 'C1',
    subjectId: 'social',
    order: 1,
    titleTh: 'ศาสนา ศีลธรรม จริยธรรม และวัฒนธรรมไทย',
    shortTitleTh: 'ศาสนา & วัฒนธรรม',
    summaryTh: 'พุทธประวัติ หลักธรรมออกสอบบ่อย (อริยสัจ 4, พรหมวิหาร 4, อิทธิบาท 4, สังคหวัตถุ 4) วันสำคัญ และศาสนาสากล',
    subSkills: ['หลักธรรมสำคัญและการประยุกต์ใช้', 'วันสำคัญทางศาสนาและพุทธประวัติ', 'ศาสนาสากลและมารยาท–วัฒนธรรมไทย'],
    examFocus: 'จับคู่เหตุการณ์กับหลักธรรมให้แม่น',
    scheduledWeek: 4,
    estimatedHours: 8
  },
  {
    id: 'C2',
    subjectId: 'social',
    order: 2,
    titleTh: 'หน้าที่พลเมือง กฎหมายเบื้องต้น และการปกครองไทย',
    shortTitleTh: 'กฎหมาย & การปกครอง',
    summaryTh: 'อำนาจอธิปไตย 3 ฝ่าย รัฐธรรมนูญ กฎหมายใกล้ตัว–สิทธิเด็ก และการปกครองส่วนกลาง ภูมิภาค ท้องถิ่น',
    subSkills: ['อำนาจอธิปไตย 3 ฝ่ายและประชาธิปไตย', 'การปกครองส่วนกลาง–ภูมิภาค–ท้องถิ่น', 'กฎหมายใกล้ตัวและสิทธิเด็ก'],
    examFocus: 'ออกสอบประยุกต์สถานการณ์ในชีวิตประจำวัน',
    scheduledWeek: 9,
    estimatedHours: 8
  },
  {
    id: 'C3',
    subjectId: 'social',
    order: 3,
    titleTh: 'เศรษฐศาสตร์เบื้องต้น และเศรษฐกิจพอเพียง',
    shortTitleTh: 'เศรษฐศาสตร์',
    summaryTh: 'อุปสงค์–อุปทาน ปัจจัยการผลิต สหกรณ์ 4 ประเภท ธนาคาร ภาษี หลักปรัชญาเศรษฐกิจพอเพียง และผู้บริโภคฉลาดซื้อ',
    subSkills: ['อุปสงค์–อุปทานและปัจจัยการผลิต', 'สหกรณ์ ธนาคาร และภาษีเบื้องต้น', 'ปรัชญาเศรษฐกิจพอเพียงและการออม'],
    examFocus: 'เชื่อมโยงกับกราฟราคาและข่าวเศรษฐกิจ',
    scheduledWeek: 17,
    estimatedHours: 8
  },
  {
    id: 'C4',
    subjectId: 'social',
    order: 4,
    titleTh: 'ประวัติศาสตร์ ภูมิศาสตร์ไทย–อาเซียน และข่าวสารปัจจุบัน',
    shortTitleTh: 'ประวัติศาสตร์ & ภูมิศาสตร์',
    summaryTh: 'สมัยสุโขทัย–อยุธยา–ธนบุรี–รัตนโกสินทร์ แผนที่–6 ภูมิภาคไทย อาเซียน และภัยพิบัติทางธรรมชาติ',
    subSkills: ['ประวัติศาสตร์ชาติไทย 4 สมัย', 'ภูมิศาสตร์ 6 ภาคไทยและแผนที่', 'อาเซียน ภัยพิบัติ และเหตุการณ์ปัจจุบัน'],
    examFocus: 'แนวข้อสอบความรู้รอบตัว รร.สาธิตฯ',
    scheduledWeek: 20,
    estimatedHours: 9
  }
];

export const MODULE_MAP: Record<string, ModuleInfo> = MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<string, ModuleInfo>
);

export const STUDY_WEEKS: StudyWeekPlan[] = [
  { week: 1, month: 1, themeTh: 'เปิดเครื่อง Gifted วิทย์–คณิต', focusModules: ['M1', 'S1'], goalTh: 'จบการ์ด + เกม 5 ด่าน + ผ่านง่าย/กลาง ≥ 80% ใน M1 & S1' },
  { week: 2, month: 1, themeTh: 'พลังคำศัพท์อังกฤษ & หลักภาษาไทย', focusModules: ['E1', 'T1'], goalTh: 'ต่อยอดจุดแข็งศัพท์อังกฤษและเก็บพื้นฐานไตรยางศ์ไทย' },
  { week: 3, month: 1, themeTh: 'เจาะลึกเศษส่วน & ร้อยละ', focusModules: ['M2', 'M1'], goalTh: 'ลุย M2 ครบ 5 ด่าน + เก็บระดับยากของ M1' },
  { week: 4, month: 1, themeTh: 'พืชสังเคราะห์แสง & ศาสนา', focusModules: ['S2', 'C1'], goalTh: 'สรุปเฟสเดือนที่ 1: สะสมครบ 6 บทแรก (Streak ≥ 20 วัน)' },

  { week: 5, month: 2, themeTh: 'สมการและแบบรูปความสัมพันธ์', focusModules: ['M3', 'S2'], goalTh: 'แปลงโจทย์เป็นสมการได้ไว + เก็บระดับยาก S2' },
  { week: 6, month: 2, themeTh: 'ร่างกายมนุษย์ & ไวยากรณ์นาม', focusModules: ['S3', 'E2'], goalTh: 'จำเอนไซม์และสารอาหารด้วยเกม + ผ่าน E2 ระดับกลาง' },
  { week: 7, month: 2, themeTh: 'เรขาคณิต 2 มิติ & พื้นที่แรเงา', focusModules: ['M4', 'M3'], goalTh: 'ฝึกเทคนิคตัดแปะพื้นที่ + เก็บระดับยาก M3' },
  { week: 8, month: 2, themeTh: 'ระบบนิเวศ & สรุปเดือนที่ 2', focusModules: ['S4', 'M4'], goalTh: 'สะสมครบ 12/30 บท + ประเมินพัฒนาการเดือนที่ 2' },

  { week: 9, month: 3, themeTh: 'Tenses อังกฤษ & กฎหมายพลเมือง', focusModules: ['E3', 'C2'], goalTh: 'จับ Time Marker ใน Tenses แม่น + อำนาจอธิปไตย 3 ฝ่าย' },
  { week: 10, month: 3, themeTh: 'มิติสัมพันธ์ 3 มิติ & ชนิดคำไทย', focusModules: ['M5', 'T2'], goalTh: 'พิชิตรูปคลี่ลูกบาศก์และแยกคำประสม/ซ้ำ/ซ้อน' },
  { week: 11, month: 3, themeTh: 'สารละลาย กรด–เบส และการแยกสาร', focusModules: ['S5', 'E3'], goalTh: 'วิเคราะห์แล็บแยกสาร + เก็บระดับยาก E3' },
  { week: 12, month: 3, themeTh: 'Mid-Term Check ครึ่งทาง 3 เดือน', focusModules: ['E4', 'S5'], goalTh: 'ครบ 18/30 บท + ทบทวนรายงานจุดเด่น–จุดด้อยครึ่งทาง' },

  { week: 13, month: 4, themeTh: 'สถิติ ความน่าจะเป็น & ปิดจุดอ่อน', focusModules: ['M6', 'E4'], goalTh: 'คำนวณค่าเฉลี่ยถ่วงน้ำหนัก + เก็บข้อผิดค้างในคลินิก' },
  { week: 14, month: 4, themeTh: 'ฟิสิกส์แรง เครื่องกล & ราชาศัพท์', focusModules: ['S6', 'T3'], goalTh: 'คาน–รอก–แรงลอยตัวแนว Gifted + ราชาศัพท์สาธิตฯ' },
  { week: 15, month: 4, themeTh: 'อัตราเร็ว กระแสน้ำ & บทสนทนาอังกฤษ', focusModules: ['M7', 'E5'], goalTh: 'แก้โจทย์วิ่งสวน/รถไฟผ่านสะพาน + Conversation เต็มร้อย' },
  { week: 16, month: 4, themeTh: 'ไฟฟ้า แสง เสียง & สรุปเดือนที่ 4', focusModules: ['S7', 'M7'], goalTh: 'ต่อวงจรอนุกรม–ขนานแม่นยำ สะสมครบ 24/30 บท' },

  { week: 17, month: 5, themeTh: 'อ่านจับใจความไทย & เศรษฐศาสตร์', focusModules: ['T4', 'C3'], goalTh: 'ฝึกวิเคราะห์เจตนาผู้เขียนและอุปสงค์–อุปทาน' },
  { week: 18, month: 5, themeTh: 'ตรรกศาสตร์ Gifted & Reading อังกฤษ', focusModules: ['M8', 'E6'], goalTh: 'ลุยโจทย์ สสวท./Gifted และ Reading/Cloze ขั้นสูง' },
  { week: 19, month: 5, themeTh: 'โลก หิน ดิน & ดาราศาสตร์', focusModules: ['S8', 'M8'], goalTh: 'ข้างขึ้นข้างแรม อุปราคา และเก็บระดับยาก M8' },
  { week: 20, month: 5, themeTh: 'ประวัติศาสตร์ ภูมิศาสตร์ & ปิดหลักสูตร 100%', focusModules: ['C4', 'S8'], goalTh: 'เรียนครบ 30/30 บทเรียน ปลดล็อคครบทุกวิชา!' },

  { week: 21, month: 6, themeTh: 'Weakness Clinic Sprint #1 (วิทย์–คณิต)', focusModules: ['M2', 'M4', 'S6', 'S7'], goalTh: 'ซ่อมทักษะย่อยที่คะแนนต่ำกว่า 80% ในกลุ่ม Gifted', isReviewSprint: true },
  { week: 22, month: 6, themeTh: 'Weakness Clinic Sprint #2 (อังกฤษ–ไทย–สังคม)', focusModules: ['E3', 'E6', 'T2', 'C4'], goalTh: 'ปิดจุดอ่อนทุกวิชาเพื่อคะแนนรวม รร.สาธิตฯ สูงสุด', isReviewSprint: true },
  { week: 23, month: 6, themeTh: 'ตะลุยโจทย์ระดับยาก Gifted วิทย์–คณิต', focusModules: ['M1', 'M7', 'M8', 'S1'], goalTh: 'ทำโจทย์ระดับยากจับเวลาจริง เป้าหมาย ≥ 85%', isReviewSprint: true },
  { week: 24, month: 6, themeTh: 'ตะลุยโจทย์รวม 5 วิชาแนว รร.สาธิตฯ', focusModules: ['E1', 'E6', 'T4', 'C2'], goalTh: 'ฝึกบริหารเวลาสอบ 5 วิชาต่อเนื่อง', isReviewSprint: true },
  { week: 25, month: 6, themeTh: 'Mock Exam เสมือนจริง ชุดที่ 1–2', focusModules: ['M4', 'S1', 'E6', 'T4'], goalTh: 'จับเวลาสอบจริง + วิเคราะห์จุดพลาดรอบสุดท้าย', isReviewSprint: true },
  { week: 26, month: 6, themeTh: 'Flash Review โค้งสุดท้ายก่อนเข้าห้องสอบ', focusModules: ['M1', 'S1', 'E1', 'T1', 'C1'], goalTh: 'ทวนการ์ดสรุปสูตรลัด + ข้อที่เคยผิด เสริมความมั่นใจเต็มร้อย!', isReviewSprint: true }
];

export interface DailyRoutineBlock {
  id: string;
  slotLabel: string;
  minutes: number;
  titleTh: string;
  descTh: string;
  actionType: 'warmup' | 'moduleA' | 'break' | 'moduleB' | 'recap';
  suggestedModuleId?: string;
}

export function getTodayRoutine(weekPlan: StudyWeekPlan, dayOfWeek: number): DailyRoutineBlock[] {
  // dayOfWeek: 0=Sun, 1=Mon ... 6=Sat
  const modA = weekPlan.focusModules[0] || 'M1';
  const modB = weekPlan.focusModules[1] || 'S1';

  const dayThemeByWeekday: Record<number, { aTitle: string; bTitle: string; aMod: string; bMod: string }> = {
    1: { aTitle: 'คณิต/วิทย์: อ่านการ์ดสรุป + เล่นเกม 5 ด่าน', bTitle: 'อังกฤษ/ไทย/สังคม: เก็บคำศัพท์และแนวคิดหลัก', aMod: modA, bMod: modB },
    2: { aTitle: 'วิทย์/คณิต: อ่านการ์ด + เกมจับโป๊ะจุดหลอก', bTitle: 'ภาษาไทย/อังกฤษ: ฝึกโจทย์ประยุกต์', aMod: modB, bMod: modA },
    3: { aTitle: 'ตะลุยแบบทดสอบระดับ ง่าย → กลาง (เกณฑ์ 80%)', bTitle: 'ทบทวนสังคม/ไทย ผ่านเกม 5 ด่าน', aMod: modA, bMod: modB },
    4: { aTitle: 'ตะลุยแบบทดสอบวิทยาศาสตร์ (เกณฑ์ 80%)', bTitle: 'ฝึกข้อสอบภาษาอังกฤษ & ทวนคำศัพท์', aMod: modB, bMod: modA },
    5: { aTitle: 'ไต่ระดับยาก Gifted/สสวท. + ซ่อมข้อที่ผิด', bTitle: 'เก็บแบบทดสอบกลุ่มสาธิตฯ ให้ผ่าน 80%', aMod: modA, bMod: modB },
    6: { aTitle: 'คลินิกปิดจุดอ่อนวิทย์–คณิตประจำสัปดาห์', bTitle: 'ซ่อมทักษะย่อยที่ยังต่ำกว่า 80%', aMod: modB, bMod: modA },
    0: { aTitle: 'Mini Mock Test รวมทบทวนประจำสัปดาห์', bTitle: 'สรุปกราฟจุดเด่น–จุดด้อยกับคุณแม่', aMod: modA, bMod: modB }
  };

  const todayCfg = dayThemeByWeekday[dayOfWeek] || dayThemeByWeekday[1];
  const infoA = MODULE_MAP[todayCfg.aMod];
  const infoB = MODULE_MAP[todayCfg.bMod];

  return [
    {
      id: 'warmup',
      slotLabel: 'ช่วงที่ 1',
      minutes: 15,
      titleTh: 'Warm-up ทวนความจำ 15 นาทีแรก',
      descTh: 'ดึงข้อที่เคยพลาดและสูตรสำคัญจากวันก่อนมาทวนก่อนเริ่มเรื่องใหม่ (กันลืม!)',
      actionType: 'warmup'
    },
    {
      id: 'moduleA',
      slotLabel: 'ช่วงที่ 2',
      minutes: 45,
      titleTh: `โฟกัสหลัก A: ${infoA ? `${infoA.id} ${infoA.shortTitleTh}` : todayCfg.aMod}`,
      descTh: todayCfg.aTitle,
      actionType: 'moduleA',
      suggestedModuleId: todayCfg.aMod
    },
    {
      id: 'break',
      slotLabel: 'ช่วงที่ 3',
      minutes: 10,
      titleTh: 'พักสมอง 10 นาที (Brain Break)',
      descTh: 'ลุกยืดเส้น ดื่มน้ำ พักสายตา ให้สมองจัดเก็บความรู้เข้าความจำระยะยาว',
      actionType: 'break'
    },
    {
      id: 'moduleB',
      slotLabel: 'ช่วงที่ 4',
      minutes: 40,
      titleTh: `โฟกัสหลัก B: ${infoB ? `${infoB.id} ${infoB.shortTitleTh}` : todayCfg.bMod}`,
      descTh: todayCfg.bTitle,
      actionType: 'moduleB',
      suggestedModuleId: todayCfg.bMod
    },
    {
      id: 'recap',
      slotLabel: 'ช่วงที่ 5',
      minutes: 10,
      titleTh: 'เช็กกราฟจุดเด่น–จุดด้อย & เก็บ Streak',
      descTh: 'ตรวจพัฒนาการวันนี้และบันทึกชั่วโมงเรียนเข้าสู่รายงานคุณแม่',
      actionType: 'recap'
    }
  ];
}

export function getCurrentWeekNumber(startDateIso: string): number {
  const start = new Date(startDateIso);
  const now = new Date();
  if (Number.isNaN(start.getTime())) return 1;
  const diffDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 1;
  return Math.min(26, Math.floor(diffDays / 7) + 1);
}

export function getDaysRemaining(examDateIso: string): number {
  const exam = new Date(examDateIso);
  const now = new Date();
  if (Number.isNaN(exam.getTime())) return 180;
  return Math.max(0, Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
}

export function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysIso(baseIso: string, days: number): string {
  const d = new Date(baseIso);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
