import type { ModuleContentPack } from '../../types';

export const E6_PACK: ModuleContentPack = {
  moduleId: 'E6',
  contentStatus: 'full_pilot',
  lessonCards: [
    {
      id: 'e6-c1',
      tag: 'Card 1/6 · Skimming vs Scanning',
      title: 'อ่านเร็วแต่แม่น! แยกให้ออกระหว่าง Skimming (หาใจความหลัก) กับ Scanning (สแกนหารายละเอียด)',
      body: 'เวลาเจอ Reading ยาวๆ ในห้องสอบ ม.1 ห้ามแปลทีละคำตั้งแต่ต้นจนจบ! ให้เลือกใช้เทคนิคอ่านให้ตรงกับคำถาม: ถ้าถามภาพรวมใช้ Skimming แต่ถ้าถามข้อมูลเฉพาะจุดใช้ Scanning จะประหยัดเวลาได้กว่าครึ่ง!',
      highlight:
        'Skimming (อ่านกวาดภาพรวม — 30 วินาทีแรก):\n• ใช้ตอบ: Main Idea, Best Title, Topic, What is the passage mainly about?\n• จุดทองที่ต้องโฟกัส: ชื่อเรื่อง (Title), ประโยคแรกของแต่ละย่อหน้า (Topic Sentence), ประโยคสรุปท้ายบทความ และคำที่ปรากฏซ้ำบ่อยๆ\nScanning (กวาดสายตาหาจุดเฉพาะ):\n• ใช้ตอบ: When, Where, Who, How many, According to the passage...\n• เทคนิค: อ่านโจทย์ก่อน วงคำสำคัญ (Keywords) เช่น ตัวเลข ปี พ.ศ./ค.ศ. ชื่อเฉพาะ ตัวพิมพ์ใหญ่ แล้วกวาดสายตาหาคำนั้นหรือคำพ้องความหมาย (Synonym) ในบทความทันที!',
      example: {
        prompt: 'Passage: "Honeybees play a vital role in nature. Every day, they fly from flower to flower to collect nectar, carrying pollen along the way. This pollination helps over 70% of the world\'s food crops grow." → Question: What is the main idea?',
        solution: 'ประโยคแรก (Topic Sentence) บอกภาพรวมไว้ชัดว่า "ผึ้งมีบทบาทสำคัญมากต่อธรรมชาติ" ส่วนประโยคถัดมาเป็นรายละเอียดสนับสนุน → Main Idea คือความสำคัญของผึ้งในการช่วยผสมเกสรพืชอาหาร!'
      },
      tip: 'ระวังตัวลวง Main Idea 2 แบบ: "แคบเกินไป" (พูดถึงแค่รายละเอียดย่อยจุดเดียว เช่น แค่เลข 70%) และ "กว้างเกินไป/นอกเรื่อง" (พูดครอบคลุมสัตว์ทุกชนิดในโลกทั้งที่บทความพูดแค่ผึ้ง)!'
    },
    {
      id: 'e6-c2',
      tag: 'Card 2/6 · Pronoun Reference Mastery',
      title: 'พิชิตคำถาม Pronoun Reference: "What does \'it / they / this\' refer to?" ไม่เคยพลาด!',
      body: 'ข้อสอบเข้า ม.1 แทบทุกสนามจะมีคำถามถามว่าคำสรรพนามในบทความ (it, they, them, their, this, those, which, one) แทนคำนามใด กฎเหล็กคือ "คำตอบเกือบ 100% อยู่ประโยคก่อนหน้า หรือหน้าคำนั้นในประโยคเดียวกัน!"',
      highlight:
        'สูตรเช็ก 3 ขั้นจับ Pronoun Reference:\n1) เช็กพจน์และชนิด (Number & Type): it/its/this = เอกพจน์สิ่งของหรือแนวคิด | he/she = คนเอกพจน์ | they/them/their/these/those = พหูพจน์ (คน สัตว์ หรือสิ่งของก็ได้!)\n2) ย้อนดูคำนามก่อนหน้า: อ่านย้อนขึ้นไป 1–2 ประโยค แล้ววงคำนามที่มีพจน์ตรงกัน\n3) แทนค่ากลับ (Plug-in Test): นำตัวเลือกไปแทนที่คำสรรพนามนั้นแล้วอ่านใหม่ทั้งประโยค ถ้าความหมายสมเหตุสมผลและสอดคล้องกับกริยา = ถูกแน่นอน!',
      example: {
        prompt: '"Sea turtles often mistake floating plastic bags for jellyfish. When they eat them, the plastic can block their stomachs." → What does "them" refer to?',
        solution: 'เช็กพจน์: they = sea turtles (ผู้กิน) ส่วน them = สิ่งที่ถูกกิน ซึ่งคือ "floating plastic bags" ลองแทนค่า: "When sea turtles eat floating plastic bags, the plastic can block their stomachs." เป๊ะมาก!'
      },
      tip: 'อย่าลืมเช็กคำว่า "this" หรือ "it" ที่บางครั้งไม่ได้แทนคำนามแค่คำเดียว แต่แทน "เหตุการณ์หรือทั้งประโยคก่อนหน้า" เช่น "Many trees were cut down. This caused severe flooding." (This = การตัดต้นไม้จำนวนมาก)'
    },
    {
      id: 'e6-c3',
      tag: 'Card 3/6 · Inference, Tone & Author\'s Purpose',
      title: 'อ่านระหว่างบรรทัด! จับทาง Inference, Tone และ Author\'s Purpose แบบมีหลักฐาน',
      body: 'โจทย์แนวสาธิตฯ และ Gifted ชอบถามสิ่งที่ "ไม่ได้เขียนตรงๆ" แต่ต้องสรุปจากเบาะแสในเรื่อง (Inference) รวมถึงถามเจตนา (Purpose) และน้ำเสียงผู้เขียน (Tone) หลักสำคัญคือต้องอิงหลักฐานในบทความเสมอ ห้ามคิดเองเออเองนอกเรื่อง!',
      highlight:
        '1) Inference (การอนุมาน): โจทย์มักใช้คำว่า imply, infer, suggest, conclude, probably → หาเบาะแส (Clues) ในเรื่อง + ความรู้พื้นฐานเล็กน้อย แล้วตัดช้อยส์ที่ "เกินจริง" หรือ "ขัดกับเนื้อเรื่อง"\n2) Author\'s Purpose (จุดประสงค์ผู้เขียน):\n   • to inform / explain (ให้ข้อมูล/อธิบายข้อเท็จจริง — บทความวิทยาศาสตร์ ข่าว)\n   • to persuade / encourage (ชักจูง/รณรงค์ — โฆษณา บทความอนุรักษ์สิ่งแวดล้อม)\n   • to entertain (ให้ความบันเทิง — นิทาน เรื่องสั้นตลก)\n   • to warn (ตักเตือนอันตราย — ประกาศเตือนภัย/สุขภาพ)\n3) Tone (น้ำเสียง): humorous (ขบขัน), informative/objective (เป็นกลางให้ข้อมูล), concerned/worried (กังวล), admiring/enthusiastic (ชื่นชม/ตื่นเต้น), critical (วิจารณ์)',
      example: {
        prompt: '"Maya checked her watch for the fifth time, tapped her foot nervously, and kept staring at the empty bus stop." → What can be inferred about Maya?',
        solution: 'เบาะแส: ดูนาฬิกาเป็นครั้งที่ 5 + เคาะเท้าอย่างกระวนกระวาย + จ้องป้ายรถเมล์ที่ว่างเปล่า → อนุมานได้ว่า Maya กำลังกังวลว่าจะไปสาย / รถเมล์มาช้า (She is worried about being late because the bus has not arrived.)'
      },
      tip: 'ถ้าบทความเล่าข้อมูลวิทยาศาสตร์เป็นกลาง มีตัวเลขและข้อเท็จจริงโดยไม่ใส่อารมณ์ Tone จะเป็น "informative / neutral / objective" และ Purpose จะเป็น "to inform" เสมอ!'
    },
    {
      id: 'e6-c4',
      tag: 'Card 4/6 · 3-Step Cloze Test Strategy',
      title: 'กลยุทธ์ทำ Cloze Test 3 ขั้น: เช็กบริบท → เช็กไวยากรณ์/ชนิดคำ → เช็กคำเชื่อม',
      body: 'Cloze Test คือการเติมคำลงในช่องว่างของบทความสั้นๆ ข้อสอบจะผสมทั้งคำศัพท์ (Vocabulary) ไวยากรณ์ (Grammar) และคำเชื่อม (Connectors) อยู่ในเรื่องเดียวกัน อย่าดูแค่คำหน้า-หลังช่องว่างคำเดียว ต้องอ่านครบทั้งประโยค!',
      highlight:
        'ขั้นตอนที่ 1 — เช็กบริบทและความหมาย (Context & Meaning):\n• อ่านประโยคก่อนหน้าและหลังช่องว่างเพื่อจับโทนเรื่อง (บวก/ลบ, เหตุ/ผล) และจับกลุ่มคำที่ใช้คู่กัน (Collocations เช่น make a decision, take care of, pay attention to)\nขั้นตอนที่ 2 — เช็กชนิดคำและไวยากรณ์ (Part of Speech & Grammar):\n• หลัง a/an/the/my + (adj.) + [Noun] | หลัง V.to be / linking verb + [Adj.] | ขยาย Verb/Adj. ใช้ [Adverb]\n• เช็ก Tense จากคำบอกเวลาในย่อหน้า (เช่น yesterday → V2, since 2020 → have/has + V3) และเช็ก Active vs Passive (be + V3)\nขั้นตอนที่ 3 — เช็กคำเชื่อม (Connectors / Transitions):\n• คล้อยตาม: and, also, moreover, in addition\n• ขัดแย้ง: but, however, although (+ S+V), despite (+ N/V-ing)\n• เหตุ–ผล: because (+ S+V), because of (+ N/V-ing), so, therefore, as a result',
      example: {
        prompt: '"The rain was very heavy; _______, the outdoor charity concert went on as planned." (Options: therefore / however / because / so)',
        solution: 'หน้าช่องว่าง: ฝนตกหนักมาก (แง่ลบ) | หลังช่องว่าง: คอนเสิร์ตกลางแจ้งยังจัดต่อตามแผน (ขัดแย้งกัน!) + มีเครื่องหมาย ; ___, → ต้องใช้คำเชื่อมขัดแย้ง "however"!'
      },
      tip: 'จำคู่กัดออกสอบทุกปี: Although / Because ตามด้วย "ประโยค (S + V)" แต่ Despite / In spite of / Because of ตามด้วย "คำนามหรือ V-ing" เท่านั้น!'
    },
    {
      id: 'e6-c5',
      tag: 'Card 5/6 · Top 7 Error Identification Traps',
      title: 'สแกน 7 จุดพลาดยอดฮิตใน Error Identification (จับผิดไวยากรณ์แบบมือโปร!)',
      body: 'โจทย์ Error Identification จะขีดเส้นใต้ (A) (B) (C) (D) แล้วให้หาจุดที่ผิด 1 จุด แทนที่จะเดาตามความรู้สึก ให้ไล่เช็กลิสต์ 7 จุดที่ข้อสอบสาธิตฯ และ Gifted นิยมวางกับดักมากที่สุด:',
      highlight:
        '1) Subject–Verb Agreement: ประธานเอกพจน์/พหูพจน์ต้องตรงกับกริยา! ระวังส่วนขยายคั่นกลาง (The list of items IS...), Each/Every/Everyone (+ V เอกพจน์), The number of (+ V เอกพจน์) vs A number of (+ V พหูพจน์), Neither A nor B (ผันตาม B)\n2) Tense & Time Markers: yesterday/ago/last → V2 | since/for → have/has+V3 | while → Past Cont. | เช็กการสอดคล้องของ Tense ทั้งประโยค\n3) Parallel Structure: คำเชื่อม and / or / but / both...and / not only...but also ต้องเชื่อมชนิดคำหรือรูปกริยาที่ "เท่ากัน" (เช่น swimming, reading, and painting)\n4) Part of Speech (Word Form): สลับ Adj. กับ Adv. (เช่น runs quick ❌ → quickly ✅), สลับ V. กับ N. (เช่น make a decide ❌ → decision ✅)\n5) Preposition & Article: interested IN, good AT, look forward to + V-ing, an hour / a university\n6) Pronoun Reference: สรรพนามต้องพจน์ตรงกับคำนามที่อ้างถึง (เช่น Every student must bring his or her / their book, ห้ามใช้ its กับคน)\n7) Countable vs Uncountable Nouns: information, advice, homework, furniture, equipment, news เป็นนามนับไม่ได้ (ห้ามเติม -s และใช้ much / little แทน many / few!)',
      example: {
        prompt: '(A) Neither the coach (B) nor the players (C) was ready for (D) the sudden rain.',
        solution: 'ตอบ (C) was → ต้องแก้เป็น "were"! เพราะโครงสร้าง Neither A nor B กริยาต้องผันตามประธานตัวหลัง (the players = พหูพจน์)'
      },
      tip: 'ถ้าเห็นคำว่า "information, advice, equipment, furniture, homework, luggage" ที่มี -s หรือนำหน้าด้วย "a / an / many" ในโจทย์ Error ID ให้สงสัยจุดนั้นเป็นอันดับแรกเลย!'
    },
    {
      id: 'e6-c6',
      tag: 'Card 6/6 · Time Management & Elimination Strategy',
      title: 'บริหารเวลาทำข้อสอบ Reading ยาวแนวสาธิตฯ/EP + เทคนิคตัดตัวเลือกสุดโต่ง',
      body: 'ในสนามสอบจริง วิชาภาษาอังกฤษมีเวลาเฉลี่ยเพียง 1–1.2 นาทีต่อข้อ! ถ้านั่งอ่าน Reading ยาวๆ รอบเดียวแบบไม่วางแผนจะทำไม่ทันแน่ มาใช้สูตรบริหารเวลาและตัดตัวเลือก (Elimination) แบบนักเรียนท็อป EP กัน:',
      highlight:
        'สูตรทำ Reading 4 ขั้นประหยัดเวลา:\n1) อ่านคำถามก่อนเสมอ (ยกเว้นยังไม่ต้องอ่านตัวเลือกยาวๆ) เพื่อรู้ว่าต้องล่าข้อมูลอะไรบ้าง\n2) อ่านบทความแบบ Skim ย่อหน้าละ 1 รอบ พร้อมขีดเส้นใต้คีย์เวิร์ด (ชื่อ วันเวลา ตัวเลข คำเชื่อมขัดแย้งอย่าง however/but)\n3) ทำข้อ Detail & Reference & Vocab-in-Context ก่อน (หาคำตอบได้ไว) แล้วค่อยปิดท้ายด้วยข้อ Main Idea / Title / Purpose (เพราะตอนนั้นเราเข้าใจเรื่องครบแล้ว!)\n4) เทคนิคตัดช้อยส์ (Elimination): ระวังคำสุดโต่ง (Extreme Words) เช่น always, never, only, all, none, impossible, must — หากในบทความใช้คำว่า often, some, may, usually ตัวเลือกสุดโต่งมักเป็นตัวลวง!',
      example: {
        prompt: 'Passage: "Some penguins can swim at speeds of up to 35 km/h to escape predators." → Option A: "All penguins always swim at 35 km/h." vs Option B: "Certain penguins are able to swim quite fast to avoid danger."',
        solution: 'ตัด Option A ทันทีเพราะใช้คำสุดโต่ง "All" และ "always" ซึ่งเกินความจริงจากคำว่า "Some" และ "up to" → ตอบ Option B ซึ่งเป็นการถอดความ (Paraphrase) ที่ถูกต้อง!'
      },
      tip: 'คำตอบ Reading ที่ถูกต้องในข้อสอบสาธิตฯ/Gifted มักไม่ก๊อปปี้คำเดิมเป๊ะๆ แต่มักใช้ "การถอดความ (Paraphrase)" เช่น escape predators = avoid danger, very cheap = affordable!'
    }
  ],
  games: {
    stage1Swipe: {
      title: 'ด่าน 1: Swipe Reading & Error ID — ใช่หรือมั่ว?',
      subtitle: 'ปัดขวาถ้าหลักการอ่าน/ไวยากรณ์ถูกต้อง ปัดซ้ายถ้าเป็นกับดักหลอกในห้องสอบ!',
      items: [
        {
          id: 'e6-sw1',
          statement: 'เทคนิค Skimming คือการอ่านกวาดสายตาอย่างรวดเร็วเพื่อจับใจความสำคัญ (Main Idea) โดยเน้นประโยคแรกและประโยคสรุปของย่อหน้า',
          isTrue: true,
          explanation: 'ถูกต้อง! Skimming ใช้จับภาพรวม/Main Idea/Best Title ส่วน Scanning ใช้กวาดหาข้อมูลเฉพาะจุด เช่น ตัวเลข ชื่อ หรือวันที่'
        },
        {
          id: 'e6-sw2',
          statement: 'เมื่อเจอคำถาม Pronoun Reference เช่น "What does \'they\' refer to?" ควรเดาจากประโยคสุดท้ายของบทความเท่านั้น',
          isTrue: false,
          explanation: 'ผิด! คำนามที่ Pronoun อ้างถึงมักอยู่ในประโยคก่อนหน้า หรือก่อนคำสรรพนามนั้นในประโยคเดียวกัน และต้องเช็กพจน์ (เอกพจน์/พหูพจน์) ให้ตรงกัน'
        },
        {
          id: 'e6-sw3',
          statement: 'คำนามนับไม่ได้อย่าง information, advice, homework และ furniture ห้ามเติม -s และใช้กริยาเอกพจน์เสมอ',
          isTrue: true,
          explanation: 'ถูกต้อง! นามนับไม่ได้เหล่านี้ไม่มีรูปพหูพจน์ ห้ามเติม -s ห้ามใช้ a/an หรือ many นำหน้า และใช้กับกริยาเอกพจน์ เช่น "The information is useful."'
        },
        {
          id: 'e6-sw4',
          statement: 'คำเชื่อม "Because of" และ "Despite" ต้องตามด้วยประโยคสมบูรณ์ (Subject + Verb) เสมอ',
          isTrue: false,
          explanation: 'ผิด! "Because of" และ "Despite" เป็นบุพบท (Preposition) ต้องตามด้วยคำนาม วลีนาม หรือ V-ing เท่านั้น ส่วน "Because" และ "Although" จึงจะตามด้วย S + V'
        },
        {
          id: 'e6-sw5',
          statement: 'ในโครงสร้าง Parallel Structure เช่น "She likes reading, painting, and to swim." จุดที่ผิดคือ "to swim" ควรแก้เป็น "swimming"',
          isTrue: true,
          explanation: 'ถูกต้อง! คำเชื่อม and ต้องเชื่อมโครงสร้างที่ขนานกัน เมื่อข้างหน้าเป็น V-ing (reading, painting) ตัวสุดท้ายก็ต้องเป็น V-ing (swimming)'
        },
        {
          id: 'e6-sw6',
          statement: 'ในข้อสอบ Reading Comprehension ตัวเลือกที่มีคำว่า "always", "never" หรือ "only" มักจะเป็นคำตอบที่ถูกต้องเสมอ',
          isTrue: false,
          explanation: 'ผิด! คำสุดโต่ง (Extreme Words) อย่าง always, never, all, only มักเป็นตัวลวง เพราะบทความวิชาการมักกล่าวอย่างระมัดระวังด้วยคำว่า some, often, usually หรือ may'
        },
        {
          id: 'e6-sw7',
          statement: 'โครงสร้าง "The number of students..." ใช้กริยาเอกพจน์ (is/was) แต่ "A number of students..." ใช้กริยาพหูพจน์ (are/were)',
          isTrue: true,
          explanation: 'ถูกต้อง! "The number of + N พหูพจน์" เน้นคำว่า "จำนวน" (เอกพจน์) จึงใช้ V เอกพจน์ ส่วน "A number of" แปลว่า "มากมาย/หลาย" (เหมือน many) จึงใช้ V พหูพจน์'
        },
        {
          id: 'e6-sw8',
          statement: 'การตอบคำถาม Inference (การอนุมาน) เราสามารถใช้จินตนาการส่วนตัวเพิ่มเติมข้อมูลที่ไม่มีเบาะแสใดๆ ในบทความได้เลย',
          isTrue: false,
          explanation: 'ผิด! การอนุมานที่ดีต้องอ้างอิงเบาะแส (Clues) ที่มีอยู่ในบทความจริงเท่านั้น ห้ามคิดเกินเลยหรือขัดแย้งกับข้อมูลที่ผู้เขียนให้ไว้'
        }
      ]
    },
    stage2Match: {
      title: 'ด่าน 2: Speed Match จับคู่สกิล Reading & Error ID ให้เป๊ะ!',
      subtitle: 'จับคู่ประเภทคำถาม/กับดักไวยากรณ์ กับวิธีพิชิตที่ถูกต้อง',
      pairs: [
        { id: 'e6-m1', left: 'Scanning', right: 'กวาดสายตาหาตัวเลข วันที่ ชื่อเฉพาะ หรือรายละเอียดตรงจุด' },
        { id: 'e6-m2', left: 'Main Idea / Best Title', right: 'ดู Topic Sentence ประโยคสรุป และคำที่ย้ำซ้ำทั้งบทความ' },
        { id: 'e6-m3', left: 'Author\'s Purpose: To persuade', right: 'ชักจูง โน้มน้าว หรือรณรงค์ให้ผู้อ่านทำบางสิ่ง' },
        { id: 'e6-m4', left: 'Neither A nor B + Verb', right: 'ผันกริยาให้ตรงกับประธานตัวหลัง (B)' },
        { id: 'e6-m5', left: 'Despite / In spite of', right: 'ตามด้วยคำนาม (Noun) หรือ V-ing แสดงความขัดแย้ง' },
        { id: 'e6-m6', left: 'Pronoun Reference', right: 'ย้อนหาคำนามก่อนหน้าที่พจน์ตรงกันแล้วลองแทนค่ากลับ' }
      ]
    },
    stage3Steps: {
      title: 'ด่าน 3: เรียง 4 ขั้นตอนพิชิตข้อสอบ Cloze Test & Error Check',
      subtitle: 'ฝึกสแกนโจทย์อย่างเป็นระบบเพื่อลดความสะเพร่าในห้องสอบสาธิตฯ และ EP',
      items: [
        {
          id: 'e6-st1',
          prompt: 'เรียงลำดับ 4 ขั้นตอนการทำข้อสอบ Cloze Test ให้ได้คะแนนเต็มทั้งคำศัพท์และไวยากรณ์',
          stepsInOrder: [
            'อ่านกวาดทั้งย่อหน้าอย่างเร็ว 1 รอบ เพื่อเข้าใจหัวเรื่อง น้ำเสียง และ Tense หลักของบทความ',
            'อ่านประโยคที่มีช่องว่างให้ครบตั้งแต่ต้นจนจบประโยค พร้อมดูประโยคก่อนหน้าและถัดไปเพื่อจับบริบท',
            'วิเคราะห์ตำแหน่งช่องว่างว่าต้องการชนิดคำใด (Noun/Verb/Adj./Adv.) หรือคำเชื่อมแบบคล้อยตาม/ขัดแย้ง/เหตุผล',
            'นำตัวเลือกที่เลือกไปแทนค่าแล้วอ่านทวนทั้งประโยค เพื่อเช็ก S-V Agreement, Tense และความลื่นไหลของความหมาย'
          ],
          explanation: 'การอ่านภาพรวมก่อน → เช็กบริบท → เช็กชนิดคำ/ไวยากรณ์ → แทนค่าอ่านทวน ช่วยกันพลาดทั้งข้อคำศัพท์และข้อไวยากรณ์ได้อย่างเด็ดขาด!'
        }
      ]
    },
    stage4Trap: {
      title: 'ด่าน 4: จับโป๊ะกับดัก Reading & Error Identification!',
      subtitle: 'มองให้ออกว่านักเรียนในสถานการณ์ต่อไปนี้หลงกลกับดักข้อสอบตรงไหน',
      items: [
        {
          id: 'e6-tr1',
          scenario: 'ประโยค Error ID: "(A) Everyone in the science clubs (B) have to submit (C) their project report (D) before Friday."',
          flawedClaim: 'นักเรียนคิดว่า "have" ในข้อ (B) ถูกต้องแล้ว เพราะคำที่อยู่ข้างหน้าคือ "clubs" ซึ่งเป็นพหูพจน์',
          options: [
            'นักเรียนคิดถูกแล้ว เพราะ clubs เติม s กริยาจึงต้องเป็น have',
            'ผิด! ประธานที่แท้จริงคือ "Everyone" (เอกพจน์) ส่วน "in the science clubs" เป็นแค่วลีขยาย ดังนั้น (B) have ต้องแก้เป็น "has"',
            'ผิดเฉพาะข้อ (D) ต้องแก้ before Friday เป็น on Friday',
            'ผิดเฉพาะข้อ (A) ต้องแก้ clubs เป็น club'
          ],
          correctIndex: 1,
          explanation: 'กับดัก S-V Agreement สุดฮิต! ประธานหลักคือ "Everyone" (เอกพจน์เสมอ) ไม่ใช่ "clubs" ที่อยู่ในบุพบทวลี "in the science clubs" ดังนั้นต้องใช้กริยาเอกพจน์ "has to submit"!'
        },
        {
          id: 'e6-tr2',
          scenario: 'บทความ: "Although the ancient bridge was built over 300 years ago, it still carries thousands of walkers daily. Engineers inspect it every month to keep it safe."\nคำถาม: What is the best title for this passage?',
          flawedClaim: 'นักเรียนเลือกหัวข้อ "Monthly Inspections by Engineers" เพราะมีคำนี้ปรากฏอยู่ในประโยคที่สองเป๊ะๆ',
          options: [
            'ถูกต้อง เพราะหัวข้อที่ดีต้องคัดลอกคำจากประโยคสุดท้ายมาตรงๆ',
            'ผิด! ตัวเลือกนั้น "แคบเกินไป" (พูดแค่ส่วนย่อย) หัวข้อที่ดีควรครอบคลุมภาพรวมทั้งเรื่อง เช่น "A Strong Ancient Bridge Still in Use"',
            'ผิดเพราะบทความนี้พูดถึงการสร้างสะพานใหม่ในปัจจุบัน',
            'ผิดเพราะ Engineers inspect every year ไม่ใช่ every month'
          ],
          correctIndex: 1,
          explanation: 'กับดัก Main Idea / Best Title แบบ "แคบเกินไป (Too Narrow)"! การตรวจเช็กทุกเดือนเป็นเพียงรายละเอียดสนับสนุนว่าทำไมสะพานเก่าแก่ 300 ปียังใช้งานได้ดีอยู่จนถึงปัจจุบัน'
        },
        {
          id: 'e6-tr3',
          scenario: 'ประโยค Error ID: "(A) Because the heavy traffic (B) on Sukhumvit Road, our school bus (C) arrived twenty minutes (D) late this morning."',
          flawedClaim: 'นักเรียนเลือกตอบ (D) late เพราะคิดว่าควรแก้เป็น "lately" เพื่อให้เป็น Adverb ขยายคำว่า arrived',
          options: [
            'ถูกต้อง เพราะ lately แปลว่า สาย เหมือนกับ late',
            'ผิดเฉพาะ (C) arrived ต้องแก้เป็น was arriving',
            'ผิด! (A) "Because" ต้องแก้เป็น "Because of" เพราะตามด้วยวลีนาม (the heavy traffic) ไม่มีกริยา ส่วน "late" เป็น Adverb ได้อยู่แล้ว (lately แปลว่า เมื่อเร็วๆ นี้!)',
            'ผิดเฉพาะ (B) on ต้องแก้เป็น at'
          ],
          correctIndex: 2,
          explanation: 'กับดักซ้อน 2 ชั้น! 1) "the heavy traffic" เป็นนามวลี ไม่มี Verb จึงต้องใช้ "Because of" (ไม่ใช่ Because) 2) "late" ทำหน้าที่ได้ทั้ง Adj. และ Adv. (arrived late = มาสาย) ส่วน "lately" แปลว่า ช่วงนี้/เมื่อเร็วๆ นี้!'
        }
      ]
    },
    stage5Boss: {
      title: 'ด่าน 5: Boss Battle — Grandmaster of Reading & Error Check',
      subtitle: 'พิชิตบอสทั้ง 5 ข้อ (Reading, Reference, Inference, Cloze, Error ID) เพื่อปลดล็อคคลังข้อสอบ E6 ครบ 150 ข้อ!',
      bossName: 'Passage Guardian',
      questions: [
        {
          id: 'e6-b1',
          prompt: 'Read the passage:\n"Bamboo is one of the fastest-growing plants on Earth. Some species can grow nearly one meter in a single day. Because it is lightweight yet surprisingly strong, people across Asia use it to build houses, bridges, and even bicycles."\nWhat is the main idea of this passage?',
          options: [
            'Bamboo can only grow in cold regions of Asia.',
            'Bamboo is a fast-growing and strong plant with many practical uses.',
            'Building bicycles from bamboo is cheaper than building bridges.',
            'All plants in Asia grow one meter every day.'
          ],
          correctIndex: 1,
          explanation: 'บทความกล่าวถึงคุณสมบัติเด่นของไม้ไผ่ (โตเร็วมาก + เบาแต่แข็งแรง) และการนำไปใช้ประโยชน์หลากหลาย (บ้าน สะพาน จักรยาน) ตัวเลือกที่ 2 ครอบคลุมใจความหลักทั้งหมดโดยไม่สุดโต่งหรือแคบเกินไป'
        },
        {
          id: 'e6-b2',
          prompt: 'Read the excerpt:\n"During winter, Arctic foxes grow thick white fur. This helps them blend in with the snow so that hungry polar bears cannot spot them easily."\nWhat does the word "This" refer to?',
          options: [
            'Hungry polar bears',
            'The winter season',
            'Growing thick white fur',
            'Spotting foxes in the snow'
          ],
          correctIndex: 2,
          explanation: 'ย้อนดูประโยคก่อนหน้า: "Arctic foxes grow thick white fur." สิ่งที่ช่วยให้จิ้งจอกอาร์กติกพรางตัวกลมกลืนกับหิมะได้คือ "การมีขนสีขาวหนาขึ้น" (Growing thick white fur)'
        },
        {
          id: 'e6-b3',
          prompt: 'Read the short passage:\n"When Leo opened his report card, he let out a huge sigh of relief and immediately ran to call his grandfather. For the past two months, Leo had stayed up late studying math every single night."\nWhat can we infer about Leo?',
          options: [
            'He failed his math exam and felt disappointed.',
            'He forgot to study for his math test.',
            'He got a good grade in math and was happy to share the news.',
            'His grandfather is a strict math teacher at his school.'
          ],
          correctIndex: 2,
          explanation: 'เบาะแส: ถอนหายใจอย่างโล่งอก ("sigh of relief") + รีบวิ่งไปโทรหาคุณปู่ทันที หลังจากตั้งใจอ่านคณิตศาสตร์หนักมา 2 เดือน → อนุมานได้ว่าผลสอบคณิตศาสตร์ออกมาดีและเขาดีใจอยากบอกข่าวดี'
        },
        {
          id: 'e6-b4',
          prompt: 'Cloze Test:\n"The robotics team practiced for weeks; _______, their robot stopped moving just before the final round, so they had to fix it quickly."',
          options: ['however', 'therefore', 'for example', 'in addition'],
          correctIndex: 0,
          explanation: 'ฝึกซ้อมมาหลายสัปดาห์ (ควรจะราบรื่น) แต่หุ่นยนต์กลับหยุดเดินก่อนรอบชิงชนะเลิศ (ขัดแย้งกัน!) และอยู่ระหว่างเครื่องหมาย ; กับ , จึงต้องใช้ "however" (อย่างไรก็ตาม)'
        },
        {
          id: 'e6-b5',
          prompt: 'Error Identification — Choose the underlined part that contains a grammatical error:\n"(A) The number of tourists (B) who visit Chiang Mai in December (C) have increased sharply (D) over the past five years."',
          options: [
            '(A) The number of tourists',
            '(B) who visit Chiang Mai in December',
            '(C) have increased sharply',
            '(D) over the past five years'
          ],
          correctIndex: 2,
          explanation: 'ตอบ (C)! โครงสร้าง "The number of + นามพหูพจน์" ถือว่าประธานคือ "The number" (เอกพจน์) ดังนั้นกริยาหลักต้องเป็นเอกพจน์ "has increased sharply" (ไม่ใช่ have increased)'
        }
      ]
    }
  },
  questions: {
    easy: [
      {
        id: 'E6-E-01',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"My name is Mali, and I live near a quiet park in Chiang Mai. Every Saturday morning, my father and I ride our bicycles around the lake for forty minutes. Afterwards, we always buy fresh soy milk from a small stall near the gate."\nWhat do Mali and her father do every Saturday morning?',
        options: [
          'They swim in the lake for forty minutes.',
          'They ride bicycles around the lake and buy soy milk.',
          'They sell fresh soy milk at a small stall.',
          'They walk their dog in the park.'
        ],
        correctIndex: 1,
        explanation:
          'สแกนหาคำว่า "Every Saturday morning" ในบทความ พบว่าทั้งคู่ปั่นจักรยานรอบทะเลสาบ 40 นาที แล้วแวะซื้อน้ำเต้าหู้สด ("ride our bicycles around the lake... buy fresh soy milk")'
      },
      {
        id: 'E6-E-02',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Namo bought a new sketchbook yesterday. He loves drawing comic characters in it during his lunch break at school."\nWhat does the word "it" refer to?',
        options: [
          'His lunch break',
          'A comic character',
          'His new sketchbook',
          'His school'
        ],
        correctIndex: 2,
        explanation:
          'ย้อนดูประโยคก่อนหน้า คำนามเอกพจน์ที่เป็นสิ่งของคือ "a new sketchbook" ลองแทนค่า: "drawing comic characters in his new sketchbook" ได้ความหมายสมบูรณ์'
      },
      {
        id: 'E6-E-03',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"Elephants are the largest land animals in the world. They have long trunks _______ help them pick up food and drink water."',
        options: ['who', 'which', 'where', 'when'],
        correctIndex: 1,
        explanation:
          'คำนามข้างหน้าคือ "long trunks" (งวงยาว — สิ่งของ/อวัยวะ ไม่ใช่คน) และตามด้วยกริยา "help" จึงต้องใช้ Relative Pronoun "which" (ซึ่ง)'
      },
      {
        id: 'E6-E-04',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the notice:\n"School Library Notice: The library is open Monday to Friday from 7:30 a.m. to 4:30 p.m. Students may borrow up to three books for seven days. Please return books on time."\nHow many books can a student borrow at one time?',
        options: ['Up to three books', 'Up to five books', 'Up to seven books', 'Only one book'],
        correctIndex: 0,
        explanation:
          'สแกนหาตัวเลขหลังคำว่า "borrow" พบข้อความ "borrow up to three books" แปลว่ายืมได้สูงสุด 3 เล่ม (ส่วนเลข 7 คือจำนวนวัน)'
      },
      {
        id: 'E6-E-05',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Pim put on her raincoat and grabbed her yellow umbrella before opening the front door. Outside, dark clouds covered the sky and water splashed onto the window."\nWhat is the weather like outside?',
        options: [
          'It is hot and sunny.',
          'It is snowy and freezing.',
          'It is dry and dusty.',
          'It is raining heavily.'
        ],
        correctIndex: 3,
        explanation:
          'เบาะแส: สวมเสื้อกันฝน + หยิบร่ม + เมฆดำปกคลุม + น้ำกระเซ็นโดนหน้าต่าง → อนุมานได้ว่าข้างนอกฝนกำลังตกหนัก (It is raining heavily.)'
      },
      {
        id: 'E6-E-06',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) My younger sister (B) go to (C) dance class (D) every Sunday."',
        options: [
          '(A) My younger sister',
          '(B) go to',
          '(C) dance class',
          '(D) every Sunday'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! ประธานคือ "My younger sister" (เอกพจน์) และมีคำบอกเวลา "every Sunday" (Present Simple) กริยาจึงต้องเติม -es เป็น "goes to"'
      },
      {
        id: 'E6-E-07',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Eating a healthy breakfast gives students energy for the morning. Foods like eggs, fruit, and whole-grain toast help the brain stay active. Students who eat breakfast often concentrate better in class."\nWhat is the main idea of this passage?',
        options: [
          'Whole-grain toast tastes better than fruit.',
          'Students should never eat lunch at school.',
          'Eating a healthy breakfast helps students learn and feel energetic.',
          'Eggs are the only good food for breakfast.'
        ],
        correctIndex: 2,
        explanation:
          'ประโยคแรก (Topic Sentence) และประโยคสรุปล้วนเน้นประโยชน์ของการกินอาหารเช้าที่มีประโยชน์ว่าช่วยให้มีพลังและมีสมาธิเรียนดีขึ้น'
      },
      {
        id: 'E6-E-08',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"My grandparents grow mangoes and bananas in their backyard. Every summer, they share them with all the neighbors on our street."\nWhat does the word "them" refer to?',
        options: [
          'The neighbors',
          'Mangoes and bananas',
          'My grandparents',
          'The streets'
        ],
        correctIndex: 1,
        explanation:
          'ในประโยค "they share them with all the neighbors" คำว่า they = grandparents และสิ่งที่นำไปแบ่งปันให้เพื่อนบ้านคือ "mangoes and bananas" (พหูพจน์)'
      },
      {
        id: 'E6-E-09',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"Last weekend, our class visited the Science Museum. We _______ many interesting models of planets and rockets there."',
        options: ['saw', 'see', 'seeing', 'are seeing'],
        correctIndex: 0,
        explanation:
          'มีคำบอกเวลาอดีต "Last weekend" และประโยคแรกใช้ Past Simple ("visited") ดังนั้นช่องว่างจึงต้องใช้กริยาช่อง 2 "saw"'
      },
      {
        id: 'E6-E-10',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the email:\n"Hi Rose, Our English club meeting has been moved from Room 204 to the Music Hall on the third floor. Please bring your notebook and a blue pen. See you at 3:30 p.m.! — Mint"\nWhere will the English club meeting take place?',
        options: [
          'In Room 204',
          'In the library',
          'On the first floor',
          'In the Music Hall'
        ],
        correctIndex: 3,
        explanation:
          'อีเมลแจ้งชัดเจนว่าย้ายจากห้อง 204 ไปที่ "the Music Hall on the third floor" (ระวังตัวลวง Room 204 ซึ่งเป็นสถานที่เดิมก่อนย้าย)'
      },
      {
        id: 'E6-E-11',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"Ken yawned three times during the movie and rested his head on the sofa cushion. Before the ending credits even started, his eyes were completely shut."\nWhat can we infer about Ken?',
        options: [
          'He fell asleep because he was very tired.',
          'He hated the sofa cushion.',
          'He wanted to watch another movie right away.',
          'He was afraid of the ending credits.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: หาว 3 ครั้ง + เอนหัวลงบนหมอนอิง + หลับตาสนิทก่อนหนังจบ → อนุมานได้ว่าเคนเหนื่อย/ง่วงมากจนเผลอหลับไป'
      },
      {
        id: 'E6-E-12',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Yesterday evening, Ton (B) buys two tickets (C) for the school concert (D) with his allowance."',
        options: [
          '(A) Yesterday evening',
          '(B) buys two tickets',
          '(C) for the school concert',
          '(D) with his allowance'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! มีคำบอกเวลาอดีตชัดเจนคือ "Yesterday evening" ดังนั้นกริยาต้องเป็น Past Simple (V2) → แก้ "buys" เป็น "bought"'
      },
      {
        id: 'E6-E-13',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Cacti are amazing desert plants. Instead of wide leaves, they have sharp spines that stop water from escaping. Their thick green stems store water for months without rain."\nWhat is the best title for this passage?',
        options: [
          'How to Water Garden Flowers',
          'Animals Living in the Desert',
          'How Cacti Survive in the Desert',
          'Why Rain Falls in the Forest'
        ],
        correctIndex: 2,
        explanation:
          'ทั้งย่อหน้าอธิบายวิธีปรับตัวของต้นกระบองเพชร (Cacti) เพื่ออยู่รอดในทะเลทราย (มีหนามลดการคายน้ำ + ลำต้นอวบเก็บน้ำได้นาน)'
      },
      {
        id: 'E6-E-14',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Dolphins live together in groups called pods. They communicate with each other using clicks and whistles."\nWhat does the word "They" refer to?',
        options: ['Clicks', 'Whistles', 'Oceans', 'Dolphins'],
        correctIndex: 3,
        explanation:
          'ย้อนดูประธานของประโยคแรกคือ "Dolphins" (พหูพจน์) ซึ่งสื่อสารกันเองด้วยเสียงคลิกและเสียงผิวปาก → They = Dolphins'
      },
      {
        id: 'E6-E-15',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"I wanted to play badminton outside, _______ it was too windy to hit the shuttlecock properly."',
        options: ['so', 'but', 'or', 'because'],
        correctIndex: 1,
        explanation:
          'ประโยคหน้า: อยากตีแบดมินตันข้างนอก | ประโยคหลัง: ลมแรงเกินไปจนตีลูกขนไก่ไม่ได้ → ความหมายขัดแย้งกัน จึงใช้คำเชื่อม "but"'
      },
      {
        id: 'E6-E-16',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"The Bangkok Children\'s Discovery Museum is closed every Monday. From Tuesday to Sunday, families can visit from 10:00 a.m. to 4:00 p.m. Admission is completely free for all visitors."\nOn which day can you NOT visit this museum?',
        options: ['Monday', 'Tuesday', 'Saturday', 'Sunday'],
        correctIndex: 0,
        explanation:
          'ประโยคแรกระบุชัดเจนว่า "is closed every Monday" (ปิดทำการทุกวันจันทร์) ดังนั้นวันจันทร์จึงไม่สามารถเข้าชมได้'
      },
      {
        id: 'E6-E-17',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"After the final whistle blew, the red team players hugged one another and lifted their captain into the air while their fans cheered loudly."\nWhat probably just happened?',
        options: [
          'The game was canceled due to rain.',
          'The captain was injured during the match.',
          'The red team won the match.',
          'The fans were angry at the referee.'
        ],
        correctIndex: 2,
        explanation:
          'เบาะแส: เสียงนกหวีดหมดเวลาดัง + นักกีฬาทีมสีแดงกอดกันและยกกัปตันขึ้นฉลอง + แฟนบอลเชียร์สนั่น → อนุมานได้ว่าทีมสีแดงชนะการแข่งขัน'
      },
      {
        id: 'E6-E-18',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) There is (B) many colorful fish (C) swimming inside (D) the big glass tank."',
        options: [
          '(A) There is',
          '(B) many colorful fish',
          '(C) swimming inside',
          '(D) the big glass tank'
        ],
        correctIndex: 0,
        explanation:
          'ตอบ (A)! คำนามหลังโครงสร้าง There is/are คือ "many colorful fish" (ปลาหลายตัว — พหูพจน์ เพราะมีคำว่า many) จึงต้องแก้ "There is" เป็น "There are"'
      },
      {
        id: 'E6-E-19',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Recycling paper helps save thousands of trees every year. It also uses less water and electricity than making brand-new paper from wood. By putting old newspapers into recycling bins, everyone can protect the planet."\nWhat is this passage mainly about?',
        options: [
          'How to write a newspaper article',
          'Why trees grow faster in summer',
          'Where to buy new notebooks',
          'The benefits of recycling paper'
        ],
        correctIndex: 3,
        explanation:
          'ทั้ง 3 ประโยคกล่าวถึงประโยชน์ของการรีไซเคิลกระดาษ (ช่วยประหยัดต้นไม้ น้ำ และไฟฟ้า และช่วยปกป้องโลก) → The benefits of recycling paper'
      },
      {
        id: 'E6-E-20',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Ms. Suda is our art teacher. She always displays our best paintings on the hallway wall so that every student can admire them."\nWhat does the word "She" refer to?',
        options: [
          'Every student',
          'The hallway wall',
          'The best painting',
          'Ms. Suda'
        ],
        correctIndex: 3,
        explanation:
          'สรรพนาม "She" แทนบุคคลเพศหญิงเอกพจน์ในประโยคก่อนหน้า ซึ่งคือคุณครูสอนศิลปะ "Ms. Suda"'
      },
      {
        id: 'E6-E-21',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"Every morning, Mr. Chai drinks a cup of hot coffee _______ he reads the daily newspaper at the kitchen table."',
        options: ['during', 'from', 'between', 'while'],
        correctIndex: 3,
        explanation:
          'หลังช่องว่างเป็นประโยคสมบูรณ์ ("he reads the daily newspaper") จึงต้องใช้คำสันธาน "while" (ขณะที่) ส่วน during เป็นบุพบทต้องตามด้วยคำนามเท่านั้น'
      },
      {
        id: 'E6-E-22',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the schedule:\n"Saturday Zoo Shows: 10:30 a.m. — Elephant Painting | 1:00 p.m. — Sea Lion Splash | 3:15 p.m. — Bird Flight Show. Visitors should arrive 15 minutes early for good seats."\nAt what time does the Sea Lion Splash show begin?',
        options: ['10:30 a.m.', '12:45 p.m.', '1:00 p.m.', '3:15 p.m.'],
        correctIndex: 2,
        explanation:
          'สแกนหาคำว่า "Sea Lion Splash" ในตาราง ระบุเวลาเริ่มแสดงชัดเจนคือ "1:00 p.m."'
      },
      {
        id: 'E6-E-23',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"Ploy looked at the menu, saw the tiny chili pepper icons beside the papaya salad, and quickly ordered plain fried rice instead."\nWhy did Ploy order plain fried rice?',
        options: [
          'She probably does not like spicy food.',
          'Fried rice was the cheapest dish.',
          'The restaurant was out of papaya salad.',
          'She was allergic to rice.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: พลอยเห็นสัญลักษณ์พริกข้างเมนูส้มตำแล้วรีบเปลี่ยนไปสั่งข้าวผัดธรรมดาแทน → อนุมานได้ว่าพลอยน่าจะไม่ชอบกินอาหารเผ็ด'
      },
      {
        id: 'E6-E-24',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) My older brother (B) is very good (C) in playing (D) the acoustic guitar."',
        options: [
          '(A) My older brother',
          '(B) is very good',
          '(C) in playing',
          '(D) the acoustic guitar'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! สำนวน "เก่งในด้าน..." ในภาษาอังกฤษต้องใช้บุพบท "at" → "good at + V-ing / Noun" (แก้ in playing เป็น at playing)'
      },
      {
        id: 'E6-E-25',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Washing your hands with soap for at least 20 seconds removes harmful germs. You should always wash them before eating and after using the restroom. This simple habit helps prevent colds and stomachaches."\nWhat is the main purpose of this passage?',
        options: [
          'To explain why handwashing is important for health',
          'To sell expensive liquid soap',
          'To describe how to cook clean food',
          'To warn people not to use public restrooms'
        ],
        correctIndex: 0,
        explanation:
          'ผู้เขียนอธิบายประโยชน์และวิธีล้างมือให้สะอาดเพื่อป้องกันไข้หวัดและปวดท้อง → จุดประสงค์คืออธิบายความสำคัญของการล้างมือเพื่อสุขภาพ'
      },
      {
        id: 'E6-E-26',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Tom forgot to lock the back gate last night. Because of this, his puppy ran out into the neighbor\'s flower garden."\nWhat does the word "this" refer to?',
        options: [
          'The neighbor\'s flower garden',
          'His playful puppy',
          'The back gate',
          'Forgetting to lock the back gate'
        ],
        correctIndex: 3,
        explanation:
          'คำว่า "this" ใน "Because of this" แทนเหตุการณ์ทั้งหมดในประโยคก่อนหน้า คือการที่ทอมลืมล็อกประตูหลังบ้าน (Forgetting to lock the back gate)'
      },
      {
        id: 'E6-E-27',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"Jane stayed home from school yesterday _______ she had a high fever and a sore throat."',
        options: ['because', 'but', 'or', 'so'],
        correctIndex: 0,
        explanation:
          'หน้าช่องว่างเป็นผล (หยุดเรียนอยู่บ้าน) หลังช่องว่างเป็นเหตุ (มีไข้สูงและเจ็บคอ) และเป็นประโยคสมบูรณ์ → ใช้ "because"'
      },
      {
        id: 'E6-E-28',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Chameleons are famous lizards that can change the color of their skin. They also have long sticky tongues to catch insects and eyes that can move in two different directions at the same time."\nAccording to the passage, how do chameleons catch insects?',
        options: [
          'By running faster than birds',
          'By jumping into rivers',
          'By hiding inside deep caves',
          'By using their long sticky tongues'
        ],
        correctIndex: 3,
        explanation:
          'สแกนหาคำว่า "catch insects" ในประโยคที่สอง พบข้อความ "have long sticky tongues to catch insects" (ใช้ลิ้นยาวเหนียวจับแมลง)'
      },
      {
        id: 'E6-E-29',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"Waiter: \'Here is your bill, sir.\' Mr. Win patted all of his jacket pockets, turned red in the face, and whispered to his wife, \'Did you bring your wallet?\'"\nWhat is Mr. Win\'s problem?',
        options: [
          'The food at the restaurant was too salty.',
          'He lost his jacket at the restaurant.',
          'He forgot to bring his wallet to pay the bill.',
          'He did not like the waiter\'s service.'
        ],
        correctIndex: 2,
        explanation:
          'เบาะแส: ได้รับบิลค่าอาหาร → คลำกระเป๋าเสื้อทุกใบ → หน้าแดงแล้วกระซิบถามภรรยาว่าเอากระเป๋าสตางค์มาไหม → อนุมานได้ว่าเขาลืมเอากระเป๋าสตางค์มาจ่ายค่าอาหาร'
      },
      {
        id: 'E6-E-30',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) She can (B) speaks three languages (C) fluently, including (D) Thai, English, and Japanese."',
        options: [
          '(A) She can',
          '(B) speaks three languages',
          '(C) fluently, including',
          '(D) Thai, English, and Japanese'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! หลัง Modal Verb "can" ต้องตามด้วยกริยาช่อง 1 รูปเดิม (Base form / V.inf) ห้ามเติม -s → แก้ "speaks" เป็น "speak"'
      },
      {
        id: 'E6-E-31',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Volunteering at an animal shelter is a wonderful weekend activity for students. Volunteers help feed the dogs, clean their cages, and walk them in the yard. Not only do the animals stay happy, but students also learn responsibility."\nWhat is the main idea of the passage?',
        options: [
          'Animal shelters need larger yards.',
          'Students should buy dogs instead of cats.',
          'Cleaning cages is too difficult for children.',
          'Volunteering at an animal shelter benefits both animals and students.'
        ],
        correctIndex: 3,
        explanation:
          'บทความชี้ให้เห็นว่าการทำงานอาสาที่ศูนย์พักพิงสัตว์ดีทั้งต่อสัตว์ (มีความสุข) และต่อนักเรียน (ได้เรียนรู้ความรับผิดชอบ)'
      },
      {
        id: 'E6-E-32',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"My aunt baked two trays of chocolate cookies for the party. Before dinner even started, the children had already eaten most of them."\nWhat does the word "them" refer to?',
        options: [
          'The chocolate cookies',
          'The children',
          'The trays',
          'The dinner plates'
        ],
        correctIndex: 0,
        explanation:
          'สิ่งที่เด็กๆ กินไปเกือบหมดแล้ว ("eaten most of them") คือ "chocolate cookies" (ไม่ใช่ถาด trays!)'
      },
      {
        id: 'E6-E-33',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"Right now, the students in Grade 6 _______ posters for the Earth Day exhibition next week."',
        options: ['make', 'made', 'are making', 'have made'],
        correctIndex: 2,
        explanation:
          'มีคำบอกเวลา "Right now" (ตอนนี้เลย) และประธานคือ "the students" (พหูพจน์) จึงต้องใช้ Present Continuous Tense → "are making"'
      },
      {
        id: 'E6-E-34',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the note:\n"Dear Mom, I went to Fah\'s house to finish our science poster. Her father will drive me home at 6:00 p.m. Please don\'t worry! Love, Beam"\nHow will Beam get back home?',
        options: [
          'By public bus',
          'By bicycle',
          'Fah\'s father will drive him home.',
          'Mom will pick him up at 6:00 p.m.'
        ],
        correctIndex: 2,
        explanation:
          'โน้ตระบุตรงตัวว่า "Her father will drive me home at 6:00 p.m." (คุณพ่อของฟ้าจะขับรถมาส่งกลับบ้านตอน 6 โมงเย็น)'
      },
      {
        id: 'E6-E-35',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"Every house on the street had bright lanterns hanging outside, and families gathered around tables filled with dumplings and red envelopes."\nWhich festival are the families most likely celebrating?',
        options: [
          'Halloween',
          'Chinese New Year',
          'Songkran Festival',
          'Valentine\'s Day'
        ],
        correctIndex: 1,
        explanation:
          'เบาะแส: โคมไฟแดง (bright lanterns) + เกี๊ยว (dumplings) + อั่งเปาซองแดง (red envelopes) → อนุมานได้ว่าเป็นเทศกาลตรุษจีน (Chinese New Year)'
      },
      {
        id: 'E6-E-36',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) How many (B) sugar do you (C) usually put (D) in your iced tea?"',
        options: [
          '(A) How many',
          '(B) sugar do you',
          '(C) usually put',
          '(D) in your iced tea'
        ],
        correctIndex: 0,
        explanation:
          'ตอบ (A)! "sugar" (น้ำตาล) เป็นคำนามนับไม่ได้ (Uncountable Noun) จึงต้องใช้ "How much" ไม่ใช่ "How many"'
      },
      {
        id: 'E6-E-37',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Owls are nocturnal birds, which means they are active at night. Their large eyes help them see clearly in the dark, and their soft feathers let them fly almost silently when hunting mice."\nWhat does the word "nocturnal" mean in this passage?',
        options: [
          'Unable to fly long distances',
          'Living near oceans and lakes',
          'Eating only fruit and seeds',
          'Active during the night'
        ],
        correctIndex: 3,
        explanation:
          'บทความให้คำนิยาม (Definition Clue) ไว้หลังคำว่า "which means" ตรงตัวเลยว่า "they are active at night" (หากิน/ตื่นตัวในเวลากลางคืน)'
      },
      {
        id: 'E6-E-38',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Sunee and her twin brother love playing chess. Their uncle taught them how to play when they were seven years old."\nWhat does the word "Their" refer to?',
        options: [
          'The chess pieces',
          'Sunee and her twin brother\'s',
          'The uncle\'s',
          'Seven-year-old children\'s'
        ],
        correctIndex: 1,
        explanation:
          'สรรพนามแสดงความเป็นเจ้าของพหูพจน์ "Their" อ้างถึง "Sunee and her twin brother" (คุณลุงของสุนีและน้องชายฝาแฝดของเธอ)'
      },
      {
        id: 'E6-E-39',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"My grandfather is _______ than my grandmother, but she is slightly taller than he is."',
        options: ['old', 'older', 'oldest', 'the oldest'],
        correctIndex: 1,
        explanation:
          'มีคำว่า "than" แสดงการเปรียบเทียบขั้นกว่า (Comparative) ระหว่างคน 2 คน จึงต้องเติม -er เป็น "older"'
      },
      {
        id: 'E6-E-40',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the advertisement:\n"Sunny Bakery Weekend Sale! Buy any two cupcakes and get one lemon cookie free. Open 8:00 a.m. to 7:00 p.m. on Saturday and Sunday only."\nWhat do you get for free if you buy two cupcakes on Saturday?',
        options: [
          'One lemon cookie',
          'Two more cupcakes',
          'A cup of hot tea',
          'A birthday cake'
        ],
        correctIndex: 0,
        explanation:
          'โฆษณาระบุชัดว่า "Buy any two cupcakes and get one lemon cookie free." (ซื้อคัพเค้ก 2 ชิ้น ฟรีคุกกี้เลมอน 1 ชิ้น)'
      },
      {
        id: 'E6-E-41',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"When Nida stepped onto the stage, her hands trembled slightly and she took three deep breaths before singing the first note."\nHow did Nida probably feel right before singing?',
        options: [
          'Bored and sleepy',
          'Angry at the audience',
          'Nervous at first',
          'Hungry and thirsty'
        ],
        correctIndex: 2,
        explanation:
          'เบาะแส: มือสั่นเล็กน้อย ("hands trembled slightly") และต้องหายใจเข้าลึกๆ 3 ครั้งก่อนร้องโน้ตแรก → อนุมานได้ว่านิดารู้สึกตื่นเต้น/ประหม่าในตอนแรก'
      },
      {
        id: 'E6-E-42',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) We enjoyed (B) to watch (C) the colorful fireworks (D) by the river last night."',
        options: [
          '(A) We enjoyed',
          '(B) to watch',
          '(C) the colorful fireworks',
          '(D) by the river last night'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! กริยา "enjoy" ต้องตามด้วย Gerund (V-ing) เสมอ ห้ามตามด้วย to + V1 → แก้ "to watch" เป็น "watching"'
      },
      {
        id: 'E6-E-43',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Riding a bicycle to nearby places is great for both your body and the environment. Cycling strengthens your leg muscles and burns energy. Unlike cars, bicycles do not produce smoke that pollutes the air."\nWhat is the best title for this passage?',
        options: [
          'How to Repair a Flat Tire',
          'Why Cars Are Faster Than Bikes',
          'The History of Modern Bicycles',
          'Good Reasons to Ride a Bicycle'
        ],
        correctIndex: 3,
        explanation:
          'บทความยกข้อดีของการปั่นจักรยานทั้งต่อร่างกาย (กล้ามเนื้อขาแข็งแรง) และต่อสิ่งแวดล้อม (ไม่ปล่อยควันพิษ) → Good Reasons to Ride a Bicycle'
      },
      {
        id: 'E6-E-44',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Bears eat berries, fish, and honey all autumn to gain weight. Doing so helps them survive the long cold winter when food is scarce."\nWhat does "Doing so" refer to?',
        options: [
          'Eating lots of food in autumn to gain weight',
          'Swimming in cold rivers during winter',
          'Sleeping inside hollow trees',
          'Searching for honey in spring'
        ],
        correctIndex: 0,
        explanation:
          '"Doing so" (การทำเช่นนั้น) อ้างถึงการกระทำทั้งหมดในประโยคก่อนหน้า คือการกินอาหารจำนวนมากในฤดูใบไม้ร่วงเพื่อเพิ่มน้ำหนักตัวไว้รับมือฤดูหนาว'
      },
      {
        id: 'E6-E-45',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Cloze Test:\n"Please remember to turn _______ the air conditioner before leaving the computer room."',
        options: ['on', 'up', 'off', 'into'],
        correctIndex: 2,
        explanation:
          'ก่อนออกจากห้องคอมพิวเตอร์ต้อง "ปิด" เครื่องปรับอากาศ → Phrasal Verb "turn off"'
      },
      {
        id: 'E6-E-46',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Songkran is Thailand\'s traditional New Year festival, celebrated every year from April 13 to 15. Many people visit temples in the morning to make merit and pour scented water on elders\' hands to show respect."\nWhy do people pour scented water on elders\' hands during Songkran?',
        options: [
          'To cool down the weather',
          'To show respect to them',
          'To win a water contest',
          'To clean the temple floor'
        ],
        correctIndex: 1,
        explanation:
          'ประโยคสุดท้ายระบุเหตุผลไว้ชัดเจนว่า "pour scented water on elders\' hands to show respect" (เพื่อแสดงความเคารพผู้ใหญ่)'
      },
      {
        id: 'E6-E-47',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"Aom spent two hours searching under her bed, inside her backpack, and around the classroom, yet she still had to borrow a ruler from her friend during the math test."\nWhat can we conclude about Aom?',
        options: [
          'She gave her ruler to her teacher.',
          'She bought two new rulers before class.',
          'She did not need a ruler for the test.',
          'She could not find her own ruler.'
        ],
        correctIndex: 3,
        explanation:
          'เบาะแส: หาใต้เตียง ในกระเป๋า และในห้องเรียนถึง 2 ชั่วโมง สุดท้ายยังต้องยืมไม้บรรทัดเพื่อนตอนสอบ → สรุปได้ว่าออมหาไม้บรรทัดของตัวเองไม่เจอ'
      },
      {
        id: 'E6-E-48',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) An elephant is (B) much heavy (C) than a horse, (D) yet it can walk very quietly."',
        options: [
          '(A) An elephant is',
          '(B) much heavy',
          '(C) than a horse,',
          '(D) yet it can walk very quietly'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! มีคำว่า "than" เป็นการเปรียบเทียบขั้นกว่า (Comparative) และมี "much" ขยายขั้นกว่า ดังนั้นต้องเปลี่ยน "heavy" เป็น "heavier" (much heavier than)'
      },
      {
        id: 'E6-E-49',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Penguins are birds that cannot fly, but they are expert swimmers. Their wings have evolved into strong flippers that push them quickly through icy water. They spend most of their lives hunting for fish and krill in the ocean."\nWhich statement is TRUE according to the passage?',
        options: [
          'Penguins use their flippers to swim fast in cold water.',
          'Penguins can fly high above the icy ocean.',
          'Penguins only eat plants on land.',
          'Penguins spend very little time in the water.'
        ],
        correctIndex: 0,
        explanation:
          'บทความระบุว่าปีกของเพนกวินวิวัฒนาการเป็นครีบที่แข็งแรงช่วยผลักตัวให้ว่ายผ่านน้ำเย็นจัดได้อย่างรวดเร็ว (ข้ออื่นขัดแย้งกับบทความทั้งหมด)'
      },
      {
        id: 'E6-E-50',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt:
          'Read the passage:\n"Our school planted thirty young mango trees along the fence last year. The gardening club waters them every afternoon so they will grow tall and shady."\nWhat does the word "them" refer to?',
        options: [
          'The gardening club members',
          'The school fences',
          'The thirty young mango trees',
          'Every afternoon'
        ],
        correctIndex: 2,
        explanation:
          'ชมรมสวนรดน้ำสิ่งใดทุกบ่ายเพื่อให้เติบโตสูงใหญ่และร่มรื่น ("grow tall and shady") → อ้างถึง "thirty young mango trees" ในประโยคแรก'
      }
    ],
    medium: [
      {
        id: 'E6-M-01',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Vertical farming is a modern way of growing crops in stacked layers indoors, often inside tall city buildings. Because the temperature, light, and water are carefully controlled, farmers can harvest fresh vegetables all year round. Even better, this method uses up to 90 percent less water than traditional outdoor farming."\nWhat is the best title for this passage?',
        options: [
          'Why City Buildings Are Getting Taller',
          'Smart Indoor Agriculture: Vertical Farming',
          'How to Cook Fresh Vegetables at Home',
          'The Danger of Using Too Much Water'
        ],
        correctIndex: 1,
        explanation:
          'ทั้งย่อหน้าอธิบายความหมายและข้อดีของ Vertical farming (การปลูกพืชแนวตั้งในอาคารที่ควบคุมสภาพแวดล้อมและประหยัดน้ำได้ถึง 90%) → หัวข้อที่ตรงประเด็นที่สุดคือ "Smart Indoor Agriculture: Vertical Farming"'
      },
      {
        id: 'E6-M-02',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Many tourists visit coral reefs to admire their bright colors and unusual sea creatures. However, when swimmers accidentally kick the fragile coral or wear chemical sunscreens, those beautiful ecosystems can quickly become bleached and damaged."\nWhat does the phrase "those beautiful ecosystems" refer to?',
        options: [
          'Chemical sunscreens',
          'Bright colors',
          'Coral reefs',
          'Tourists and swimmers'
        ],
        correctIndex: 2,
        explanation:
          'ย้อนดูประโยคแรก สิ่งที่นักท่องเที่ยวมาชมและเป็นระบบนิเวศที่อาจเกิดการฟอกขาว ("bleached") เมื่อถูกเตะหรือโดนสารเคมีคือ "coral reefs" (แนวปะการัง)'
      },
      {
        id: 'E6-M-03',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Cloze Test:\n"The museum was crowded with school groups; _______, our guide spoke through a small microphone so everyone could hear her clearly."',
        options: ['therefore', 'although', 'however', 'despite'],
        correctIndex: 0,
        explanation:
          'หน้าช่องว่างเป็นเหตุ (พิพิธภัณฑ์คนแน่นมาก) หลังช่องว่างเป็นผล (ไกด์จึงพูดผ่านไมโครโฟนเพื่อให้ทุกคนได้ยินชัด) และมีโครงสร้าง ; ___, → ใช้ "therefore" (ดังนั้น)'
      },
      {
        id: 'E6-M-04',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"The floating markets of Thailand began centuries ago when canals were the main roads for transporting goods. Today, farmers still paddle wooden boats filled with tropical fruits, coconut pancakes, and freshly cooked noodles. While locals shop early in the morning, most tourists arrive after 9:00 a.m."\nWhich statement is NOT true according to the passage?',
        options: [
          'Canals were once the primary routes for moving goods.',
          'Vendors sell both fruit and cooked food from wooden boats.',
          'Local residents usually shop later in the day than tourists.',
          'Thai floating markets have a history going back hundreds of years.'
        ],
        correctIndex: 2,
        explanation:
          'โจทย์ถามข้อที่ NOT true! ประโยคสุดท้ายระบุว่า "locals shop early in the morning, most tourists arrive after 9:00 a.m." (คนท้องถิ่นซื้อของตอนเช้าตรู่ ส่วนนักท่องเที่ยวมาทีหลัง) ดังนั้นข้อ 3 จึงขัดแย้งกับบทความ'
      },
      {
        id: 'E6-M-05',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Every afternoon, Mr. Sompong places a bowl of clean water outside his bookstore. Stray dogs from the neighborhood wait calmly near the doorstep and wag their tails whenever he unlocks the door."\nWhat can we infer about Mr. Sompong?',
        options: [
          'He is afraid of all stray animals.',
          'He sells pet food inside his bookstore.',
          'He is a kind person who cares about stray dogs.',
          'He wants the dogs to guard his shop at night.'
        ],
        correctIndex: 2,
        explanation:
          'เบาะแส: วางชามน้ำสะอาดให้สุนัขจรจัดทุกบ่าย และสุนัขมารออย่างสงบพร้อมกระดิกหางเมื่อเขาเปิดประตู → อนุมานได้ว่าคุณสมปองเป็นคนใจดีมีเมตตาต่อสุนัขจรจัด'
      },
      {
        id: 'E6-M-06',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Each of the students (B) in our English camp (C) were given a free notebook (D) on the first morning."',
        options: [
          '(A) Each of the students',
          '(B) in our English camp',
          '(C) were given a free notebook',
          '(D) on the first morning'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! โครงสร้าง "Each of + นามพหูพจน์" ถือว่าประธานคือ "Each" (แต่ละคน = เอกพจน์) จึงต้องใช้กริยาเอกพจน์ "was given" ไม่ใช่ "were given"'
      },
      {
        id: 'E6-M-07',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Sleep is not wasted time; rather, it is when the human brain organizes new memories. Scientists discovered that students who sleep eight to nine hours before an exam remember vocabulary much better than those who stay awake studying all night. Therefore, getting enough rest is a smart part of exam preparation."\nWhat is the main idea of this passage?',
        options: [
          'Staying awake all night helps students learn more words.',
          'Getting enough sleep improves memory and helps with exam preparation.',
          'Scientists should stop studying how the human brain works.',
          'Students only need sleep during summer vacations.'
        ],
        correctIndex: 1,
        explanation:
          'ประโยคเปิดและประโยคสรุป ("Therefore, getting enough rest is a smart part of exam preparation.") ชี้ชัดว่าการนอนหลับเพียงพอช่วยให้สมองจัดระเบียบความจำและเตรียมสอบได้ดีขึ้น'
      },
      {
        id: 'E6-M-08',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"My old hiking backpack tore along the zipper during our trip to Khao Yai. Yesterday, my parents bought me a waterproof one that is much lighter to carry."\nWhat does the word "one" refer to?',
        options: [
          'A hiking backpack',
          'A broken zipper',
          'A trip to Khao Yai',
          'A waterproof jacket'
        ],
        correctIndex: 0,
        explanation:
          'คำสรรพนาม "one" ใช้แทนคำนามนับได้เอกพจน์ที่เพิ่งกล่าวถึงเพื่อไม่ให้ซ้ำคำ → แทน "hiking backpack" (กระเป๋าเป้เดินป่าใบใหม่ที่กันน้ำและเบากว่าเดิม)'
      },
      {
        id: 'E6-M-09',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Cloze Test:\n"_______ the strong wind and light drizzle, more than five hundred runners joined the charity marathon on Sunday morning."',
        options: ['Although', 'Because', 'Despite', 'Unless'],
        correctIndex: 2,
        explanation:
          'หลังช่องว่างเป็นวลีนาม ("the strong wind and light drizzle") ไม่มีกริยา และความหมายขัดแย้งกับประโยคหลัง (ลมแรงฝนปรอย แต่นักวิ่งก็ยังมาร่วมกว่า 500 คน) → ใช้บุพบท "Despite"'
      },
      {
        id: 'E6-M-10',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Sea otters have the thickest fur of any animal on Earth, with up to one million hairs per square inch. Unlike whales and seals, they do not have a thick layer of body fat to keep warm. Instead, their dense fur traps tiny air bubbles that block freezing ocean water from reaching their skin."\nHow do sea otters stay warm in cold water?',
        options: [
          'By storing a thick layer of body fat like whales',
          'By swimming only in warm tropical rivers',
          'By trapping tiny air bubbles inside their dense fur',
          'By sleeping under warm desert sand'
        ],
        correctIndex: 2,
        explanation:
          'สแกนประโยคสุดท้ายพบคำตอบตรงตัว: "their dense fur traps tiny air bubbles that block freezing ocean water from reaching their skin" (ขนหนาดักฟองอากาศเล็กๆ กันน้ำเย็น)'
      },
      {
        id: 'E6-M-11',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Before buying a smartphone, compare battery life, warranty terms, and repair costs rather than choosing the flashiest advertisement. A careful buyer saves both money and frustration in the long run."\nWhat is the author\'s main purpose?',
        options: [
          'To advertise the newest smartphone model',
          'To give practical advice on buying a smartphone wisely',
          'To complain about broken phone batteries',
          'To tell a funny story about shopping'
        ],
        correctIndex: 1,
        explanation:
          'ผู้เขียนใช้ประโยคแนะนำ ("compare...", "rather than...") เพื่อชี้แนะวิธีเลือกซื้อสมาร์ตโฟนอย่างรอบคอบ ไม่หลงเชื่อโฆษณา → จุดประสงค์คือให้คำแนะนำที่เป็นประโยชน์'
      },
      {
        id: 'E6-M-12',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The teacher gave us (B) many useful advices (C) on how to organize (D) our presentation slides."',
        options: [
          '(A) The teacher gave us',
          '(B) many useful advices',
          '(C) on how to organize',
          '(D) our presentation slides'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! "advice" (คำแนะนำ) เป็นคำนามนับไม่ได้ (Uncountable Noun) ห้ามเติม -s และห้ามใช้ "many" นำหน้า ต้องแก้เป็น "much useful advice" หรือ "a lot of useful advice"'
      },
      {
        id: 'E6-M-13',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"In 1928, Scottish scientist Alexander Fleming returned from holiday to find a messy lab bench. He noticed that a spot of blue-green mold growing on a glass dish had killed the surrounding bacteria. That accidental discovery led to penicillin, the world\'s first widely used antibiotic."\nWhich sentence best summarizes this passage?',
        options: [
          'Alexander Fleming accidentally discovered penicillin from mold in his lab.',
          'Alexander Fleming preferred going on holiday to working in his lab.',
          'Blue-green mold is dangerous to all human beings.',
          'Glass dishes should always be thrown away after experiments.'
        ],
        correctIndex: 0,
        explanation:
          'ใจความสำคัญทั้งเรื่องคือการค้นพบยาปฏิชีวนะเพนิซิลลินโดยบังเอิญของ Alexander Fleming จากเชื้อราบนจานเพาะเชื้อในห้องแล็บ'
      },
      {
        id: 'E6-M-14',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"The library recently added two hundred graphic novels to the youth corner. Within a single week, students had checked out nearly all of those books, and the librarian had to order even more."\nWhat can we infer from this passage?',
        options: [
          'The librarian forgot where the youth corner was.',
          'Graphic novels became very popular among the students.',
          'Students refused to visit the school library.',
          'The library plans to stop buying graphic novels.'
        ],
        correctIndex: 1,
        explanation:
          'เบาะแส: ภายในสัปดาห์เดียวหนังสือการ์ตูนความรู้ 200 เล่มถูกยืมไปเกือบหมดจนบรรณารักษ์ต้องสั่งเพิ่ม → อนุมานได้ว่าหนังสือกลุ่มนี้ได้รับความนิยมมากในหมู่นักเรียน'
      },
      {
        id: 'E6-M-15',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Cloze Test:\n"You will not improve your pronunciation _______ you practice speaking English aloud regularly."',
        options: ['unless', 'because', 'if', 'while'],
        correctIndex: 0,
        explanation:
          'ความหมายคือ "การออกเสียงของคุณจะไม่พัฒนาขึ้น เว้นเสียแต่ว่าคุณจะฝึกพูดออกเสียงเป็นประจำ" → คำเชื่อมเงื่อนไขเชิงปฏิเสธ "unless" (= if...not)'
      },
      {
        id: 'E6-M-16',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"The Mekong giant catfish is one of the largest freshwater fish in the world, capable of growing up to three meters long. Sadly, overfishing and changes in river habitats have caused its population to drop dramatically. Today, conservation groups work with local communities to protect this rare species."\nWhy has the population of the Mekong giant catfish decreased?',
        options: [
          'Because it moved into salty ocean water',
          'Because of overfishing and changes in river habitats',
          'Because conservation groups caught too many of them',
          'Because it only eats small insects'
        ],
        correctIndex: 1,
        explanation:
          'ประโยคที่สองระบุสาเหตุชัดเจน: "overfishing and changes in river habitats have caused its population to drop dramatically" (การจับปลามากเกินไปและการเปลี่ยนแปลงถิ่นอาศัยในแม่น้ำ)'
      },
      {
        id: 'E6-M-17',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Traditional paper maps are folded easily into a pocket and never run out of battery. Digital maps, on the other hand, provide live traffic updates and voice directions, which makes navigating unfamiliar cities much simpler."\nWhat does the word "which" refer to?',
        options: [
          'Running out of battery',
          'Folding traditional paper maps',
          'Traveling without any map',
          'Providing live traffic updates and voice directions'
        ],
        correctIndex: 3,
        explanation:
          'คำว่า "which" หลังเครื่องหมายจุลภาค (, which) อ้างถึงข้อความก่อนหน้าทั้งวลี คือการที่แผนที่ดิจิทัลให้ข้อมูลจราจรแบบเรียลไทม์และเสียงนำทาง (ทำให้การเดินทางในเมืองที่ไม่คุ้นเคยง่ายขึ้น)'
      },
      {
        id: 'E6-M-18',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) While my mother (B) cooked dinner in the kitchen, (C) the phone suddenly (D) rang twice."',
        options: [
          '(A) While my mother',
          '(B) cooked dinner in the kitchen,',
          '(C) the phone suddenly',
          '(D) rang twice'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! เหตุการณ์ที่กำลังดำเนินอยู่ในอดีต (หลัง While) แล้วมีอีกเหตุการณ์แทรกเข้ามา ("the phone suddenly rang") ต้องใช้ Past Continuous → แก้ "cooked" เป็น "was cooking"'
      },
      {
        id: 'E6-M-19',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Origami, the traditional Japanese art of paper folding, uses no glue or scissors. Starting with a single square sheet of paper, artists can create cranes, flowers, and even intricate dragons. In recent years, engineers have borrowed origami folding patterns to design compact solar panels for space satellites."\nWhat is one modern scientific use of origami mentioned in the passage?',
        options: [
          'Making stronger glue for cardboard boxes',
          'Building traditional wooden bridges in Japan',
          'Printing colorful maps for astronauts',
          'Designing compact solar panels for satellites'
        ],
        correctIndex: 3,
        explanation:
          'ประโยคสุดท้ายระบุชัดว่าวิศวกรนำรูปแบบการพับกระดาษโอริงามิมาใช้ "design compact solar panels for space satellites" (ออกแบบแผงโซลาร์เซลล์ขนาดกะทัดรัดสำหรับดาวเทียม)'
      },
      {
        id: 'E6-M-20',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Because the ancient castle was built on a steep rocky cliff, invading armies found it almost impossible to attack from below. Only a narrow stone path led up to its heavy wooden gate."\nWhat does the word "its" refer to?',
        options: [
          'The ancient castle\'s',
          'The invading army\'s',
          'The narrow stone path\'s',
          'The heavy wooden gate\'s'
        ],
        correctIndex: 0,
        explanation:
          'ประตูไม้ขนาดใหญ่ ("heavy wooden gate") เป็นประตูของ "the ancient castle" (ปราสาทโบราณ) ดังนั้น "its" จึงแทน "the ancient castle\'s"'
      },
      {
        id: 'E6-M-21',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Cloze Test:\n"Our family _______ in this quiet neighborhood in Nonthaburi since 2018, and we know almost every neighbor by name."',
        options: ['lives', 'lived', 'is living', 'has lived'],
        correctIndex: 3,
        explanation:
          'มีคำบอกเวลา "since 2018" (ตั้งแต่ปี 2018 จนถึงปัจจุบัน) จึงต้องใช้ Present Perfect Tense และ "Our family" เป็นหน่วยเดียวกัน (เอกพจน์) → "has lived"'
      },
      {
        id: 'E6-M-22',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Unlike freshwater lakes, the Dead Sea contains nearly ten times as much salt as normal ocean water. Because salty water is much denser than fresh water, swimmers float effortlessly on the surface without even trying. In fact, many visitors enjoy reading a book while lying back in the water."\nWhat is the main topic of this passage?',
        options: [
          'How to learn swimming in freshwater lakes',
          'How salt is used for cooking seafood',
          'The best books to read on vacation',
          'Why people can float easily in the Dead Sea'
        ],
        correctIndex: 3,
        explanation:
          'ทั้งย่อหน้าอธิบายเหตุผลที่ทะเลเดดซีมีเกลือเข้มข้นมากจนน้ำมีความหนาแน่นสูง ทำให้คนสามารถลอยตัวบนผิวน้ำได้อย่างง่ายดาย'
      },
      {
        id: 'E6-M-23',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"When the lights flickered and went out during the storm, Grandma calmly lit two candles, brought out a wooden chess set, and smiled. \'We don\'t need Wi-Fi to have a great evening,\' she said."\nWhat can we infer about Grandma\'s attitude?',
        options: [
          'She was terrified of the thunderstorm.',
          'She was angry that the internet stopped working.',
          'She did not know how to play chess.',
          'She remained calm and turned the power outage into a fun time.'
        ],
        correctIndex: 3,
        explanation:
          'เบาะแส: จุดเทียนอย่างใจเย็น ("calmly") หยิบกระดานหมากรุกมายิ้มแล้วบอกว่าไม่ต้องมี Wi-Fi ก็มีค่ำคืนที่ดีได้ → อนุมานได้ว่าคุณยายใจเย็นและมองโลกในแง่ดี พลิกสถานการณ์ไฟดับให้เป็นช่วงเวลาสนุก'
      },
      {
        id: 'E6-M-24',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The box of (B) old science magazines (C) were stored neatly (D) on the top shelf."',
        options: [
          '(A) The box of',
          '(B) old science magazines',
          '(C) were stored neatly',
          '(D) on the top shelf'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! ประธานที่แท้จริงคือ "The box" (เอกพจน์) ส่วน "of old science magazines" เป็นบุพบทวลีขยายกล่องเท่านั้น ดังนั้นกริยาต้องเป็นเอกพจน์ → แก้ "were stored" เป็น "was stored"'
      },
      {
        id: 'E6-M-25',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"A compass needle always points north because Earth behaves like a giant magnet. Sailors first used magnetic compasses over a thousand years ago to cross open oceans safely, even when thick clouds hid the sun and stars."\nAccording to the passage, why was the compass especially helpful to early sailors?',
        options: [
          'It allowed them to navigate even when the sun and stars were hidden by clouds.',
          'It helped them predict ocean storms.',
          'It made their wooden ships sail faster.',
          'It measured the depth of the ocean floor.'
        ],
        correctIndex: 0,
        explanation:
          'ประโยคที่สองระบุชัดเจนว่ากะลาสีใช้เข็มทิศเดินเรือข้ามมหาสมุทรได้อย่างปลอดภัย "even when thick clouds hid the sun and stars" (แม้เมฆหนาจะบดบังดวงอาทิตย์และดวงดาว)'
      },
      {
        id: 'E6-M-26',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Many students believe that bats are completely blind. In reality, bats can see quite well, although they rely on echoes—sound waves bouncing off objects—to hunt tiny insects in total darkness."\nWhat is the tone of this passage?',
        options: [
          'Angry and critical',
          'Frightened and dramatic',
          'Sad and lonely',
          'Informative and factual'
        ],
        correctIndex: 3,
        explanation:
          'บทความนำเสนอข้อเท็จจริงทางวิทยาศาสตร์เพื่อแก้ไขความเข้าใจผิดเรื่องค้างคาวด้วยภาษาที่เป็นกลางชัดเจน → น้ำเสียงคือ "Informative and factual" (ให้ความรู้และเป็นข้อเท็จจริง)'
      },
      {
        id: 'E6-M-27',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Cloze Test:\n"Every year, thousands of colorful paper lanterns _______ into the night sky during the Yi Peng festival in northern Thailand."',
        options: ['release', 'released', 'are releasing', 'are released'],
        correctIndex: 3,
        explanation:
          'ประธานคือ "thousands of colorful paper lanterns" (โคมลอยหลายพันดวง) ซึ่งไม่สามารถปล่อยตัวเองได้ ต้อง "ถูกปล่อย" (Passive Voice) และมี "Every year" (Present Simple) → "are released"'
      },
      {
        id: 'E6-M-28',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Bees communicate the location of good flowers by performing a special movement called the waggle dance. By shaking her body in a figure-eight pattern, a worker bee tells her hive mates both the direction and the distance to the nectar source. Scientists consider this one of nature\'s most remarkable languages."\nWhat does the waggle dance tell other bees?',
        options: [
          'The direction and distance to flowers with nectar',
          'When winter is going to begin',
          'How to hide from hungry birds',
          'Which hive has the largest queen bee'
        ],
        correctIndex: 0,
        explanation:
          'สแกนประโยคที่สองพบข้อมูลตรงตัว: "tells her hive mates both the direction and the distance to the nectar source" (บอกทั้งทิศทางและระยะทางไปยังแหล่งน้ำหวาน)'
      },
      {
        id: 'E6-M-29',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Chompoo\'s teammates had already finished packing their rackets and headed to the locker room, but she stayed on the court practicing her serve for another thirty minutes."\nWhat can we infer about Chompoo?',
        options: [
          'She is hardworking and dedicated to improving her skill.',
          'She lost her racket somewhere on the court.',
          'She does not get along with her teammates.',
          'She was punished by her coach for arriving late.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: เพื่อนร่วมทีมเก็บไม้กลับกันหมดแล้ว แต่ชมพู่ยังอยู่ซ้อมลูกเสิร์ฟต่ออีก 30 นาที → อนุมานได้ว่าเธอเป็นคนขยันและมุ่งมั่นพัฒนาฝีมือ'
      },
      {
        id: 'E6-M-30',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The young pianist (B) played the difficult melody (C) so graceful that (D) the entire audience stood up to applaud."',
        options: [
          '(A) The young pianist',
          '(B) played the difficult melody',
          '(C) so graceful that',
          '(D) the entire audience stood up to applaud'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! คำที่ต้องการในตำแหน่งนี้ต้องขยายกริยา "played" (เล่นอย่างสง่างาม) จึงต้องใช้ Adverb "gracefully" ไม่ใช่ Adjective "graceful"'
      },
      {
        id: 'E6-M-31',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Food waste is a major global issue. Around one-third of all food produced for human consumption is thrown away each year. Planning weekly meals, storing leftovers properly, and sharing extra food with neighbors are simple steps families can take to reduce waste."\nWhat is the main idea of this passage?',
        options: [
          'Families can take simple actions to help solve the big problem of food waste.',
          'Neighbors rarely like sharing extra food.',
          'Leftovers should never be stored in a refrigerator.',
          'Farmers should stop producing one-third of their crops.'
        ],
        correctIndex: 0,
        explanation:
          'บทความเปิดด้วยปัญหาขยะอาหารระดับโลก (1 ใน 3 ถูกทิ้ง) แล้วตามด้วยวิธีง่ายๆ ที่ครอบครัวทำได้เพื่อลดขยะอาหาร → ใจความหลักคือครอบครัวมีส่วนช่วยลดปัญหาขยะอาหารด้วยขั้นตอนง่ายๆ'
      },
      {
        id: 'E6-M-32',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Although glass bottles are heavier to carry than plastic bottles, they can be recycled over and over again without losing their quality. For this reason, many eco-friendly cafes have switched to glass."\nWhat does "they" refer to?',
        options: ['Plastic bottles', 'Eco-friendly cafes', 'Cafe customers', 'Glass bottles'],
        correctIndex: 3,
        explanation:
          'ประโยคแรกเปรียบเทียบว่าแม้ขวดแก้วจะหนักกว่าขวดพลาสติก แต่ "they" (ขวดแก้ว) สามารถรีไซเคิลซ้ำได้ไม่รู้จบโดยไม่เสียคุณภาพ (จึงทำให้คาเฟ่รักษ์โลกเปลี่ยนมาใช้แก้ว)'
      },
      {
        id: 'E6-M-33',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Cloze Test:\n"Before starting the chemistry experiment, every student must wear safety goggles to _______ their eyes from accidental splashes."',
        options: ['protect', 'prevent', 'prepare', 'pretend'],
        correctIndex: 0,
        explanation:
          'โครงสร้าง "protect + สิ่งที่ต้องการปกป้อง + from + อันตราย" แปลว่า ปกป้องดวงตาจากการกระเด็น (ส่วน prevent ใช้ prevent someone/something from doing something = ป้องกันไม่ให้เกิด)'
      },
      {
        id: 'E6-M-34',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt:
          'Read the passage:\n"The Great Wall of China is not a single continuous wall, as many people imagine. Instead, it is a network of walls, watchtowers, and fortresses built by several different dynasties over more than two thousand years to protect northern borders."\nWhich statement is TRUE according to the passage?',
        options: [
          'The Great Wall is a system of walls and watchtowers built over many centuries.',
          'The Great Wall was built by only one dynasty in fifty years.',
          'The Great Wall was originally constructed to connect southern islands.',
          'Every section of the Great Wall forms one unbroken line.'
        ],
        correctIndex: 0,
        explanation:
          'บทความระบุว่ากำแพงเมืองจีนไม่ได้เป็นกำแพงเส้นเดียวต่อเนื่อง แต่เป็นเครือข่ายกำแพง หอสังเกตการณ์ และป้อมปราการที่สร้างขึ้นโดยหลายราชวงศ์ตลอดเวลากว่า 2,000 ปี'
      },
      {
        id: 'E6-M-35',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"The street vendor\'s cart was completely empty by 10:30 a.m., even though she normally stays at the market until 2:00 p.m. Smiling widely, she counted her bills and pushed her cart home early."\nWhat probably happened that morning?',
        options: [
          'She forgot to bring her food to the market.',
          'Her food sold out much faster than usual.',
          'The market closed early due to a flood.',
          'Nobody wanted to buy her food.'
        ],
        correctIndex: 1,
        explanation:
          'เบาะแส: รถเข็นเกลี้ยงตั้งแต่ 10:30 น. ทั้งที่ปกติขายถึงบ่าย 2 + ยิ้มกว้างพร้อมนับธนบัตรแล้วเข็นรถกลับบ้านเร็ว → อนุมานได้ว่าอาหารของเธอขายหมดเกลี้ยงเร็วกว่าปกติมาก'
      },
      {
        id: 'E6-M-36',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Our class is (B) very interesting in (C) learning how robots (D) help doctors in hospitals."',
        options: [
          '(A) Our class is',
          '(B) very interesting in',
          '(C) learning how robots',
          '(D) help doctors in hospitals'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! เมื่อบอก "ความรู้สึกของคน" ว่ารู้สึกสนใจในสิ่งใด ต้องใช้ "-ed" (interested in) ไม่ใช่ "-ing" (interesting แปลว่า น่าสนใจ) → แก้เป็น "very interested in"'
      },
      {
        id: 'E6-M-37',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Microplastics are tiny plastic pieces smaller than five millimeters across. They come from larger plastic trash breaking down in sunlight and ocean waves, as well as synthetic clothing fibers washed in laundry machines. Scientists have even found microplastics inside seafood and Arctic snow."\nWhat is the main idea of this passage?',
        options: [
          'Washing machines should never be used in winter.',
          'Arctic snow is melting faster than ocean waves.',
          'Seafood tastes better when cooked in plastic bowls.',
          'Microplastics come from everyday plastic sources and have spread widely across nature.'
        ],
        correctIndex: 3,
        explanation:
          'ทั้งย่อหน้าอธิบายนิยาม แหล่งที่มา (ขยะพลาสติกแตกตัว + ใยผ้าสังเคราะห์) และการแพร่กระจายของไมโครพลาสติกไปทั่วธรรมชาติจนถึงอาหารทะเลและหิมะอาร์กติก'
      },
      {
        id: 'E6-M-38',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"While some students prefer studying alone in a silent room, others remember lessons better when they explain difficult ideas out loud to a study partner."\nWhat does the word "others" refer to?',
        options: [
          'Silent rooms',
          'Difficult ideas',
          'Study partners',
          'Other students'
        ],
        correctIndex: 3,
        explanation:
          'คู่โครงสร้าง "some students..., others..." คำว่า "others" แทน "other students" (นักเรียนกลุ่มอื่นๆ ที่ชอบอธิบายเนื้อหาให้คู่เรียนฟัง)'
      },
      {
        id: 'E6-M-39',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Cloze Test:\n"Not only does learning a second language help you travel easily, _______ it also strengthens your memory and problem-solving skills."',
        options: ['or', 'nor', 'than', 'but'],
        correctIndex: 3,
        explanation:
          'โครงสร้างคู่เชื่อม (Correlative Conjunction) ที่ต้องใช้คู่กันเสมอคือ "Not only ... but (also) ..." ดังนั้นช่องว่างจึงต้องเติม "but"'
      },
      {
        id: 'E6-M-40',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Mango sticky rice is a beloved Thai dessert especially popular during the hot season from March to May, when Nam Dok Mai mangoes are at their sweetest. Sticky rice is steamed and mixed with rich coconut milk, a pinch of salt, and sugar, then topped with crispy yellow mung beans."\nWhy is mango sticky rice especially popular from March to May?',
        options: [
          'Because sticky rice can only be steamed in summer',
          'Because Nam Dok Mai mangoes are at their sweetest then',
          'Because coconut milk is cheaper in May',
          'Because mung beans only grow in March'
        ],
        correctIndex: 1,
        explanation:
          'ประโยคแรกระบุเหตุผลไว้ชัดเจนหลังคำว่า "when": "when Nam Dok Mai mangoes are at their sweetest" (เพราะเป็นช่วงที่มะม่วงน้ำดอกไม้หวานอร่อยที่สุด)'
      },
      {
        id: 'E6-M-41',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"The new bicycle lane along the river is wide, smoothly paved, and separated from cars by a row of small trees. Yet, the sign warns cyclists to slow down near pedestrian crossings."\nWhy did the city plant a row of small trees between the bike lane and the road?',
        options: [
          'To make cyclists ride faster than cars',
          'To block pedestrians from reaching the river',
          'To stop trees from growing in public parks',
          'To keep cyclists safer and separated from car traffic'
        ],
        correctIndex: 3,
        explanation:
          'เบาะแส: เลนจักรยานถูก "separated from cars by a row of small trees" → อนุมานได้ว่าแนวต้นไม้เล็กๆ ช่วยกั้นแยกรถยนต์ออกจากเลนจักรยานเพื่อความปลอดภัยของผู้ปั่น'
      },
      {
        id: 'E6-M-42',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The success of the school fair (B) depends heavily (C) at the teamwork of (D) both teachers and students."',
        options: [
          '(A) The success of the school fair',
          '(B) depends heavily',
          '(C) at the teamwork of',
          '(D) both teachers and students'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! กริยา "depend" ต้องใช้คู่กับบุพบท "on" (depend on = ขึ้นอยู่กับ) ไม่ใช่ "at" → แก้ "at the teamwork of" เป็น "on the teamwork of"'
      },
      {
        id: 'E6-M-43',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Bioluminescence is the natural ability of certain living creatures to produce their own light through chemical reactions. Fireflies use glowing flashes to attract mates on warm evenings, while deep-sea anglerfish dangle a glowing lure in front of their mouths to catch prey in the pitch-black ocean."\nWhat is the main purpose of this passage?',
        options: [
          'To explain what bioluminescence is and give examples of animals that use it',
          'To warn swimmers not to dive in the deep ocean at night',
          'To compare fireflies with electric flashlights',
          'To persuade readers to keep fireflies in glass jars'
        ],
        correctIndex: 0,
        explanation:
          'ประโยคแรกนิยามคำว่า Bioluminescence แล้วตามด้วยตัวอย่าง 2 ชนิด (หิ่งห้อยและปลาแองเกลอร์ทะเลลึก) → จุดประสงค์คืออธิบายปรากฏการณ์นี้พร้อมยกตัวอย่างสัตว์ที่ใช้มัน'
      },
      {
        id: 'E6-M-44',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"When Earth passes directly between the Sun and the Moon, our planet casts a shadow across the lunar surface. During this event, known as a lunar eclipse, the Moon often appears dark red or copper."\nWhat does the phrase "this event" refer to?',
        options: [
          'The Moon turning dark blue',
          'The Sun moving behind the Moon',
          'Earth casting its shadow across the Moon',
          'A daytime solar storm'
        ],
        correctIndex: 2,
        explanation:
          'ย้อนดูประโยคก่อนหน้า เหตุการณ์ที่กล่าวถึงคือการที่โลกเคลื่อนมาอยู่ระหว่างดวงอาทิตย์กับดวงจันทร์แล้วทอดเงาบังผิวดวงจันทร์ (Earth casting its shadow across the Moon = จันทรุปราคา)'
      },
      {
        id: 'E6-M-45',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Cloze Test:\n"The new science textbook is not _______ expensive as the dictionary, yet it contains far more colorful diagrams."',
        options: ['so much', 'more', 'as', 'very'],
        correctIndex: 2,
        explanation:
          'มีคำว่า "as" อยู่หลังคำคุณศัพท์ "expensive" จึงเป็นโครงสร้างเปรียบเทียบขั้นเท่ากันในรูปปฏิเสธ "not as + Adj. + as" → เติม "as"'
      },
      {
        id: 'E6-M-46',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Read the passage:\n"Public libraries today offer far more than shelves of printed books. Visitors can borrow e-books on their tablets, attend free coding workshops, or use quiet rooms for group study. As a result, libraries remain lively community centers in the digital age."\nWhat is the best title for this passage?',
        options: [
          'Why Printed Books Are Disappearing Forever',
          'Modern Libraries: More Than Just Books',
          'How to Buy a Cheap Tablet for School',
          'Strict Rules for Quiet Study Rooms'
        ],
        correctIndex: 1,
        explanation:
          'ใจความสำคัญทั้งย่อหน้าคือห้องสมุดยุคใหม่ไม่ได้มีแค่หนังสือเล่ม แต่ยังมีอีบุ๊ก เวิร์กช็อปเขียนโค้ด และห้องอ่านหนังสือกลุ่ม ทำให้ยังคงเป็นศูนย์กลางชุมชนที่มีชีวิตชีวา'
      },
      {
        id: 'E6-M-47',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Inference & Reference',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Before the school play opened, Tara realized her microphone had stopped working. Instead of panicking, she projected her voice clearly to the back row so that nobody even noticed the technical problem."\nWhich word best describes Tara?',
        options: ['Careless', 'Resourceful', 'Shy', 'Impatient'],
        correctIndex: 1,
        explanation:
          'เบาะแส: ไมโครโฟนเสียกะทันหันแต่ทาราไม่ตื่นตระหนก แก้ปัญหาเฉพาะหน้าด้วยการเปล่งเสียงดังชัดเจนไปถึงแถวหลังจนไม่มีใครรู้ว่าไมค์เสีย → "Resourceful" (มีไหวพริบ แก้ปัญหาเฉพาะหน้าเก่ง)'
      },
      {
        id: 'E6-M-48',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) All the new furniture (B) in the renovated library (C) were delivered safely (D) early this morning."',
        options: [
          '(A) All the new furniture',
          '(B) in the renovated library',
          '(C) were delivered safely',
          '(D) early this morning'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! "furniture" (เฟอร์นิเจอร์) เป็นคำนามนับไม่ได้ (Uncountable Noun) จึงใช้กริยาเอกพจน์เสมอ → แก้ "were delivered" เป็น "was delivered"'
      },
      {
        id: 'E6-M-49',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt:
          'Read the passage:\n"Earthworms play a hidden but vital role beneath our feet. As they tunnel through the soil, they create tiny air passages that allow rainwater and oxygen to reach plant roots. Their waste also adds rich nutrients that help gardens flourish naturally."\nWhat does the word "flourish" in the last sentence most closely mean?',
        options: [
          'Dry up quickly',
          'Grow strong and healthy',
          'Freeze during winter',
          'Disappear underground'
        ],
        correctIndex: 1,
        explanation:
          'เดาศัพท์จากบริบท (Context Clue): ไส้เดือนช่วยให้อากาศและน้ำถึงรากพืช + มูลไส้เดือนเพิ่มธาตุอาหารอุดมสมบูรณ์ ("rich nutrients") ให้สวน...อย่างเป็นธรรมชาติ → "flourish" แปลว่า เติบโตงอกงามแข็งแรง (grow strong and healthy)'
      },
      {
        id: 'E6-M-50',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt:
          'Cloze Test:\n"We are really looking forward to _______ our cousins in Phuket during the upcoming school break."',
        options: ['visit', 'visited', 'visiting', 'visits'],
        correctIndex: 2,
        explanation:
          'กับดักสุดคลาสสิก! สำนวน "look forward to" มี "to" เป็นบุพบท (Preposition) ไม่ใช่ to-infinitive จึงต้องตามด้วย Gerund (V-ing) เสมอ → "visiting"'
      }
    ],
    hard: [
      {
        id: 'E6-H-01',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Biomimicry is the practice of solving human engineering problems by copying designs found in nature. For instance, Japanese engineers redesigned the nose of the Shinkansen bullet train after studying the beak of the kingfisher, a bird that dives into water with barely a splash. Not only did the kingfisher-inspired nose eliminate loud sonic booms inside tunnels, but it also reduced electricity consumption by 15 percent. Today, architects and scientists increasingly turn to living organisms for sustainable ideas."\nWhich sentence best summarizes the passage?',
        options: [
          'Engineers can create quieter, more efficient designs by imitating natural structures such as a bird\'s beak.',
          'Japanese bullet trains travel faster than kingfishers can dive into rivers.',
          'Architects no longer need electricity when designing modern tunnels.',
          'Kingfishers learned how to dive silently by watching high-speed trains.'
        ],
        correctIndex: 0,
        explanation:
          'ใจความสำคัญครอบคลุมทั้งนิยามของ Biomimicry (การเลียนแบบธรรมชาติเพื่อแก้ปัญหาวิศวกรรม) และตัวอย่างรถไฟชินคันเซ็นที่เลียนแบบจะงอยปากนกกระเต็นจนเงียบและประหยัดไฟขึ้น 15%'
      },
      {
        id: 'E6-H-02',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"In 1995, wildlife biologists reintroduced fourteen gray wolves to Yellowstone National Park after an absence of seventy years. Because the wolves kept the elk population from overgrazing riverbanks, willow and aspen trees gradually grew back. The returning trees stabilized the soil and provided habitats for beavers, songbirds, and fish. Ecologists now cite this chain reaction as a classic example of a trophic cascade."\nWhat does the phrase "this chain reaction" refer to?',
        options: [
          'The seventy-year absence of gray wolves from the park',
          'How reintroducing wolves triggered the recovery of trees, riverbanks, and other wildlife',
          'The competition between songbirds and beavers for river fish',
          'The decision of wildlife biologists to build wooden fences along rivers'
        ],
        correctIndex: 1,
        explanation:
          '"this chain reaction" (ปฏิกิริยาลูกโซ่นี้) สรุปเหตุการณ์ต่อเนื่องจากประโยคก่อนหน้าทั้งหมด: การนำหมาป่ากลับมา → คุมประชากรกวางเอลก์ → ต้นไม้ริมตลิ่งฟื้นตัว → ดินมั่นคงและสัตว์อื่นกลับมาอาศัย'
      },
      {
        id: 'E6-H-03',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) To succeed in the robotics competition, students must learn (B) how to write clean code, (C) test their sensors carefully, and (D) working smoothly as a team."',
        options: [
          '(A) To succeed in the robotics competition, students must learn',
          '(B) how to write clean code,',
          '(C) test their sensors carefully, and',
          '(D) working smoothly as a team'
        ],
        correctIndex: 3,
        explanation:
          'ตอบ (D)! กับดัก Parallel Structure: หลัง "how to" มีกริยาขนานกัน 3 ตัว คือ write, test, และตัวสุดท้ายต้องเป็นกริยารูปเดิม (V.inf) "work smoothly as a team" ไม่ใช่ "working"'
      },
      {
        id: 'E6-H-04',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"Urban heat islands occur when cities become significantly warmer than surrounding rural areas. Dark asphalt roads and concrete rooftops absorb sunlight all day and slowly release that heat after sunset. Meanwhile, a lack of trees reduces natural shade and cooling moisture. Planting rooftop gardens and painting roofs in light reflective colors can mitigate this uncomfortable rise in city temperatures."\nWhat does the word "mitigate" in the last sentence most closely mean?',
        options: [
          'Measure accurately',
          'Make less severe',
          'Completely ignore',
          'Rapidly double'
        ],
        correctIndex: 1,
        explanation:
          'บริบท: การปลูกสวนบนดาดฟ้าและทาสีหลังคาสะท้อนแสงช่วย "บรรเทา/ลดความรุนแรง" ของอุณหภูมิเมืองที่สูงขึ้น (this uncomfortable rise) → "mitigate" แปลว่า บรรเทา/ลดความรุนแรง (make less severe)'
      },
      {
        id: 'E6-H-05',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Although electric scooters offer a convenient way to travel short distances without exhaust fumes, city hospitals have reported a sharp rise in head and wrist injuries among riders who ignore helmet rules or weave between pedestrians. Unless clear speed limits and dedicated lanes are enforced, this new mode of transport may create as many safety headaches as it solves."\nWhich best describes the author\'s tone toward electric scooters?',
        options: [
          'Playful and humorous',
          'Cautious and concerned',
          'Unconditionally enthusiastic',
          'Bored and indifferent'
        ],
        correctIndex: 1,
        explanation:
          'ผู้เขียนยอมรับข้อดี (สะดวก ไม่มีควันไอเสีย) แต่เน้นความกังวลเรื่องอุบัติเหตุบาดเจ็บที่พุ่งสูงและเตือนว่าต้องมีกฎจำกัดความเร็วและเลนเฉพาะ → น้ำเสียงคือ "Cautious and concerned" (ระมัดระวังและห่วงใยความปลอดภัย)'
      },
      {
        id: 'E6-H-06',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Cloze Test:\n"_______ the astronomy telescope was slightly damaged during delivery, the science club managed to repair the lens; _______, all students were able to observe Saturn\'s rings that evening."',
        options: [
          'Although / consequently',
          'Despite / however',
          'Because / nevertheless',
          'Unless / in contrast'
        ],
        correctIndex: 0,
        explanation:
          'ช่องแรกตามด้วยประโยคสมบูรณ์ (S+V) และขัดแย้งกับประโยคถัดมา (กล้องเสียหายเล็กน้อย แต่ชมรมก็ซ่อมเลนส์ได้) → "Although" | ช่องสองเป็นผลลัพธ์ (ดังนั้นนักเรียนทุกคนจึงได้ดูวงแหวนดาวเสาร์) → "consequently"'
      },
      {
        id: 'E6-H-07',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"For thousands of years, the Polynesian wayfinders crossed vast stretches of the Pacific Ocean in double-hulled canoes without compasses or charts. Instead, they memorized star paths rising on the horizon, tracked the flight patterns of seabirds returning to land at dusk, and felt subtle changes in ocean swells beneath their hulls. Modern voyages using these traditional methods have proven just how precise their navigation system truly was."\nWhich statement is NOT supported by the passage?',
        options: [
          'Polynesian navigators relied on stars, seabirds, and ocean swells.',
          'Modern voyages have confirmed the accuracy of traditional Polynesian navigation.',
          'Polynesian sailors used magnetic compasses to map the Pacific Ocean.',
          'Double-hulled canoes were used to travel across long distances of sea.'
        ],
        correctIndex: 2,
        explanation:
          'ประโยคแรกระบุชัดเจนว่า "without compasses or charts" (ไม่ใช้เข็มทิศหรือแผนที่เลย) ดังนั้นข้อที่บอกว่าใช้เข็มทิศแม่เหล็กจึงขัดแย้งกับบทความอย่างสิ้นเชิง'
      },
      {
        id: 'E6-H-08',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"Two common methods of preserving fruit are sun-drying and freeze-drying. While the former is inexpensive and relies solely on natural heat, the latter removes moisture at sub-zero temperatures, allowing berries to keep their original shape and crisp texture for years."\nWhat does "the former" refer to?',
        options: [
          'Freeze-drying',
          'Sub-zero temperatures',
          'Crisp texture',
          'Sun-drying'
        ],
        correctIndex: 3,
        explanation:
          'โครงสร้างคู่ "the former ... the latter ...": "the former" อ้างถึงสิ่งแรกที่กล่าวถึงในคู่ก่อนหน้า ซึ่งคือ "sun-drying" ส่วน "the latter" อ้างถึงสิ่งหลังคือ "freeze-drying"'
      },
      {
        id: 'E6-H-09',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Neither the principal (B) nor the two vice principals (C) was informed about (D) the sudden schedule change yesterday."',
        options: [
          '(A) Neither the principal',
          '(B) nor the two vice principals',
          '(C) was informed about',
          '(D) the sudden schedule change yesterday'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! ในโครงสร้าง "Neither A nor B" กริยาต้องผันตามประธานตัวหลัง (B) คือ "the two vice principals" (พหูพจน์) จึงต้องแก้ "was informed" เป็น "were informed"'
      },
      {
        id: 'E6-H-10',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Mangrove forests grow where rivers meet salty coastal waters, thriving in muddy soil that would kill most ordinary trees. Their tangled underwater roots trap sediments, filter pollutants, and serve as safe nurseries for young crabs and fish. Even more critically, dense mangrove belts absorb the force of storm surges, shielding coastal villages from destructive waves."\nWhat is the best title for this passage?',
        options: [
          'Why Ordinary Trees Cannot Grow Near Rivers',
          'Mangrove Forests: Nature\'s Coastal Protectors',
          'How to Catch Young Crabs in Muddy Soil',
          'The History of Storm Surges in Asia'
        ],
        correctIndex: 1,
        explanation:
          'บทความเน้นบทบาทสำคัญของป่าชายเลน (Mangrove forests) ในการกรองมลพิษ เป็นแหล่งอนุบาลสัตว์น้ำ และเป็นแนวกันคลื่นพายุปกป้องหมู่บ้านชายฝั่ง → "Mangrove Forests: Nature\'s Coastal Protectors"'
      },
      {
        id: 'E6-H-11',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Before the invention of the printing press in the 15th century, every book in Europe had to be copied slowly by hand onto parchment. Because a single volume could cost as much as a small farm, libraries were mostly limited to kings, monasteries, and wealthy scholars. Within decades of Gutenberg\'s press, however, book prices plummeted and literacy began spreading rapidly to ordinary townspeople."\nWhat can be logically inferred from this passage?',
        options: [
          'Ordinary townspeople had little access to books before the printing press existed.',
          'Gutenberg personally copied every book in Europe by hand.',
          'Kings refused to read books printed on Gutenberg\'s press.',
          'Parchment became cheaper than paper after the 15th century.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: ก่อนมีแท่นพิมพ์ หนังสือเล่มเดียวแพงเท่าฟาร์มเล็กๆ และจำกัดอยู่เฉพาะกษัตริย์ วัด และนักปราชญ์ผู้มั่งคั่ง → อนุมานได้ว่าชาวบ้านทั่วไปแทบไม่มีโอกาสเข้าถึงหนังสือเลยก่อนยุคแท่นพิมพ์'
      },
      {
        id: 'E6-H-12',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Although the mountain trail (B) was steep and slippery, (C) but every hiker reached (D) the viewpoint before sunrise."',
        options: [
          '(A) Although the mountain trail',
          '(B) was steep and slippery,',
          '(C) but every hiker reached',
          '(D) the viewpoint before sunrise'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! กับดักคำเชื่อมซ้อน (Double Conjunction): เมื่อใช้ "Although" ขึ้นต้นประโยคแล้ว ห้ามใช้ "but" ซ้ำในประโยคหลักอีก → ตัด "but" ออกเหลือ "every hiker reached"'
      },
      {
        id: 'E6-H-13',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"Unlike many fragile crops that wither during dry spells, quinoa is an extraordinarily resilient grain native to the Andes Mountains. It endures freezing nights, intense ultraviolet sunlight, and salty, nutrient-poor soil. Because quinoa also provides all nine essential amino acids, nutritionists view it as a valuable food source for a changing climate."\nWhat does the word "resilient" most closely mean in this context?',
        options: [
          'Unable to survive without heavy rain',
          'Capable of enduring harsh conditions',
          'Extremely expensive to harvest',
          'Grown only inside warm greenhouses'
        ],
        correctIndex: 1,
        explanation:
          'เบาะแสขัดแย้ง ("Unlike many fragile crops") + ตัวอย่างขยาย ("endures freezing nights, intense UV sunlight, salty soil") ชี้ชัดว่า "resilient" แปลว่า ทนทาน/ปรับตัวอยู่รอดได้ดีในสภาพแวดล้อมโหดร้าย'
      },
      {
        id: 'E6-H-14',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"When archaeologists excavated the ancient port city, they discovered Roman glass beads, Chinese porcelain shards, and Indian spice jars buried inside the exact same marketplace. Surprisingly, no weapons or signs of violent invasion were found anywhere in the ruins."\nWhat can archaeologists most reasonably conclude about this ancient port city?',
        options: [
          'It was destroyed during a fierce battle against Roman soldiers.',
          'Its people only knew how to manufacture porcelain.',
          'Its residents forbade foreign ships from entering the harbor.',
          'It served as a peaceful international trading hub connecting distant regions.'
        ],
        correctIndex: 3,
        explanation:
          'เบาะแส: พบลูกปัดแก้วโรมัน เครื่องลายครามจีน และไหเครื่องเทศอินเดียอยู่ในตลาดเดียวกัน แต่ไม่พบอาวุธหรือร่องรอยการรุกราน → อนุมานได้ว่าเป็นศูนย์กลางการค้านานาชาติที่สงบสุข'
      },
      {
        id: 'E6-H-15',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Cloze Test:\n"If the municipality _______ more shaded walkways last year, commuters would not have suffered so severely during the April heatwave."',
        options: [
          'built',
          'builds',
          'had built',
          'would build'
        ],
        correctIndex: 2,
        explanation:
          'ประโยคเงื่อนไขแบบที่ 3 (Third Conditional — สมมติเรื่องตรงข้ามความจริงในอดีต มี "last year" และ "would not have suffered"): โครงสร้างคือ If + Past Perfect (had + V3), S + would have + V3 → "had built"'
      },
      {
        id: 'E6-H-16',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Light pollution—the excessive artificial glow from streetlights, billboards, and skyscrapers—does more than block our view of the Milky Way. Migrating songbirds, which navigate by starlight at night, frequently become disoriented and collide with brightly lit glass towers. Meanwhile, newly hatched sea turtles may crawl toward glowing coastal hotels instead of the moonlit ocean. Switching to downward-shielded LED lamps is an easy step cities can take to protect nocturnal wildlife."\nWhat is the main purpose of this passage?',
        options: [
          'To explain how LED bulbs are manufactured in factories',
          'To describe the migration routes of sea turtles in winter',
          'To persuade tourists to stay in darker hotels near the beach',
          'To highlight the harmful effects of light pollution on wildlife and suggest a practical solution'
        ],
        correctIndex: 3,
        explanation:
          'ผู้เขียนชี้ผลกระทบของมลภาวะทางแสงต่อสัตว์ป่า (นกอพยพชนตึก ลูกเต่าทะเลคลานผิดทาง) แล้วปิดท้ายด้วยทางแก้ที่ทำได้จริง (ใช้โคมไฟ LED แบบมีฝาครอบส่องลงพื้น)'
      },
      {
        id: 'E6-H-17',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"Several European cities now offer free public buses on days when air pollution spikes above safe levels. Supporters point out that such initiatives encourage commuters to leave private cars at home and help clear the smog faster."\nWhat does "such initiatives" refer to?',
        options: [
          'Driving private cars during rush hour',
          'Measuring air pollution in European factories',
          'Offering free public buses on high-pollution days',
          'Banning all buses from entering city centers'
        ],
        correctIndex: 2,
        explanation:
          'คำว่า "such initiatives" (โครงการริเริ่มลักษณะนี้) อ้างถึงมาตรการในประโยคก่อนหน้า คือการเปิดให้ขึ้นรถเมล์สาธารณะฟรีในวันที่มลพิษทางอากาศพุ่งสูง'
      },
      {
        id: 'E6-H-18',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Bangkok is widely known as (B) one of the most vibrant city (C) in Southeast Asia, attracting (D) millions of visitors every year."',
        options: [
          '(A) Bangkok is widely known as',
          '(B) one of the most vibrant city',
          '(C) in Southeast Asia, attracting',
          '(D) millions of visitors every year'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! โครงสร้าง "one of the + ขั้นสูงสุด + คำนามพหูพจน์" (หนึ่งในบรรดาเมืองที่มีชีวิตชีวาที่สุด) คำนามหลัง one of ต้องเป็นพหูพจน์เสมอ → แก้ "city" เป็น "cities"'
      },
      {
        id: 'E6-H-19',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Octopuses are considered the most intelligent invertebrates on Earth. Unlike vertebrates, whose nervous systems are concentrated mostly in the head, roughly two-thirds of an octopus\'s neurons are located in its eight arms. This allows each arm to taste, touch, and solve simple problems—like unscrewing a jar lid—almost independently of the central brain."\nAccording to the passage, how is an octopus\'s nervous system different from that of vertebrates?',
        options: [
          'Octopuses have no central brain at all.',
          'Octopuses cannot taste or touch objects with their arms.',
          'Vertebrates have eight arms capable of opening jars.',
          'Most of an octopus\'s neurons are distributed in its arms rather than only in its head.'
        ],
        correctIndex: 3,
        explanation:
          'ประโยคที่สองระบุชัดเจนว่าสัตว์มีกระดูกสันหลังมีระบบประสาทกระจุกอยู่ในหัว แต่หมึกยักษ์มีเซลล์ประสาทราว 2 ใน 3 อยู่ในหนวดทั้งแปดเส้น'
      },
      {
        id: 'E6-H-20',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Despite receiving twelve rejection letters from publishers who claimed her detective story was \'too unusual for young readers,\' Lin kept revising her draft every weekend. Five years later, her novel sat at the top of the national bestseller list and was translated into fourteen languages."\nWhat lesson does Lin\'s story best illustrate?',
        options: [
          'Publishers always know which books will become bestsellers.',
          'Translating a book takes longer than writing it.',
          'Perseverance and belief in one\'s work can overcome repeated setbacks.',
          'Detective stories are unpopular among young readers.'
        ],
        correctIndex: 2,
        explanation:
          'เบาะแส: ถูกปฏิเสธถึง 12 ครั้งแต่ไม่ยอมแพ้ คอยปรับปรุงต้นฉบับทุกสุดสัปดาห์จนติดอันดับขายดีและแปล 14 ภาษา → สะท้อนข้อคิดเรื่องความเพียรพยายามและความเชื่อมั่นในงานของตน (Perseverance)'
      },
      {
        id: 'E6-H-21',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The scientist (B) which invention won (C) the international gold medal (D) will speak at our school assembly tomorrow."',
        options: [
          '(A) The scientist',
          '(B) which invention won',
          '(C) the international gold medal',
          '(D) will speak at our school assembly tomorrow'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! ต้องการ Relative Pronoun แสดงความเป็นเจ้าของ (นักวิทยาศาสตร์ "ผู้ซึ่งสิ่งประดิษฐ์ของเขา" ชนะเหรียญทอง) ต้องใช้ "whose invention" ไม่ใช่ "which invention"'
      },
      {
        id: 'E6-H-22',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"In conventional farming, farmers often plant a single crop across huge fields—a practice called monoculture. While monoculture simplifies harvesting with large machines, it leaves the entire field vulnerable if a single pest or plant disease arrives. Crop rotation, in contrast, alternates different plant families each season, naturally breaking pest cycles and replenishing soil nutrients."\nWhat does the word "conventional" in the first sentence mean?',
        options: [
          'Experimental and rare',
          'Forbidden by modern laws',
          'Completely organic and chemical-free',
          'Traditional and widely practiced'
        ],
        correctIndex: 3,
        explanation:
          'บริบทเปรียบเทียบการเกษตรแบบ "conventional" (แบบดั้งเดิม/ทั่วไปที่นิยมใช้กัน เช่น การปลูกพืชเชิงเดี่ยวด้วยเครื่องจักรใหญ่) กับ Crop rotation → "conventional" แปลว่า ตามแบบแผน/ทั่วไปที่นิยมทำกัน'
      },
      {
        id: 'E6-H-23',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"When the committee voted on building a new community skatepark, every single member raised a hand in favor. Even Mr. Chai, who had initially worried about afternoon noise, agreed once he saw the sound-absorbing hedge design."\nWhich statement is best supported by the passage?',
        options: [
          'The committee\'s final decision to approve the skatepark was unanimous.',
          'Mr. Chai voted against the skatepark because of noise.',
          'The skatepark will be open only during quiet midnight hours.',
          'Most committee members disagreed with the hedge design.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: "every single member raised a hand in favor" (สมาชิกทุกคนยกมือเห็นชอบ รวมถึงคุณชัยที่เคยกังวลเรื่องเสียงก็เห็นด้วยหลังเห็นแบบแนวพุ่มไม้ซับเสียง) → มติเป็นเอกฉันท์ ("unanimous")'
      },
      {
        id: 'E6-H-24',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Cloze Test:\n"Before signing up for the exchange program, students should carefully _______ the monthly living expenses, _______ some host cities are far more costly than others."',
        options: [
          'calculate / since',
          'ignore / unless',
          'cancel / although',
          'hesitate / therefore'
        ],
        correctIndex: 0,
        explanation:
          'ช่องแรก: นักเรียนควร "คำนวณ" ค่าครองชีพรายเดือนอย่างรอบคอบ ("calculate") | ช่องสอง: บอกเหตุผล ("เพราะว่า" เมืองเจ้าภาพบางแห่งมีค่าครองชีพสูงกว่ามาก) → "since" (= because)'
      },
      {
        id: 'E6-H-25',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"Antarctica is technically classified as the world\'s largest desert, even though it is covered in miles of ice. Scientists define a desert not by high temperatures, but by extremely low precipitation. Because the interior of Antarctica receives less than five centimeters of snowfall a year—similar to the Sahara\'s rainfall—it meets the scientific definition of a cold desert."\nWhy do scientists classify Antarctica as a desert?',
        options: [
          'Because its summer temperatures are as hot as the Sahara',
          'Because strong winds blow sand across its frozen surface',
          'Because it receives extremely little precipitation each year',
          'Because no humans have ever visited its interior'
        ],
        correctIndex: 2,
        explanation:
          'บทความอธิบายเกณฑ์ทางวิทยาศาสตร์ว่าทะเลทรายไม่ได้วัดจากความร้อน แต่ดูจากปริมาณหยาดน้ำฟ้า (precipitation) ที่ต่ำมาก ซึ่งตอนในของแอนตาร์กติกามีหิมะตกน้อยกว่า 5 ซม./ปี'
      },
      {
        id: 'E6-H-26',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Many advertisers display huge \'50% OFF\' banners right next to items whose original prices were quietly raised the week before. Shoppers who track prices over time quickly notice that the \'bargain\' costs almost the same as usual."\nWhat is the author\'s main purpose in writing this passage?',
        options: [
          'To praise stores for offering generous 50% discounts',
          'To explain how to print large colorful banners',
          'To warn shoppers to be skeptical of misleading discount signs',
          'To encourage consumers to buy items every single week'
        ],
        correctIndex: 2,
        explanation:
          'ผู้เขียนเปิดโปงกลยุทธ์ตั้งราคาหลอกก่อนติดป้ายลด 50% และชี้ว่าคนที่ติดตามราคาจะรู้ทัน → จุดประสงค์คือเตือนผู้บริโภคให้รอบคอบและอย่าหลงเชื่อป้ายลดราคาที่ชวนเข้าใจผิด'
      },
      {
        id: 'E6-H-27',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Because of the sudden power failure (B) lasted nearly three hours, (C) the science fair judges had to postpone (D) the robotics demonstrations."',
        options: [
          '(A) Because of the sudden power failure',
          '(B) lasted nearly three hours,',
          '(C) the science fair judges had to postpone',
          '(D) the robotics demonstrations'
        ],
        correctIndex: 0,
        explanation:
          'ตอบ (A)! ประโยคแรกมีทั้งประธาน ("the sudden power failure") และกริยาแท้ ("lasted") ครบเป็นประโยคสมบูรณ์ (Clause) จึงห้ามใช้ "Because of" ต้องแก้เป็น "Because"'
      },
      {
        id: 'E6-H-28',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Mycorrhizal fungi form microscopic thread-like networks underground that connect the roots of different forest trees. Through this \'Wood Wide Web,\' older, taller trees can send extra carbon sugars to shaded seedlings struggling to survive. In return, the fungi receive nourishment from the trees while supplying hard-to-reach minerals like phosphorus."\nWhat is the main idea of this passage?',
        options: [
          'Forest trees compete fiercely to kill shaded seedlings.',
          'Phosphorus is harmful to the roots of tall trees.',
          'Underground fungi and forest trees cooperate by exchanging nutrients through root networks.',
          'Scientists invented the internet by copying forest mushrooms.'
        ],
        correctIndex: 2,
        explanation:
          'ทั้งย่อหน้าอธิบายความสัมพันธ์แบบพึ่งพาอาศัยกันระหว่างเชื้อราไมคอร์ไรซาใต้ดินกับต้นไม้ในป่าในการแลกเปลี่ยนน้ำตาลและแร่ธาตุผ่านเครือข่ายราก'
      },
      {
        id: 'E6-H-29',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"While reviewing the student council\'s recycling report, Ms. Kanya circled three percentages in red ink and wrote, \'Where did these figures come from? Please attach the original survey sheet before Monday\'s presentation.\'"\nWhat can we infer about the recycling report?',
        options: [
          'It had too many original survey sheets attached to it.',
          'It was already approved for Monday\'s presentation without changes.',
          'It lacked clear evidence or source data to back up some of its numbers.',
          'Ms. Kanya preferred green ink over red ink.'
        ],
        correctIndex: 2,
        explanation:
          'เบาะแส: ครูวงกลมตัวเลขเปอร์เซ็นต์ 3 จุดแล้วถามว่า "ตัวเลขเหล่านี้มาจากไหน กรุณาแนบแบบสำรวจต้นฉบับ" → อนุมานได้ว่ารายงานยังขาดแหล่งที่มาหรือหลักฐานรองรับตัวเลขดังกล่าว'
      },
      {
        id: 'E6-H-30',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Having moved from Chiang Rai to Bangkok, (B) Niran is still not used to (C) commute for an hour (D) in heavy morning traffic."',
        options: [
          '(A) Having moved from Chiang Rai to Bangkok,',
          '(B) Niran is still not used to',
          '(C) commute for an hour',
          '(D) in heavy morning traffic'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! โครงสร้าง "be used to" (เคยชินกับ) มี "to" เป็นบุพบท ต้องตามด้วยคำนามหรือ Gerund (V-ing) เสมอ (ต่างจาก used to + V1 ที่แปลว่าเคยทำในอดีต) → แก้ "commute" เป็น "commuting"'
      },
      {
        id: 'E6-H-31',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"The Rosetta Stone, uncovered in Egypt in 1799, carries the exact same royal decree carved in three scripts: Egyptian hieroglyphs, Demotic script, and Ancient Greek. Because scholars could already read Ancient Greek, they used it as a key to crack the long-forgotten code of hieroglyphs in 1822. Without this single granite slab, much of ancient Egyptian history might still remain unreadable today."\nWhy was the Rosetta Stone historically priceless?',
        options: [
          'It was carved entirely out of solid gold by Greek kings.',
          'It contained the oldest map of the Nile River.',
          'It proved that Ancient Greeks built the Egyptian pyramids in 1799.',
          'Its parallel Ancient Greek text enabled scholars to decipher Egyptian hieroglyphs.'
        ],
        correctIndex: 3,
        explanation:
          'ประโยคที่สองระบุชัดเจนว่าเพราะมีข้อความเดียวกันในภาษากรีกโบราณซึ่งนักวิชาการอ่านออกอยู่แล้ว จึงใช้เป็นกุญแจไขรหัสอักษรภาพไฮเออโรกลิฟิกของอียิปต์ได้สำเร็จ'
      },
      {
        id: 'E6-H-32',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Some lizards can detach their own tails when seized by a predator. The detached tail continues to wiggle on the ground, distracting the hunter while the lizard escapes to safety. Although the reptile can grow a replacement over several months, it requires a huge amount of stored energy."\nWhat does the word "it" in the last sentence refer to?',
        options: [
          'The predator',
          'Escaping into a burrow',
          'The wiggling ground',
          'Growing a replacement tail'
        ],
        correctIndex: 3,
        explanation:
          'ย้อนดูอนุประโยคหน้า: "Although the reptile can grow a replacement over several months, it requires a huge amount of stored energy." สิ่งที่ต้องใช้พลังงานสะสมมหาศาลคือ "การงอกหางใหม่ทดแทน" (Growing a replacement tail)'
      },
      {
        id: 'E6-H-33',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Cloze Test:\n"The documentary was so _______ that even students who normally dislike history stayed completely _______ from beginning to end."',
        options: [
          'captivating / engaged',
          'captivated / engaging',
          'boring / excited',
          'confused / confusing'
        ],
        correctIndex: 0,
        explanation:
          'ช่องแรกขยายสารคดี (สิ่งของที่ "น่าดึงดูดใจ" → -ing: captivating) | ช่องสองขยายความรู้สึกของนักเรียน (รู้สึก "จดจ่อ/มีส่วนร่วม" → -ed: engaged)'
      },
      {
        id: 'E6-H-34',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Deep beneath the Arctic permafrost on Norway\'s Svalbard archipelago lies the Global Seed Vault. Built inside a solid sandstone mountain, the facility stores over a million backup seed samples from crop gene banks worldwide. If war, natural disasters, or crop diseases ever wipe out a regional food supply, countries can withdraw their duplicate seeds to restart agriculture."\nWhat is the best title for this passage?',
        options: [
          'Why Norway Has the Coldest Mountains in Europe',
          'The Most Dangerous Natural Disasters in History',
          'How Farmers Plant Seeds Inside Sandstone Caves',
          'The Svalbard Vault: A Safety Backup for the World\'s Crops'
        ],
        correctIndex: 3,
        explanation:
          'บทความอธิบายคลังเมล็ดพันธุ์โลกที่สฟาลบาร์ซึ่งเก็บเมล็ดพันธุ์สำรองกว่าล้านตัวอย่างไว้เป็นหลักประกันความปลอดภัยทางอาหารของโลกยามเกิดภัยพิบัติหรือสงคราม'
      },
      {
        id: 'E6-H-35',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"During a blind taste test, forty volunteers drank the exact same brand of bottled mineral water from two glasses: one labeled \'Rare Alpine Spring\' and the other labeled \'Municipal Tap Water.\' Over 80 percent of participants insisted the \'Alpine\' glass tasted noticeably fresher and smoother."\nWhat conclusion does this experiment best support?',
        options: [
          'Bottled alpine water is chemically healthier than tap water.',
          'Eighty percent of volunteers preferred drinking from plastic bottles.',
          'Municipal tap water always contains unpleasant minerals.',
          'People\'s expectations and labels can strongly influence how they perceive taste.'
        ],
        correctIndex: 3,
        explanation:
          'เบาะแส: น้ำทั้งสองแก้วเป็นน้ำยี่ห้อเดียวกันเป๊ะ แต่ผู้ทดสอบกว่า 80% ยืนยันว่าแก้วที่ติดป้ายหรูอร่อยและสดชื่นกว่า → สรุปได้ว่าความคาดหวังและฉลากมีอิทธิพลอย่างมากต่อการรับรู้รสชาติของมนุษย์'
      },
      {
        id: 'E6-H-36',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Please return back (B) all borrowed laboratory goggles (C) to the supply cabinet (D) before leaving the room."',
        options: [
          '(A) Please return back',
          '(B) all borrowed laboratory goggles',
          '(C) to the supply cabinet',
          '(D) before leaving the room'
        ],
        correctIndex: 0,
        explanation:
          'ตอบ (A)! กับดักคำฟุ่มเฟือย (Redundancy): คำว่า "return" แปลว่า "นำกลับมาคืน" อยู่แล้ว ห้ามใส่ "back" ซ้ำซ้อนอีก → แก้เป็น "Please return"'
      },
      {
        id: 'E6-H-37',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"While honey never spoils when kept sealed, historians were still amazed to discover 3,000-year-old pots of edible honey in ancient Egyptian tombs. Honey\'s extraordinary shelf life comes from its low moisture content and natural acidity, which make it nearly impossible for bacteria to survive. Bees also add a special enzyme that releases small amounts of hydrogen peroxide, further preventing decay."\nWhich factor is NOT mentioned as a reason why honey lasts so long?',
        options: [
          'Its very low moisture content',
          'Its natural acidity',
          'A special bee enzyme that produces hydrogen peroxide',
          'Storing honey inside freezing underground vaults'
        ],
        correctIndex: 3,
        explanation:
          'บทความระบุ 3 ปัจจัย: ความชื้นต่ำ (low moisture), ความเป็นกรดตามธรรมชาติ (natural acidity), และเอนไซม์จากผึ้งที่ปล่อยไฮโดรเจนเปอร์ออกไซด์ ไม่ได้กล่าวถึงการแช่แข็งในห้องใต้ดินเลย!'
      },
      {
        id: 'E6-H-38',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Astronomers noticed that a distant star dimmed slightly at regular intervals of every eleven days. Since stars do not simply switch off on schedule, the team suspected that an unseen planet was passing directly across the star\'s face from Earth\'s viewpoint."\nWhat can we infer about how astronomers detect some distant planets?',
        options: [
          'They can detect planets indirectly by measuring regular dips in a star\'s brightness.',
          'They send astronauts directly to every distant star every eleven days.',
          'They only look for stars that completely burn out.',
          'They listen for radio signals broadcast by planets.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: ดาวฤกษ์ริบหรี่ลงเป็นจังหวะสม่ำเสมอทุก 11 วัน ทำให้นักดาราศาสตร์สันนิษฐานว่ามีดาวเคราะห์โคจรตัดหน้า → อนุมานได้ว่านักดาราศาสตร์ตรวจจับดาวเคราะห์ทางอ้อมจากการวัดความสว่างของดาวฤกษ์ที่ลดลงเป็นรอบ (Transit method)'
      },
      {
        id: 'E6-H-39',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Cloze Test:\n"A large number of rare orchids _______ discovered in the northern sanctuary last month, whereas the number of illegal loggers _______ dropped significantly."',
        options: ['was / have', 'is / had', 'has been / were', 'were / has'],
        correctIndex: 3,
        explanation:
          'กับดักคู่ A number of vs The number of! "A large number of + N พหูพจน์" ใช้กริยาพหูพจน์ + มี "last month" (Past Passive) → "were" | ส่วน "the number of + N พหูพจน์" ถือเป็นเอกพจน์ → "has" (has dropped)'
      },
      {
        id: 'E6-H-40',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Before synthetic dyes were invented in 1856, Tyrian purple—extracted from thousands of tiny Mediterranean sea snails—was worth more than its weight in silver. Because producing even a single gram required immense labor, Roman laws strictly reserved purple garments for emperors and high senators. That ancient scarcity explains why purple is still associated with royalty today."\nWhat does the word "scarcity" in the last sentence mean?',
        options: [
          'Abundance and low price',
          'Rarity and limited supply',
          'Bright chemical shine',
          'Unpleasant ocean odor'
        ],
        correctIndex: 1,
        explanation:
          'บริบท: สีย้อมสีม่วงต้องสกัดจากหอยทะเลนับพันตัว มีค่ามากกว่าเงิน และสงวนไว้เฉพาะจักรพรรดิ → "scarcity" แปลว่า ความหายาก/มีอยู่อย่างจำกัด (rarity and limited supply)'
      },
      {
        id: 'E6-H-41',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"To prevent museum paintings from fading, curators keep exhibition galleries dimly lit and maintain strict humidity controls. Visitors who complain that the rooms feel slightly dark often change their minds once they learn that intense sunlight can permanently bleach centuries-old pigments."\nWhy do visitors usually stop complaining about the dim lighting?',
        options: [
          'They are given bright flashlights at the entrance.',
          'They understand that dim light is necessary to preserve the historic artwork.',
          'The museum lowers ticket prices for dark rooms.',
          'Curators turn on bright spotlights whenever visitors ask.'
        ],
        correctIndex: 1,
        explanation:
          'ประโยคสุดท้ายระบุว่าผู้เข้าชมมักเปลี่ยนใจเมื่อรู้ว่าแสงจ้าจะทำให้สีภาพวาดโบราณซีดจางถาวร → พวกเขาเข้าใจว่าแสงสลัวจำเป็นต่อการอนุรักษ์งานศิลปะล้ำค่า'
      },
      {
        id: 'E6-H-42',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The laboratory equipment (B) purchased for the biology department (C) have already arrived (D) and will be installed tomorrow."',
        options: [
          '(A) The laboratory equipment',
          '(B) purchased for the biology department',
          '(C) have already arrived',
          '(D) and will be installed tomorrow'
        ],
        correctIndex: 2,
        explanation:
          'ตอบ (C)! "equipment" (อุปกรณ์) เป็นคำนามนับไม่ได้ (Uncountable Noun) จึงต้องใช้กริยาเอกพจน์เสมอ → แก้ "have already arrived" เป็น "has already arrived"'
      },
      {
        id: 'E6-H-43',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Many people assume that multitasking—such as answering chat messages while studying math—saves time. However, cognitive psychologists explain that the human brain cannot truly focus on two complex tasks simultaneously; instead, it rapidly switches back and forth. Every switch carries a \'mental cost\' that increases errors and makes homework take longer overall."\nWhich statement best captures the main idea of this passage?',
        options: [
          'Answering chat messages improves mathematical accuracy.',
          'Rapid task-switching hurts focus, causes more mistakes, and wastes time.',
          'Psychologists recommend studying math only on weekends.',
          'The human brain can easily perform five complex tasks at the exact same moment.'
        ],
        correctIndex: 1,
        explanation:
          'บทความหักล้างความเชื่อเรื่อง Multitasking โดยอธิบายว่าสมองสลับงานไปมาอย่างรวดเร็วซึ่งมีต้นทุนทางความคิด ทำให้ผิดพลาดมากขึ้นและเสียเวลาทำการบ้านนานขึ้น'
      },
      {
        id: 'E6-H-44',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Read the passage:\n"Several coastal towns have replaced concrete seawalls with restored oyster reefs. Not only do these living structures weaken incoming waves just as effectively as concrete, but each adult oyster also filters up to 50 gallons of murky water a day."\nWhat does the phrase "these living structures" refer to?',
        options: [
          'Concrete seawalls',
          'Coastal towns',
          'Incoming waves',
          'Restored oyster reefs'
        ],
        correctIndex: 3,
        explanation:
          '"these living structures" (โครงสร้างที่มีชีวิตเหล่านี้) เปรียบเทียบตรงข้ามกับกำแพงคอนกรีต และอ้างถึงแนวหอยนางรมที่ฟื้นฟูขึ้นใหม่ ("restored oyster reefs") ในประโยคแรก'
      },
      {
        id: 'E6-H-45',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Cloze Test:\n"The robotics prototype failed its first water-resistance test; _______, the young inventors refused to give up and redesigned the waterproof seal within two days."',
        options: [
          'nevertheless',
          'moreover',
          'consequently',
          'for instance'
        ],
        correctIndex: 0,
        explanation:
          'หน้าช่องว่าง: ต้นแบบไม่ผ่านการทดสอบกันน้ำ (แง่ลบ) | หลังช่องว่าง: นักประดิษฐ์รุ่นเยาว์ไม่ยอมแพ้และออกแบบซีลกันน้ำใหม่ใน 2 วัน (ขัดแย้งกัน) + มี ; ___, → ใช้ "nevertheless" (อย่างไรก็ตาม/ถึงกระนั้น)'
      },
      {
        id: 'E6-H-46',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Main Idea & Supporting Details',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"Traditional Thai Benjarong porcelain gets its name from Sanskrit words meaning \'five colors.\' Crafted originally for the royal court during the Ayutthaya period, each piece is painstakingly hand-painted in symmetrical floral and flame patterns before being fired multiple times in a kiln. Today, skilled artisans in Samut Sakhon keep this centuries-old craft alive for collectors worldwide."\nWhich statement is TRUE according to the passage?',
        options: [
          'Benjarong porcelain was first created using modern factory machines.',
          'The name "Benjarong" comes from Sanskrit words meaning "five colors."',
          'Each Benjarong piece is painted only once and never placed in a kiln.',
          'Artisans stopped making Benjarong after the Ayutthaya period ended.'
        ],
        correctIndex: 1,
        explanation:
          'ประโยคแรกระบุตรงตัวว่า "Benjarong porcelain gets its name from Sanskrit words meaning \'five colors.\'" (เบญจรงค์มาจากคำสันสกฤตที่แปลว่าห้าสี) ส่วนข้ออื่นขัดกับข้อมูลในบทความ'
      },
      {
        id: 'E6-H-47',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Read the passage:\n"When Dr. Arun announced that the village clinic would finally receive solar-powered refrigerators, the nurses exchanged relieved glances. Previously, every monsoon outage had forced them to drive two hours over muddy roads just to save temperature-sensitive vaccines."\nWhy did the nurses exchange relieved glances?',
        options: [
          'They would no longer have to make risky emergency trips to protect vaccines during blackouts.',
          'They wanted to close the village clinic during the monsoon season.',
          'They disliked driving new ambulances on paved highways.',
          'Solar panels would make the clinic brighter for evening parties.'
        ],
        correctIndex: 0,
        explanation:
          'เบาะแส: แต่เดิมเวลาไฟดับช่วงมรสุม พยาบาลต้องขับรถฝ่าถนนโคลนนาน 2 ชั่วโมงเพื่อรักษาอุณหภูมิวัคซีน พอได้ตู้เย็นพลังงานแสงอาทิตย์จึงมองตากันอย่างโล่งอกเพราะไม่ต้องเสี่ยงเดินทางฉุกเฉินอีก'
      },
      {
        id: 'E6-H-48',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) The bridge connecting the two islands (B) was designing by (C) a renowned Thai architect (D) more than twenty years ago."',
        options: [
          '(A) The bridge connecting the two islands',
          '(B) was designing by',
          '(C) a renowned Thai architect',
          '(D) more than twenty years ago'
        ],
        correctIndex: 1,
        explanation:
          'ตอบ (B)! สะพานไม่สามารถออกแบบตัวเองได้ ต้อง "ถูกออกแบบโดย" สถาปนิก (Passive Voice: was/were + V3) → แก้ "was designing by" เป็น "was designed by"'
      },
      {
        id: 'E6-H-49',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Inference & Reference',
        bloom: 'application',
        sourceStyle: 'EP ม.1',
        prompt:
          'Read the passage:\n"In a groundbreaking study, researchers trained golden retrievers to sniff out a rare fungal disease attacking avocado orchards weeks before any visible spots appeared on the leaves. Early detection allowed growers to treat affected trees immediately and save thousands of healthy ones nearby."\nWhat does the word "ones" in the last sentence refer to?',
        options: [
          'Golden retrievers',
          'Visible leaf spots',
          'Avocado trees',
          'Researchers'
        ],
        correctIndex: 2,
        explanation:
          'คำสรรพนามพหูพจน์ "ones" แทนคำนามนับได้พหูพจน์ที่กล่าวถึงก่อนหน้าในประโยคเดียวกัน คือ "trees" ("treat affected trees... and save thousands of healthy [avocado] trees nearby")'
      },
      {
        id: 'E6-H-50',
        moduleId: 'E6',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Cloze Test & Error Identification',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt:
          'Error Identification — Choose the incorrect part:\n"(A) Hardly had the concert began (B) when a sudden downpour (C) sent hundreds of listeners (D) hurrying under the canvas tents."',
        options: [
          '(A) Hardly had the concert began',
          '(B) when a sudden downpour',
          '(C) sent hundreds of listeners',
          '(D) hurrying under the canvas tents'
        ],
        correctIndex: 0,
        explanation:
          'ตอบ (A)! โครงสร้าง Inversion "Hardly + had + S + V3 ... when + Past Simple" กริยาหลัง "had" ต้องเป็นช่อง 3 (Past Participle) → แก้ "began" (V2) เป็น "begun" (V3)!'
      }
    ]
  }
};
