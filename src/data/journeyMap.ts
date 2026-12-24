import { addDaysIso, MODULE_MAP, STUDY_WEEKS, SUBJECT_MAP } from './curriculum';
import type { SubjectId } from '../types';

export interface JourneyKingdom {
  id: number;
  month: number;
  nameTh: string;
  subtitleTh: string;
  emoji: string;
  startDay: number;
  endDay: number;
  accentColor: string;
  softBg: string;
  gradient: string;
  targetSummaryTh: string;
}

export type JourneyTaskAction =
  | 'warmup'
  | 'lesson'
  | 'games'
  | 'exam_easy'
  | 'exam_medium'
  | 'exam_hard'
  | 'mock'
  | 'analytics'
  | 'break';

export interface JourneyDailyTask {
  id: string;
  titleTh: string;
  detailTh: string;
  minutes: number;
  subjectId?: SubjectId;
  moduleId?: string;
  actionType: JourneyTaskAction;
  actionLabelTh: string;
}

export interface JourneyDayPlan {
  dayNumber: number; // 1..182
  weekNumber: number; // 1..26
  monthNumber: number; // 1..6
  kingdomId: number; // 1..6
  dayInWeek: number; // 1..7
  dateIso: string;
  shortDateTh: string;
  titleTh: string;
  goalSummaryTh: string;
  primarySubjects: SubjectId[];
  focusModuleIds: string[];
  tasks: JourneyDailyTask[];
  milestoneId?: string;
  isReviewSprint: boolean;
}

export type MilestoneTier = 'bronze' | 'silver' | 'gold' | 'diamond';

export interface JourneyMilestone {
  id: string;
  dayNumber: number;
  requiredClearedDays: number;
  kingdomId: number;
  tier: MilestoneTier;
  emoji: string;
  titleTh: string;
  subtitleTh: string;
  unlockConditionTh: string;
  defaultRewardTitle: string;
  defaultWishRight: string;
}

export const JOURNEY_KINGDOMS: JourneyKingdom[] = [
  {
    id: 1,
    month: 1,
    nameTh: 'อาณาจักรที่ 1: หมู่บ้านเปิดพลัง Gifted',
    subtitleTh: 'ปูพื้นฐาน 5 วิชา สร้างวินัยวันละ 2 ชม. และเก็บ 6 บทแรกให้แม่น',
    emoji: '🌱',
    startDay: 1,
    endDay: 28,
    accentColor: '#E11D48',
    softBg: '#FFF1F2',
    gradient: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)',
    targetSummaryTh: 'พิชิตบท M1, S1, E1, T1, M2, S2, C1 (ครบ 6 บทแรก)'
  },
  {
    id: 2,
    month: 2,
    nameTh: 'อาณาจักรที่ 2: หุบเขาสมการและสิ่งมีชีวิต',
    subtitleTh: 'ลุยสมการ เรขาคณิต 2 มิติ ร่างกายมนุษย์ ระบบนิเวศ และไวยากรณ์นาม',
    emoji: '⛰️',
    startDay: 29,
    endDay: 56,
    accentColor: '#0D9488',
    softBg: '#F0FDFA',
    gradient: 'linear-gradient(135deg, #F0FDFA 0%, #CCFBF1 100%)',
    targetSummaryTh: 'สะสมครบ 12/30 บท · เก็บระดับยากคณิต–วิทย์ชุดแรก'
  },
  {
    id: 3,
    month: 3,
    nameTh: 'อาณาจักรที่ 3: สะพานครึ่งทาง 3 มิติ',
    subtitleTh: 'พิชิต Tenses อังกฤษ มิติสัมพันธ์ 3 มิติ แยกสาร และเช็กจุดเด่นครึ่งทาง',
    emoji: '🌉',
    startDay: 57,
    endDay: 84,
    accentColor: '#2563EB',
    softBg: '#EFF6FF',
    gradient: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    targetSummaryTh: 'ผ่านครึ่งทาง 18/30 บท! ประเมินผล Mid-Term 3 เดือน'
  },
  {
    id: 4,
    month: 4,
    nameTh: 'อาณาจักรที่ 4: หอคอยฟิสิกส์และอัตราเร็ว',
    subtitleTh: 'อัปเลเวลแรง–เครื่องกล อัตราเร็ว–กระแสน้ำ ไฟฟ้าแสงเสียง และราชาศัพท์',
    emoji: '🗼',
    startDay: 85,
    endDay: 112,
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    gradient: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
    targetSummaryTh: 'สะสมครบ 24/30 บท · เก็บโจทย์คำนวณห้อง Gifted'
  },
  {
    id: 5,
    month: 5,
    nameTh: 'อาณาจักรที่ 5: ปราสาทตรรกศาสตร์ Gifted',
    subtitleTh: 'ปิดหลักสูตร 100% ครบทุกบท ทั้งตรรกศาสตร์ Reading ขั้นสูง ดาราศาสตร์ และประวัติศาสตร์',
    emoji: '🏰',
    startDay: 113,
    endDay: 140,
    accentColor: '#4F46E5',
    softBg: '#EEF2FF',
    gradient: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)',
    targetSummaryTh: 'ปลดล็อคครบ 30/30 บท (100%) ครบทุกวิชา!'
  },
  {
    id: 6,
    month: 6,
    nameTh: 'อาณาจักรที่ 6: ยอดเขาห้องสอบจริง (โค้งสุดท้าย)',
    subtitleTh: 'ซ่อมจุดอ่อน 100% ตะลุยโจทย์ยาก สอบ Mock Exam จับเวลาจริง สู่วันสอบเข้า ม.1',
    emoji: '🏔️',
    startDay: 141,
    endDay: 182,
    accentColor: '#059669',
    softBg: '#ECFDF5',
    gradient: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    targetSummaryTh: 'ตะลุย Weakness Clinic + Mock Exam จับเวลา → พิชิตประตู ม.1!'
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'ms_day7',
    dayNumber: 7,
    requiredClearedDays: 7,
    kingdomId: 1,
    tier: 'bronze',
    emoji: '🧋',
    titleTh: 'ก้าวแรกแห่งวินัย (7 วันแรก)',
    subtitleTh: 'เริ่มต้นครบ 1 สัปดาห์เต็มโดยไม่ยอมแพ้',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 7 วัน',
    defaultRewardTitle: 'ชานมไข่มุก / เครื่องดื่มหรือขนมโปรด 1 แก้วทันที',
    defaultWishRight: 'สิทธิ์เลือกเมนูอาหารเย็นประจำบ้าน 1 มื้อ (คุณแม่จัดให้!)'
  },
  {
    id: 'ms_day14',
    dayNumber: 14,
    requiredClearedDays: 14,
    kingdomId: 1,
    tier: 'bronze',
    emoji: '🍿',
    titleTh: 'นักรบ 2 สัปดาห์ติด',
    subtitleTh: 'ผ่านทั้งวิทย์–คณิต และอังกฤษ–ไทยชุดแรกแล้ว!',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 14 วัน',
    defaultRewardTitle: 'ดูหนัง / การ์ตูนเรื่องโปรดพร้อมป๊อปคอร์น 1 รอบ',
    defaultWishRight: 'สิทธิ์ขอเพิ่มเวลาดูคลิป/เล่นเกมพักผ่อนวันเสาร์ +45 นาที'
  },
  {
    id: 'ms_day28',
    dayNumber: 28,
    requiredClearedDays: 28,
    kingdomId: 1,
    tier: 'silver',
    emoji: '🍰',
    titleTh: 'พิชิตอาณาจักรที่ 1 (ครบเดือนแรก!)',
    subtitleTh: 'เก็บครบ 6 บทแรก · สร้างนิสัยเก่งได้ด้วยตัวเอง',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 28 วัน (จบเดือนที่ 1)',
    defaultRewardTitle: 'พาไปกินร้านเค้ก / ไอศกรีม หรือคาเฟ่ที่น้องเลือกเอง',
    defaultWishRight: 'สิทธิ์เลือกเครื่องเขียนน่ารัก / สติกเกอร์ หรือของสะสม 1 ชิ้น (งบคุณแม่)'
  },
  {
    id: 'ms_day42',
    dayNumber: 42,
    requiredClearedDays: 42,
    kingdomId: 2,
    tier: 'bronze',
    emoji: '🎀',
    titleTh: 'มือปราบสมการและชีวะ',
    subtitleTh: 'ผ่านครึ่งทางอาณาจักรที่ 2 อย่างสวยงาม',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 42 วัน',
    defaultRewardTitle: 'ของว่างเมนูพิเศษช่วงบ่ายวันอาทิตย์ 1 ชุด',
    defaultWishRight: 'สิทธิ์ขอ "การ์ดฟรี 1 วัน" ไม่ต้องช่วยงานบ้าน (เลือกวันใช้ได้เอง!)'
  },
  {
    id: 'ms_day56',
    dayNumber: 56,
    requiredClearedDays: 56,
    kingdomId: 2,
    tier: 'silver',
    emoji: '🍜',
    titleTh: 'พิชิตอาณาจักรที่ 2 (ครบ 2 เดือน!)',
    subtitleTh: 'เก็บสะสมครบ 12/30 บท · พื้นฐานแน่นปึ้ก',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 56 วัน (จบเดือนที่ 2)',
    defaultRewardTitle: 'มื้อพิเศษร้านอาหารโปรดของน้องโรสทั้งครอบครัว',
    defaultWishRight: 'สิทธิ์เลือกกิจกรรมวันหยุดสุดสัปดาห์ 1 อย่าง (ดูหนัง / เดินห้าง / สวนสนุก)'
  },
  {
    id: 'ms_day70',
    dayNumber: 70,
    requiredClearedDays: 70,
    kingdomId: 3,
    tier: 'bronze',
    emoji: '🎨',
    titleTh: 'จอมเวท Tenses & 3 มิติ',
    subtitleTh: 'สะสมพลังเกิน 10 สัปดาห์แล้ว สุดยอดมาก!',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 70 วัน',
    defaultRewardTitle: 'หนังสือการ์ตูน / นิยาย หรืออุปกรณ์วาดรูปที่อยากได้ 1 ชุด',
    defaultWishRight: 'สิทธิ์ขอ "คืน Movie Night" นอนดึกวันศุกร์เพิ่ม 1 ชั่วโมง'
  },
  {
    id: 'ms_day84',
    dayNumber: 84,
    requiredClearedDays: 84,
    kingdomId: 3,
    tier: 'gold',
    emoji: '🏆',
    titleTh: 'ฉลองครึ่งทาง! พิชิตอาณาจักรที่ 3 (3 เดือน)',
    subtitleTh: 'เดินทางมาถึง 50% ของแผน 6 เดือนแล้ว! (18/30 บท)',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 84 วัน (ครึ่งทาง 3 เดือน!)',
    defaultRewardTitle: 'รางวัลครึ่งทางชุดใหญ่: บุฟเฟต์/ร้านโปรด + ของขวัญใน Wishlist 1 ชิ้น',
    defaultWishRight: 'สิทธิ์ขอทริปเที่ยว 1 วัน (One-Day Trip) ในที่ที่น้องโรสเป็นคนเลือกเอง!'
  },
  {
    id: 'ms_day100',
    dayNumber: 100,
    requiredClearedDays: 100,
    kingdomId: 4,
    tier: 'gold',
    emoji: '💯',
    titleTh: 'ตำนาน 100 วันแห่งความพยายาม!',
    subtitleTh: 'ก้าวข้ามหลัก 100 วัน — เด็กคนไหนทำได้แบบนี้คือระดับท็อป!',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 100 วัน (100-Day Legend)',
    defaultRewardTitle: 'กล่องสุ่ม / ของขวัญเซอร์ไพรส์ฉลอง 100 วันจากคุณแม่',
    defaultWishRight: 'สิทธิ์ขอ "วันพักเบรกพิเศษ 1 เย็น" เปลี่ยนเป็นปาร์ตี้ขนมกับครอบครัว'
  },
  {
    id: 'ms_day112',
    dayNumber: 112,
    requiredClearedDays: 112,
    kingdomId: 4,
    tier: 'silver',
    emoji: '⚡',
    titleTh: 'พิชิตอาณาจักรที่ 4 (ครบ 4 เดือน!)',
    subtitleTh: 'ฟิสิกส์แรง ไฟฟ้า อัตราเร็ว กระแสน้ำ ไม่มีอะไรหยุดน้องได้!',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 112 วัน (จบเดือนที่ 4)',
    defaultRewardTitle: 'พาไปช้อปของใช้/เสื้อผ้า หรือของแต่งโต๊ะเรียนที่อยากได้',
    defaultWishRight: 'สิทธิ์เลือกเมนูของหวาน + อาหารเย็นติดกัน 2 วันในสุดสัปดาห์'
  },
  {
    id: 'ms_day140',
    dayNumber: 140,
    requiredClearedDays: 140,
    kingdomId: 5,
    tier: 'gold',
    emoji: '👑',
    titleTh: 'ปลดล็อคครบ 30/30 บท! (พิชิตอาณาจักรที่ 5)',
    subtitleTh: 'เรียนครบ 100% ทุกบท ทุกวิชา พร้อมเข้าโค้งสุดท้าย!',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 140 วัน (เรียนครบ 30 บท)',
    defaultRewardTitle: 'รางวัลเกียรติยศเรียนครบ 30 บท: ดินเนอร์ฉลองใหญ่ + ของขวัญชิ้นพิเศษ',
    defaultWishRight: 'สิทธิ์ขอพรพิเศษจากคุณแม่ 1 ข้อใหญ่ (ตกลงร่วมกันในบ้านได้เลย!)'
  },
  {
    id: 'ms_day168',
    dayNumber: 168,
    requiredClearedDays: 168,
    kingdomId: 6,
    tier: 'silver',
    emoji: '🚀',
    titleTh: 'ผ่านสนาม Mock Exam เสมือนจริง!',
    subtitleTh: 'ซ่อมจุดอ่อนครบและพิชิตข้อสอบจับเวลา 5 วิชาเรียบร้อย',
    unlockConditionTh: 'ผ่านจุดเช็กอินสะสมครบ 168 วัน (จบสัปดาห์ 24)',
    defaultRewardTitle: 'ชุดอุปกรณ์เข้าห้องสอบนำโชคใหม่เอี่ยม + ขนมเติมพลัง',
    defaultWishRight: 'สิทธิ์เลือกวันพักผ่อนชิลล์ๆ สบายใจก่อนเข้าโค้งสัปดาห์สุดท้าย'
  },
  {
    id: 'ms_day182',
    dayNumber: 182,
    requiredClearedDays: 182,
    kingdomId: 6,
    tier: 'diamond',
    emoji: '🎓',
    titleTh: 'เส้นชัยแห่งความสำเร็จ! พิชิตประตู ม.1 Gifted & สาธิตฯ',
    subtitleTh: 'เดินทางครบ 182 วัน (360 ชั่วโมง) พร้อมความมั่นใจเต็ม 100%',
    unlockConditionTh: 'เดินทางครบเส้นชัย 182 วัน (วันสุดท้ายก่อน/หลังสอบจริง)',
    defaultRewardTitle: 'GRAND FINALE: ทริปฉลองสอบเสร็จ + ของขวัญชิ้นใหญ่ในฝันของน้องโรส!',
    defaultWishRight: 'สิทธิ์ "Golden Wish Ticket" ขอทริปหรือของขวัญใหญ่ตามที่สัญญากับคุณแม่ไว้!'
  }
];

export const MILESTONE_BY_DAY: Record<number, JourneyMilestone> = JOURNEY_MILESTONES.reduce(
  (acc, m) => {
    acc[m.dayNumber] = m;
    return acc;
  },
  {} as Record<number, JourneyMilestone>
);

const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.'
];

export function formatShortThaiDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [, m, d] = parts;
  return `${d} ${THAI_MONTHS_SHORT[(m - 1) % 12]}`;
}

export function getCurrentJourneyDayNumber(startDateIso: string, todayIso: string): number {
  const start = new Date(`${startDateIso}T00:00:00`);
  const today = new Date(`${todayIso}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(today.getTime())) return 1;
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(182, diff + 1));
}

function getModuleMeta(moduleId: string) {
  const mod = MODULE_MAP[moduleId];
  const subj = mod ? SUBJECT_MAP[mod.subjectId] : SUBJECT_MAP.math;
  return {
    id: moduleId,
    shortTitle: mod ? mod.shortTitleTh : moduleId,
    fullTitle: mod ? mod.titleTh : moduleId,
    subjectId: (mod ? mod.subjectId : 'math') as SubjectId,
    subjectShort: subj.shortTh
  };
}

function uniqueSubjects(moduleIds: string[]): SubjectId[] {
  const seen = new Set<SubjectId>();
  const out: SubjectId[] = [];
  for (const mid of moduleIds) {
    const mod = MODULE_MAP[mid];
    if (mod && !seen.has(mod.subjectId)) {
      seen.add(mod.subjectId);
      out.push(mod.subjectId);
    }
  }
  return out.length > 0 ? out : ['math'];
}

function buildRegularWeekDay(
  dayNumber: number,
  weekNumber: number,
  dayInWeek: number,
  focusModules: string[],
  weekTheme: string
): {
  titleTh: string;
  goalSummaryTh: string;
  focusModuleIds: string[];
  tasks: JourneyDailyTask[];
} {
  const modA = getModuleMeta(focusModules[0] || 'M1');
  const modB = getModuleMeta(focusModules[1] || focusModules[0] || 'S1');

  switch (dayInWeek) {
    case 1:
      return {
        titleTh: `เปิดบทใหม่ ${modA.subjectShort} (${modA.id}) & ปูพื้น ${modB.id}`,
        goalSummaryTh: `อ่านการ์ดบท ${modA.id} ครบ 6 ใบ + เล่นเกมด่าน 1–3 และอ่านการ์ดนำร่องบท ${modB.id}`,
        focusModuleIds: [modA.id, modB.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'Warm-up คลินิกทวนความจำ 15 นาทีแรก',
            detailTh: 'เก็บข้อผิดเก่าที่ครบกำหนดทวนวันนี้ เพื่อกันลืมก่อนเริ่มเนื้อหาใหม่',
            minutes: 15,
            actionType: 'warmup',
            actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: `อ่านการ์ดสรุป 6 ใบ: ${modA.id} ${modA.shortTitle}`,
            detailTh: `จับหัวใจและสูตรลัดของ${modA.fullTitle} พร้อมลองแตะดูตัวอย่างโจทย์ทุกใบ`,
            minutes: 30,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'lesson',
            actionLabelTh: `เปิดการ์ด ${modA.id}`
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: `ลุยเกมทบทวนด่าน 1–3 ของบท ${modA.id}`,
            detailTh: 'ปัดใช่/มั่ว → จับคู่สายฟ้า → เรียงลำดับวิธีคิด ให้เข้าใจโครงสร้างก่อนสอบ',
            minutes: 25,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'games',
            actionLabelTh: `เล่นเกม ${modA.id}`
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: `อ่านการ์ดสรุป 6 ใบ: ${modB.id} ${modB.shortTitle}`,
            detailTh: `ปูพื้นฐานบทคู่ขนาน (${modB.subjectShort}) ให้เห็นภาพรวมของสัปดาห์ที่ ${weekNumber}`,
            minutes: 40,
            subjectId: modB.subjectId,
            moduleId: modB.id,
            actionType: 'lesson',
            actionLabelTh: `เปิดการ์ด ${modB.id}`
          },
          {
            id: `d${dayNumber}_t5`,
            titleTh: 'พักสมอง 10 นาที + เช็ก Streak วันนี้',
            detailTh: 'ยืดเส้น ดื่มน้ำ แล้วกดปั๊มตราผ่านจุดเช็กอินวันนี้บนแผนที่!',
            minutes: 10,
            actionType: 'break',
            actionLabelTh: 'เช็กกราฟวันนี้'
          }
        ]
      };

    case 2:
      return {
        titleTh: `พิชิตเกม 5 ด่าน ปลดล็อคข้อสอบ ${modA.id} & ${modB.id}`,
        goalSummaryTh: `ผ่านบอสไฟต์ด่าน 5 ทั้งบท ${modA.id} และ ${modB.id} เพื่อปลดล็อคคลังข้อสอบ 300 ข้อ!`,
        focusModuleIds: [modA.id, modB.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'Warm-up ทวนสูตรและข้อผิด 15 นาที',
            detailTh: 'กระตุ้นความจำระยะยาวก่อนเข้าสู่ด่านจับโป๊ะจุดหลอกและบอสไฟต์',
            minutes: 15,
            actionType: 'warmup',
            actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: `จบเกมด่าน 4–5 (บอสไฟต์): ${modA.id} ${modA.shortTitle}`,
            detailTh: 'จับโป๊ะจุดหลอก + พิชิตบอสไฟต์ เพื่อปลดล็อคข้อสอบระดับง่ายของบทนี้',
            minutes: 35,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'games',
            actionLabelTh: `ลุยบอส ${modA.id}`
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: `ลุยเกมครบ 5 ด่าน: ${modB.id} ${modB.shortTitle}`,
            detailTh: `ผ่านเกมทั้ง 5 ด่านของบท ${modB.id} ให้ครบเพื่อปลดล็อคคลังข้อสอบทันที`,
            minutes: 55,
            subjectId: modB.subjectId,
            moduleId: modB.id,
            actionType: 'games',
            actionLabelTh: `เล่นเกม ${modB.id}`
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: 'เช็กสถานะปลดล็อค 2 บท & พักสมอง 15 นาที',
            detailTh: 'เตรียมตัวลุยแบบทดสอบเกณฑ์ 80% ในวันพรุ่งนี้!',
            minutes: 15,
            actionType: 'analytics',
            actionLabelTh: 'ดูความพร้อม'
          }
        ]
      };

    case 3:
      return {
        titleTh: `ตะลุยข้อสอบ ${modA.subjectShort} (${modA.id}) ระดับง่าย → ปานกลาง`,
        goalSummaryTh: `ทำแบบทดสอบบท ${modA.id} ผ่านเกณฑ์ ≥ 80% ทั้งระดับง่ายและระดับปานกลาง`,
        focusModuleIds: [modA.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'Warm-up คลินิกทวนความจำ 15 นาที',
            detailTh: 'อุ่นเครื่องสมองด้วยข้อที่เคยพลาดก่อนเริ่มจับเวลาทำโจทย์',
            minutes: 15,
            actionType: 'warmup',
            actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: `สอบบท ${modA.id} ระดับง่าย (เป้าผ่าน ≥ 80%)`,
            detailTh: `ฝึกความแม่นยำและจับจังหวะทำโจทย์พื้นฐานในเรื่อง ${modA.shortTitle}`,
            minutes: 40,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'exam_easy',
            actionLabelTh: `สอบง่าย ${modA.id}`
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: `อัปเกรดสู่บท ${modA.id} ระดับปานกลาง (เป้า ≥ 80%)`,
            detailTh: 'ลุยโจทย์ประยุกต์ 2 ขั้นตอนแนวข้อสอบ รร.สาธิตฯ และอ่านเฉลยทุกข้อที่ผิด',
            minutes: 50,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'exam_medium',
            actionLabelTh: `สอบกลาง ${modA.id}`
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: 'สรุปจุดผิดพลาด & เช็กกราฟทักษะย่อย',
            detailTh: 'ดูว่าทักษะย่อยไหนของบทนี้ยังต่ำกว่า 80% เพื่อเก็บงานวันเสาร์',
            minutes: 15,
            actionType: 'analytics',
            actionLabelTh: 'ดูกราฟจุดอ่อน'
          }
        ]
      };

    case 4:
      return {
        titleTh: `ตะลุยข้อสอบ ${modB.subjectShort} (${modB.id}) ระดับง่าย → ปานกลาง`,
        goalSummaryTh: `ทำแบบทดสอบบท ${modB.id} ผ่านเกณฑ์ ≥ 80% ทั้งระดับง่ายและระดับปานกลาง`,
        focusModuleIds: [modB.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'Warm-up คลินิกทวนความจำ 15 นาที',
            detailTh: `ทวนข้อที่พลาดจากบท ${modA.id} เมื่อวานทันทีตามหลัก Spaced Repetition`,
            minutes: 15,
            actionType: 'warmup',
            actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: `สอบบท ${modB.id} ระดับง่าย (เป้าผ่าน ≥ 80%)`,
            detailTh: `เก็บคะแนนพื้นฐาน ${modB.shortTitle} ให้แม่นยำไม่พลาดจุดหลอก`,
            minutes: 40,
            subjectId: modB.subjectId,
            moduleId: modB.id,
            actionType: 'exam_easy',
            actionLabelTh: `สอบง่าย ${modB.id}`
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: `สอบบท ${modB.id} ระดับปานกลาง (เป้า ≥ 80%)`,
            detailTh: 'ฝึกตีความโจทย์และวิเคราะห์ตัวเลือกหลอกแบบสนามสอบจริง',
            minutes: 50,
            subjectId: modB.subjectId,
            moduleId: modB.id,
            actionType: 'exam_medium',
            actionLabelTh: `สอบกลาง ${modB.id}`
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: 'ทบทวนเฉลยข้อที่ผิด & เตรียมลุยระดับยากพรุ่งนี้',
            detailTh: 'เช็กคะแนน 2 วิชาและพักสายตา 15 นาที',
            minutes: 15,
            actionType: 'analytics',
            actionLabelTh: 'ดูผลพัฒนาการ'
          }
        ]
      };

    case 5:
      return {
        titleTh: `ไต่ระดับยาก Gifted/สสวท.: ${modA.id} & ${modB.id}`,
        goalSummaryTh: `ท้าดวลข้อสอบระดับยาก (Hard Tier) ของบท ${modA.id} และ ${modB.id} เป้าหมาย ≥ 80%`,
        focusModuleIds: [modA.id, modB.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'Warm-up คลินิกทวนความจำ 15 นาที',
            detailTh: 'ซ่อมข้อผิดจากเมื่อวานให้จำแม่นก่อนขึ้นโจทย์ยาก',
            minutes: 15,
            actionType: 'warmup',
            actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: `พิชิตระดับยาก (Hard) บท ${modA.id} — แนว Gifted`,
            detailTh: 'ฝึกโจทย์หลายขั้นตอนและโจทย์วิเคราะห์ที่คัดแยกคนสอบติดห้องพิเศษ!',
            minutes: 50,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'exam_hard',
            actionLabelTh: `สอบยาก ${modA.id}`
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: `พิชิตระดับยาก (Hard) บท ${modB.id}`,
            detailTh: 'ท้าทายโจทย์ขั้นสูงและอ่านคำอธิบายละเอียดทุกข้อที่ยังไม่ชัวร์',
            minutes: 45,
            subjectId: modB.subjectId,
            moduleId: modB.id,
            actionType: 'exam_hard',
            actionLabelTh: `สอบยาก ${modB.id}`
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: 'เช็กความคืบหน้า Mastery ทั้ง 2 บท',
            detailTh: 'ดูเหรียญผ่าน 3 ระดับ (ง่าย/กลาง/ยาก) ในหน้าแผนหลักสูตร',
            minutes: 10,
            actionType: 'analytics',
            actionLabelTh: 'เช็ก Mastery'
          }
        ]
      };

    case 6:
      return {
        titleTh: `คลินิกปิดจุดอ่อน & เก็บตกสัปดาห์ที่ ${weekNumber}`,
        goalSummaryTh: `เคลียร์ข้อผิดค้างในคลินิก 100% + ซ่อมระดับที่ยังไม่ถึง 80% ของ ${modA.id}/${modB.id}`,
        focusModuleIds: [modA.id, modB.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'เคลียร์คลินิกทวนซ้ำทุกข้อที่ค้าง (Zero Backlog)',
            detailTh: 'ทำข้อที่เคยพลาดให้ถูกติดกันจนเปลี่ยนสถานะเป็น "แม่นแล้ว" (Mastered)',
            minutes: 30,
            actionType: 'warmup',
            actionLabelTh: 'เคลียร์คลินิก'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: `ซ่อมด่าน/ข้อสอบเสริมบท ${modA.id} (${modA.shortTitle})`,
            detailTh: 'เลือกทำชุด 50 ข้อเต็ม หรือซ่อมระดับที่คะแนนยังต่ำกว่า 80%',
            minutes: 40,
            subjectId: modA.subjectId,
            moduleId: modA.id,
            actionType: 'exam_medium',
            actionLabelTh: `ฝึกเพิ่ม ${modA.id}`
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: `ซ่อมด่าน/ข้อสอบเสริมบท ${modB.id} (${modB.shortTitle})`,
            detailTh: 'ปิดจุดพลาดแบบสะเพร่า (Careless) และทวนการ์ดสูตรลัดอีก 1 รอบ',
            minutes: 35,
            subjectId: modB.subjectId,
            moduleId: modB.id,
            actionType: 'lesson',
            actionLabelTh: `ทวนการ์ด ${modB.id}`
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: 'เตรียมความพร้อมก่อน Mini Mock วันอาทิตย์',
            detailTh: 'พักสมองให้สดชื่น พร้อมรับมือข้อสอบรวมพรุ่งนี้!',
            minutes: 15,
            actionType: 'break',
            actionLabelTh: 'ดูภาพรวม'
          }
        ]
      };

    default: // day 7
      return {
        titleTh: `Mini Mock ประจำสัปดาห์ที่ ${weekNumber} & ฉลองผ่านด่าน!`,
        goalSummaryTh: `สอบ Mini Mock 25 ข้อจับเวลา + ตรวจกราฟจุดเด่น–จุดด้อยกับคุณแม่ (ธีม: ${weekTheme})`,
        focusModuleIds: [modA.id, modB.id],
        tasks: [
          {
            id: `d${dayNumber}_t1`,
            titleTh: 'Warm-up สูตรลัดก่อนลงสนาม 15 นาที',
            detailTh: 'ทบทวนข้อที่เคยผิดสั้นๆ เพื่อเรียกความมั่นใจก่อนสอบจับเวลา',
            minutes: 15,
            actionType: 'warmup',
            actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
          },
          {
            id: `d${dayNumber}_t2`,
            titleTh: 'ลงสนามสอบ Mini Mock ประจำสัปดาห์ (25 ข้อ · 30 นาที)',
            detailTh: 'ฝึกจับเวลาจริงและใช้กระดาษคำตอบข้ามข้อ–ติดธงทบทวน',
            minutes: 45,
            actionType: 'mock',
            actionLabelTh: 'เข้าสนามสอบ Mock'
          },
          {
            id: `d${dayNumber}_t3`,
            titleTh: 'อ่านเฉลยและส่งข้อที่พลาดเข้าคลินิกอัตโนมัติ',
            detailTh: 'เก็บทุกข้อผิดเป็นวัตถุดิบทบทวนในสัปดาห์ถัดไป',
            minutes: 30,
            actionType: 'warmup',
            actionLabelTh: 'เช็กคลินิก'
          },
          {
            id: `d${dayNumber}_t4`,
            titleTh: 'เปิดกราฟจุดเด่น–จุดด้อยสรุปกับคุณแม่ + เช็กหีบสมบัติ!',
            detailTh: 'โชว์ความก้าวหน้าสัปดาห์นี้ให้คุณแม่ดู และรับรางวัลเมื่อครบเป้าหมาย!',
            minutes: 30,
            actionType: 'analytics',
            actionLabelTh: 'เปิดกราฟกับคุณแม่'
          }
        ]
      };
  }
}

function buildSprintWeekDay(
  dayNumber: number,
  weekNumber: number,
  dayInWeek: number,
  focusModules: string[],
  weekTheme: string
): {
  titleTh: string;
  goalSummaryTh: string;
  focusModuleIds: string[];
  tasks: JourneyDailyTask[];
} {
  // Weeks 21–26 (Days 141–182): Final 6-week Exam Sprint!
  const m0 = getModuleMeta(focusModules[0] || 'M1');
  const m1 = getModuleMeta(focusModules[1] || 'S1');
  const m2 = getModuleMeta(focusModules[2] || 'E6');
  const m3 = getModuleMeta(focusModules[3] || 'T4');

  // Grand Finale Day 182
  if (dayNumber === 182) {
    return {
      titleTh: 'วันเส้นชัย! พิชิตประตู ม.1 Gifted & สาธิตฯ 🎓',
      goalSummaryTh: 'ทวนสูตรลัด 20 นาที เช็กความพร้อมใจเต็มร้อย แล้วฉลองความสำเร็จกับคุณแม่!',
      focusModuleIds: ['M1', 'S1', 'E1', 'T1', 'C1'],
      tasks: [
        {
          id: 'd182_t1',
          titleTh: 'Flash Review สูตรลัดและคำศัพท์ 5 วิชา (เบาๆ 25 นาที)',
          detailTh: 'ทวนเฉพาะจุดสำคัญที่จดไว้ ไม่โหมหนัก ให้สมองปลอดโปร่งที่สุด',
          minutes: 25,
          actionType: 'warmup',
          actionLabelTh: 'ทวนสูตรลัด'
        },
        {
          id: 'd182_t2',
          titleTh: 'เช็กความพร้อมเรดาร์ 5 วิชา & ความมั่นใจเต็ม 100%',
          detailTh: 'มองย้อนกลับไปดู 182 วันแห่งความพยายาม — น้องโรสเก่งขึ้นขนาดไหนแล้ว!',
          minutes: 20,
          actionType: 'analytics',
          actionLabelTh: 'ดูผลงาน 6 เดือน'
        },
        {
          id: 'd182_t3',
          titleTh: 'จัดเตรียมอุปกรณ์สอบ + นอนพักผ่อนเต็มอิ่ม',
          detailTh: 'บัตรประจำตัวสอบ ดินสอ 2B ยางลบ นาฬิกา และรอยยิ้มมั่นใจ!',
          minutes: 30,
          actionType: 'break',
          actionLabelTh: 'เช็กลิสต์พร้อมสอบ'
        },
        {
          id: 'd182_t4',
          titleTh: 'เปิดหีบสมบัติใหญ่ Grand Finale & ใช้คูปองรางวัลใหญ่กับคุณแม่! 🏆',
          detailTh: 'ฉลองการเดินทางครบ 182 วันอย่างภาคภูมิใจ!',
          minutes: 45,
          actionType: 'analytics',
          actionLabelTh: 'ฉลองเส้นชัย!'
        }
      ]
    };
  }

  // Week 26 (Days 176–181): Final Flash Review Week
  if (weekNumber === 26) {
    const subjByDay: Record<number, { mod: string; label: string }> = {
      1: { mod: 'M1', label: 'Flash Review คณิตศาสตร์ครบ 8 บท (สูตรลัด & จุดหลอก)' },
      2: { mod: 'S1', label: 'Flash Review วิทยาศาสตร์ครบ 8 บท (ตัวแปร–แล็บ–ไฟฟ้า)' },
      3: { mod: 'E1', label: 'Flash Review ภาษาอังกฤษครบ 6 บท (Vocab–Tenses–Reading)' },
      4: { mod: 'T1', label: 'Flash Review ภาษาไทยครบ 4 บท (หลักภาษา–ราชาศัพท์–ร้อยกรอง)' },
      5: { mod: 'C1', label: 'Flash Review สังคมศึกษาฯ ครบ 4 บท (หลักธรรม–กฎหมาย–ภูมิศาสตร์)' },
      6: { mod: 'M8', label: 'ซ้อม Mini Mock เรียกความมั่นใจรอบสุดท้าย + เคลียร์คลินิก 0 ข้อ' }
    };
    const cfg = subjByDay[dayInWeek] || subjByDay[1];
    const meta = getModuleMeta(cfg.mod);
    return {
      titleTh: `โค้งสุดท้ายวันที่ ${dayNumber}: ${cfg.label}`,
      goalSummaryTh: 'ทวนการ์ดสรุป + เคลียร์ข้อผิดเก่าโดยไม่เครียด รักษาความสดของสมอง',
      focusModuleIds: [meta.id],
      tasks: [
        {
          id: `d${dayNumber}_t1`,
          titleTh: 'เคลียร์คลินิกทวนซ้ำประจำวัน 20 นาที',
          detailTh: 'เก็บข้อผิดโค้งสุดท้ายให้เกลี้ยง ลดโอกาสพลาดซ้ำในห้องสอบจริง',
          minutes: 20,
          actionType: 'warmup',
          actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
        },
        {
          id: `d${dayNumber}_t2`,
          titleTh: `ทวนการ์ดสรุปและสูตรลัดวิชา${meta.subjectShort}`,
          detailTh: cfg.label,
          minutes: 45,
          subjectId: meta.subjectId,
          moduleId: meta.id,
          actionType: 'lesson',
          actionLabelTh: `เปิดการ์ด ${meta.id}`
        },
        {
          id: `d${dayNumber}_t3`,
          titleTh: dayInWeek === 6 ? 'ซ้อม Mini Mock 25 ข้อเรียกความมั่นใจ' : `ทบทวนเกมบอสไฟต์ & โจทย์เก็ง ${meta.id}`,
          detailTh: 'รักษาความคล่องมือในการคิดเลขและอ่านโจทย์ไวไม่สะเพร่า',
          minutes: 40,
          subjectId: dayInWeek === 6 ? undefined : meta.subjectId,
          moduleId: dayInWeek === 6 ? undefined : meta.id,
          actionType: dayInWeek === 6 ? 'mock' : 'games',
          actionLabelTh: dayInWeek === 6 ? 'เข้าสนามสอบ Mock' : `เล่นเกม ${meta.id}`
        },
        {
          id: `d${dayNumber}_t4`,
          titleTh: 'ตรวจกราฟความพร้อม & พักผ่อนให้เพียงพอ',
          detailTh: 'สัปดาห์สุดท้ายเน้นความมั่นใจและนอนหลับเต็มอิ่มอย่างน้อย 8–9 ชม.',
          minutes: 15,
          actionType: 'analytics',
          actionLabelTh: 'ดูความพร้อม'
        }
      ]
    };
  }

  // Weeks 21–25: Clinic Sprints, Hard Drills, and Full Mock Exams
  const isMockWeek = weekNumber === 25;
  if (dayInWeek === 7) {
    return {
      titleTh: isMockWeek
        ? 'สอบ Mock Exam เสมือนจริง รร.สาธิตฯ (50 ข้อ) & วิเคราะห์ผล!'
        : `สนามสอบ Mock Exam ประจำสัปดาห์ที่ ${weekNumber}`,
      goalSummaryTh: 'สอบจับเวลาจริงเสมือนห้องสอบ ม.1 + วิเคราะห์กราฟกับคุณแม่',
      focusModuleIds: [m0.id, m1.id, m2.id, m3.id],
      tasks: [
        {
          id: `d${dayNumber}_t1`,
          titleTh: 'Warm-up เรียกสมาธิก่อนสอบจริง 15 นาที',
          detailTh: 'ทวนจุดที่มักพลาดแบบสะเพร่า 3 ข้อหลักก่อนเริ่มจับเวลา',
          minutes: 15,
          actionType: 'warmup',
          actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
        },
        {
          id: `d${dayNumber}_t2`,
          titleTh:
            weekNumber % 2 === 1
              ? 'ลงสนาม Mock Exam ห้อง Gifted วิทย์–คณิต (60 ข้อ · 90 นาที)'
              : 'ลงสนาม Mock Exam รร.สาธิตฯ ครบ 5 วิชา (50 ข้อ · 75 นาที)',
          detailTh: 'จำลองบรรยากาศห้องสอบจริง บริหารเวลาและตรวจทานก่อนกดส่ง',
          minutes: 80,
          actionType: 'mock',
          actionLabelTh: 'เข้าสนามสอบ Mock'
        },
        {
          id: `d${dayNumber}_t3`,
          titleTh: 'วิเคราะห์ผลคะแนน 5 วิชา & วางแผนซ่อมจุดอ่อนกับคุณแม่',
          detailTh: `สรุปผลสัปดาห์ที่ ${weekNumber} (${weekTheme}) และเช็กปลดล็อครางวัล!`,
          minutes: 25,
          actionType: 'analytics',
          actionLabelTh: 'ดูกราฟคะแนน'
        }
      ]
    };
  }

  const pairFirst = dayInWeek % 2 === 1 ? m0 : m2;
  const pairSecond = dayInWeek % 2 === 1 ? m1 : m3;
  const isHardFocus = weekNumber >= 23;

  return {
    titleTh: isHardFocus
      ? `ตะลุยโจทย์ยากจับเวลา: ${pairFirst.id} & ${pairSecond.id}`
      : `คลินิกซ่อมจุดอ่อน: ${pairFirst.id} & ${pairSecond.id}`,
    goalSummaryTh: isHardFocus
      ? `พิชิตระดับยาก (Hard) ของ ${pairFirst.id} และ ${pairSecond.id} เป้าหมาย ≥ 85%`
      : `อุดรอยรั่วทักษะย่อยที่ต่ำกว่า 80% ใน ${pairFirst.id} และ ${pairSecond.id}`,
    focusModuleIds: [pairFirst.id, pairSecond.id],
    tasks: [
      {
        id: `d${dayNumber}_t1`,
        titleTh: 'Warm-up เคลียร์คลินิกทวนซ้ำ 20 นาที',
        detailTh: 'ไล่ซ่อมข้อที่เคยผิดจากสนาม Mock และแบบฝึกก่อนหน้าให้หมด',
        minutes: 20,
        actionType: 'warmup',
        actionLabelTh: 'เปิดคลินิกทวนซ้ำ'
      },
      {
        id: `d${dayNumber}_t2`,
        titleTh: `${isHardFocus ? 'ตะลุยระดับยาก' : 'ซ่อมแบบทดสอบเข้มข้น'}: ${pairFirst.id} ${pairFirst.shortTitle}`,
        detailTh: 'ทำโจทย์ต่อเนื่องและจับเวลาเฉลี่ยไม่เกิน 1.5 นาที/ข้อ',
        minutes: 45,
        subjectId: pairFirst.subjectId,
        moduleId: pairFirst.id,
        actionType: isHardFocus ? 'exam_hard' : 'exam_medium',
        actionLabelTh: `ทำโจทย์ ${pairFirst.id}`
      },
      {
        id: `d${dayNumber}_t3`,
        titleTh: `${isHardFocus ? 'ตะลุยระดับยาก' : 'ซ่อมแบบทดสอบเข้มข้น'}: ${pairSecond.id} ${pairSecond.shortTitle}`,
        detailTh: 'ตรวจคำอธิบายละเอียดทุกข้อที่ลังเลหรือตอบผิด',
        minutes: 45,
        subjectId: pairSecond.subjectId,
        moduleId: pairSecond.id,
        actionType: isHardFocus ? 'exam_hard' : 'exam_medium',
        actionLabelTh: `ทำโจทย์ ${pairSecond.id}`
      },
      {
        id: `d${dayNumber}_t4`,
        titleTh: 'เช็กเรดาร์ความพร้อม & สะสม Streak',
        detailTh: 'ตรวจสอบว่าคะแนนความพร้อม Gifted / สาธิตฯ ขยับขึ้นเท่าไรแล้ว!',
        minutes: 10,
        actionType: 'analytics',
        actionLabelTh: 'ดูเรดาร์ความพร้อม'
      }
    ]
  };
}

export function buildJourneyDays(startDateIso: string): JourneyDayPlan[] {
  const days: JourneyDayPlan[] = [];
  for (let weekIdx = 0; weekIdx < STUDY_WEEKS.length; weekIdx++) {
    const weekPlan = STUDY_WEEKS[weekIdx];
    for (let dayInWeek = 1; dayInWeek <= 7; dayInWeek++) {
      const dayNumber = weekIdx * 7 + dayInWeek;
      const dateIso = addDaysIso(startDateIso, dayNumber - 1);
      const kingdomId = weekPlan.month;

      const built = weekPlan.isReviewSprint
        ? buildSprintWeekDay(dayNumber, weekPlan.week, dayInWeek, weekPlan.focusModules, weekPlan.themeTh)
        : buildRegularWeekDay(dayNumber, weekPlan.week, dayInWeek, weekPlan.focusModules, weekPlan.themeTh);

      days.push({
        dayNumber,
        weekNumber: weekPlan.week,
        monthNumber: weekPlan.month,
        kingdomId,
        dayInWeek,
        dateIso,
        shortDateTh: formatShortThaiDate(dateIso),
        titleTh: built.titleTh,
        goalSummaryTh: built.goalSummaryTh,
        primarySubjects: uniqueSubjects(built.focusModuleIds),
        focusModuleIds: built.focusModuleIds,
        tasks: built.tasks,
        milestoneId: MILESTONE_BY_DAY[dayNumber]?.id,
        isReviewSprint: Boolean(weekPlan.isReviewSprint)
      });
    }
  }
  return days;
}
