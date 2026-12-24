import type { ModuleContentPack } from '../../types';

export const E5_PACK: ModuleContentPack = {
  moduleId: 'E5',
  contentStatus: 'full_pilot',
  lessonCards: [
    {
      id: 'e5-c1',
      tag: 'Card 1/6 · Greetings, Introductions & Farewells',
      title: 'ทักทาย แนะนำตัว และบอกลาอย่างมือโปร (พร้อมกับดัก How do you do?)',
      body: 'ข้อสอบเข้า ม.1 ชอบวัดความแตกต่างระหว่างการทักทาย "ครั้งแรก" (ทางการ/สุภาพ) กับการทักทาย "เพื่อนสนิท" หรือคนที่ไม่ได้เจอกันนาน รวมถึงสำนวนบอกลาให้เหมาะกับโอกาส!',
      highlight:
        'พบกันครั้งแรก (ทางการ): "How do you do?" → ต้องตอบกลับว่า "How do you do?" (ห้ามตอบ I\'m fine!)\nพบกันครั้งแรก (ทั่วไป): "Nice to meet you." / "Pleased to meet you." → "Nice to meet you, too."\nไม่เจอกันนาน: "Long time no see!" / "How have you been?" → "I\'ve been great, thanks! And you?"\nแนะนำเพื่อน: "A, this is my friend, B." / "I\'d like you to meet B."\nบอกลา: "Take care!" / "Catch you later!" / "Have a safe trip!" / "Keep in touch!"',
      example: {
        prompt: 'Mr. Somchai: "Good morning, Mrs. Green. How do you do?"\nMrs. Green: "_______________________"',
        solution: 'ตอบ "How do you do?" เพราะเป็นสำนวนทักทายอย่างเป็นทางการเมื่อพบกันครั้งแรก ไม่ใช่คำถามถามสารทุกข์สุกดิบ!'
      },
      tip: 'จำขึ้นใจ! "How do you do?" ≠ "How are you?" ถ้าโจทย์ให้ผู้ใหญ่แนะนำตัวกันครั้งแรกแล้วถาม How do you do? ให้ตอบ How do you do? เสมอ!'
    },
    {
      id: 'e5-c2',
      tag: 'Card 2/6 · Polite Requests & "Would you mind...?" Trap',
      title: 'ขอร้อง–ขออนุญาตอย่างสุภาพ & กับดักอันดับ 1 "Would you mind...?"',
      body: 'โครงสร้างขออนุญาตและขอความช่วยเหลือที่สุภาพมากในข้อสอบสาธิตฯ และ Gifted คือ "Would you mind + V-ing?" (คุณจะรังเกียจไหมถ้าจะช่วย...) และ "Do you mind if I + V1?" (คุณจะรังเกียจไหมถ้าฉัน...) ซึ่งคำตอบ "ยินดี/อนุญาต" จะดูเหมือนคำปฏิเสธ!',
      highlight:
        'ขอร้องสุภาพ: Could you please + V1? / Would you mind + V-ing? (เช่น Would you mind opening the window?)\nขออนุญาตสุภาพ: May I + V1? / Do you mind if I + V1? (เช่น Do you mind if I sit here?)\nตอบ "อนุญาต / ยินดีทำให้อย่างเต็มใจ" (แปลว่า ไม่รังเกียจเลย!): "Not at all!" / "Of course not!" / "No, go right ahead!" / "Certainly not!"\nตอบ "ปฏิเสธอย่างสุภาพ": "I\'m afraid I can\'t..." / "I\'d love to, but..." / "Actually, I\'d rather you didn\'t."',
      example: {
        prompt: 'A: "Would you mind turning down the music a little?"\nB: "_______________________" (B ยินดีเบาเสียงให้)',
        solution: 'ตอบ "Not at all." หรือ "Of course not." เพราะ mind แปลว่า รังเกียจ → ไม่รังเกียจเลย = ยินดีทำให้!'
      },
      tip: 'ตัวลวงออกสอบทุกปี! ถ้าตอบ "Yes, of course!" กับคำถาม "Would you mind...?" แปลว่า "ใช่ ฉันรังเกียจมาก (ไม่ทำให้/ไม่อนุญาต)!" ระวังห้ามหลงกลเด็ดขาด!'
    },
    {
      id: 'e5-c3',
      tag: 'Card 3/6 · Apologies, Thanks, Sympathy & Encouragement',
      title: 'ขอโทษ ขอบคุณ แสดงความยินดี เสียใจ และให้กำลังใจให้ตรงบริบท!',
      body: 'โจทย์สถานการณ์จะดูว่านักเรียนเลือกคำตอบได้ตรงกับ "อารมณ์และความรู้สึก" ของคู่สนทนาหรือไม่ เช่น เมื่อเพื่อนทำของตก เพื่อนสอบติด เพื่อนเสียใจ หรือกำลังจะขึ้นเวทีแข่งขัน:',
      highlight:
        'ตอบรับคำขอบคุณ (Thank you): You\'re welcome. / My pleasure. / Don\'t mention it. / Anytime. / Not at all.\nตอบรับคำขอโทษ (I\'m sorry): Never mind. / That\'s all right. / No worries. / Don\'t worry about it. / Forget it.\nแสดงความยินดี: Congratulations! / Good for you! / Well done! / I\'m so proud of you!\nแสดงความเสียใจ/เห็นใจ: I\'m sorry to hear that. / That\'s too bad. / What a pity! / My condolences.\nให้กำลังใจ/อวยพร: Break a leg! (โชคดีนะ — ก่อนขึ้นเวที/แข่ง) / Fingers crossed! (ขอให้สมหวัง) / Cheer up! / Hang in there!',
      example: {
        prompt: 'Ploy: "I\'m really nervous about my violin audition in ten minutes."\nRose: "Don\'t worry, you\'ve practiced so hard. _______________________"',
        solution: 'ตอบ "Break a leg!" หรือ "Fingers crossed!" ซึ่งแปลว่าขอให้โชคดี/ทำได้เยี่ยม ไม่ใช่คำแช่ง!'
      },
      tip: 'แยกให้ออก! "Never mind" ใช้ปลอบเวลาคนอื่นขอโทษหรือทำพลาดเล็กน้อย (ไม่เป็นไรนะ) แต่ห้ามใช้ "Never mind" ตอบคำขอบคุณ!'
    },
    {
      id: 'e5-c4',
      tag: 'Card 4/6 · Real-Life Situations (6 สถานที่ออกสอบบ่อย)',
      title: 'คีย์เวิร์ดบทสนทนา 6 สถานการณ์จริง: ร้านอาหาร หมอ ร้านค้า สนามบิน โทรศัพท์ ถามทาง',
      body: 'ข้อสอบเข้า ม.1 มักตั้งสถานการณ์ในชีวิตประจำวัน 6 ฉากหลัก แค่จับคำสำคัญ (Keywords) ของบทสนทนาได้ ก็จะเดาคำถามหรือคำตอบที่เหมาะสมที่สุดได้ทันที!',
      highlight:
        '1) ร้านอาหาร: "Are you ready to order?" / "Here you go." / "Check, please." / "Keep the change." / "For here or to go?"\n2) โรงพยาบาล/คลินิก: "What seems to be the problem?" / "What\'s the matter?" / "How long have you had these symptoms?" / "Take this medicine after meals."\n3) ร้านค้า: "May I help you?" / "I\'m just looking, thanks." / "Can I try this on?" / "What size do you wear?" / "It fits you well."\n4) สนามบิน: "May I see your passport and boarding pass?" / "Window or aisle seat?" / "Boarding at Gate 5."\n5) โทรศัพท์: "May I speak to...?" / "Speaking." (กำลังพูดสายอยู่) / "Hold on a second." / "Would you like to leave a message?" / "Sorry, you have the wrong number."\n6) ถามทาง: "Excuse me, could you tell me the way to...?" / "Go straight ahead." / "Turn left at the intersection." / "It\'s across from / opposite the bank."',
      example: {
        prompt: 'Caller: "Hello, could I speak to Pim, please?"\nPim: "_______________________"',
        solution: 'เมื่อคนรับสายคือเจ้าตัว (Pim) เอง ต้องตอบว่า "Speaking." หรือ "This is Pim speaking." (ห้ามตอบ I am Pim เฉยๆ แบบแปลตรงตัว!)'
      },
      tip: 'ในร้านค้า ถ้าพนักงานถาม "Can I help you?" แล้วเราแค่อยากเดินดูก่อน ให้ตอบอย่างสุภาพว่า "No, thank you. I\'m just looking."'
    },
    {
      id: 'e5-c5',
      tag: 'Card 5/6 · M.1 Idioms & Phrasal Verbs ยอดฮิต',
      title: 'คลังสำนวน (Idioms) & กริยาวลี (Phrasal Verbs) ที่ห้ามแปลตรงตัว!',
      body: 'สำนวนและ Phrasal Verbs มักมีความหมายเชิงเปรียบเทียบที่ต่างจากคำศัพท์เดิมโดยสิ้นเชิง ข้อสอบสาธิตฯ และ Gifted ชอบฝังไว้ในบทสนทนาเพื่อให้เดาความหมายจากบริบท:',
      highlight:
        'Idioms ออกสอบบ่อย:\n• a piece of cake = ง่ายมาก | once in a blue moon = นานๆ ครั้ง | under the weather = ไม่สบาย/ครั่นเนื้อครั่นตัว\n• hit the books = ตั้งใจอ่านหนังสืออย่างหนัก | cost an arm and a leg = แพงหูฉี่ | rain cats and dogs = ฝนตกหนักมาก\n• spill the beans = เผลอเปิดเผยความลับ | bite the bullet = กัดฟันสู้/ยอมทำสิ่งที่ยาก | on cloud nine = ดีใจสุดขีด | a blessing in disguise = โชคร้ายที่กลายเป็นดี\nPhrasal Verbs ออกสอบบ่อย:\n• give up = ยอมแพ้ | put off = เลื่อนออกไป | call off = ยกเลิก | run out of = หมด (เกลี้ยง)\n• look after = ดูแล | get along with = เข้ากันได้ดีกับ | look forward to = ตั้งตารอ | get over = หายจากป่วย/ทำใจได้\n• put up with = อดทนต่อ | turn down = ปฏิเสธ/ลดเสียง | come across = บังเอิญเจอ(ของ) | run into = บังเอิญเจอ(คน)',
      example: {
        prompt: 'The outdoor concert was _______ because it was raining cats and dogs.',
        solution: 'ฝนตกหนักมาก (raining cats and dogs) คอนเสิร์ตกลางแจ้งจึงถูก "ยกเลิก" (called off) หรือ "เลื่อน" (put off)!'
      },
      tip: 'จำคู่ตรงข้าม/ใกล้เคียงให้แม่น: put off = เลื่อนเวลา (postpone) แต่ call off = ยกเลิกไปเลย (cancel)!'
    },
    {
      id: 'e5-c6',
      tag: 'Card 6/6 · Signs, Notices, Labels & Timetables',
      title: 'ถอดรหัสป้ายประกาศ ฉลากยา และตารางเวลา — เก็บคะแนนเต็มทุกสนาม!',
      body: 'โจทย์ป้ายประกาศ (Signs & Notices) ไม่ได้ถามแค่คำแปล แต่ถาม "ความหมายแฝง" ว่าป้ายนี้พบที่ไหน ใครทำได้/ห้ามทำอะไร รวมถึงการอ่านฉลากยา ประกาศโรงเรียน และตารางเวลาที่มีเงื่อนไขย่อย (Footnotes)!',
      highlight:
        'ป้ายออกสอบทุกปี:\n• OUT OF ORDER = เครื่องเสีย/ใช้งานไม่ได้ | KEEP OFF THE GRASS = ห้ามเดินลัดสนามหญ้า\n• MIND YOUR STEP / WATCH YOUR STEP = ระวังสะดุด/ระวังก้าวพลาด | FRAGILE = แตกหักง่าย (ระวังแตก)\n• NO LITTERING = ห้ามทิ้งขยะ | BEWARE OF THE DOG = ระวังสุนัขดุ | STAFF ONLY = เฉพาะเจ้าหน้าที่\n• ADMISSION FREE = เข้าชมฟรี | NO VACANCY = ห้องพักเต็มแล้ว | PULL / PUSH = ดึง / ผลัก\nเทคนิคอ่าน Notice/Label/Timetable: เช็ก 4 จุดสำคัญเสมอ → Who (ใคร), When (วันเวลา/วันปิด), Rule/Exception (ข้อยกเว้น/ดอกจัน *), และ Limit (จำนวนจำกัด/อายุ/ส่วนสูง)',
      example: {
        prompt: 'You see a sign "OUT OF ORDER" taped on a school water dispenser. What does it mean?',
        solution: 'แปลว่าตู้กดน้ำเครื่องนี้ "เสีย/ใช้งานไม่ได้ชั่วคราว" (It is broken / not working right now) ไม่ใช่แปลว่าน้ำหมดออเดอร์!'
      },
      tip: 'เวลาอ่านตารางรถไฟ ฉลากยา หรือป้ายโปรโมชัน ให้กวาดตาหาคำว่า EXCEPT, EXCLUDING, UNDER, MAXIMUM และเครื่องหมาย * ด้านล่างเสมอ เพราะคำตอบข้อสอบ Gifted ชอบซ่อนอยู่ตรงนั้น!'
    }
  ],
  games: {
    stage1Swipe: {
      title: 'ด่าน 1: Swipe Conversation & Idioms ใช่หรือมั่ว?',
      subtitle: 'ปัดขวาถ้าใช้สำนวน บทสนทนา หรือแปลป้ายได้ถูกต้อง ปัดซ้ายถ้าเป็นกับดัก!',
      items: [
        {
          id: 'e5-sw1',
          statement: 'เมื่อพบผู้ใหญ่ครั้งแรกและท่านทักว่า "How do you do?" คำตอบที่เหมาะสมที่สุดคือ "How do you do?"',
          isTrue: true,
          explanation: 'ถูกต้อง! "How do you do?" เป็นคำทักทายอย่างเป็นทางการเมื่อพบกันครั้งแรก ต้องตอบกลับด้วย "How do you do?" เช่นเดียวกัน'
        },
        {
          id: 'e5-sw2',
          statement: 'ถ้าเพื่อนถามว่า "Would you mind opening the door?" แล้วเราเต็มใจช่วยเปิด ควรตอบว่า "Yes, of course!"',
          isTrue: false,
          explanation: 'ผิด! "mind" แปลว่ารังเกียจ หากตอบ "Yes" จะหมายความว่า "ใช่ ฉันรังเกียจ (ไม่อยากเปิด)" ถ้าเต็มใจช่วยต้องตอบ "Not at all!" หรือ "Of course not!"'
        },
        {
          id: 'e5-sw3',
          statement: 'สำนวน "Break a leg!" ใช้พูดเพื่อให้กำลังใจและอวยพรให้โชคดีก่อนขึ้นแสดงหรือแข่งขัน',
          isTrue: true,
          explanation: 'ถูกต้อง! "Break a leg!" เป็นสำนวนอวยพรให้ทำได้ดี/โชคดี (Good luck!) โดยเฉพาะก่อนการแสดงหรือการแข่งขัน'
        },
        {
          id: 'e5-sw4',
          statement: 'ป้าย "OUT OF ORDER" ที่ติดอยู่หน้าลิฟต์ หมายความว่า "กรุณาเข้าแถวให้เป็นระเบียบ"',
          isTrue: false,
          explanation: 'ผิด! "OUT OF ORDER" แปลว่า เครื่องเสีย/ชำรุด ไม่สามารถใช้งานได้ชั่วคราว (broken / not working)'
        },
        {
          id: 'e5-sw5',
          statement: 'กริยาวลี "call off" แปลว่า ยกเลิก (cancel) ส่วน "put off" แปลว่า เลื่อนออกไป (postpone)',
          isTrue: true,
          explanation: 'ถูกต้อง! call off = cancel (ยกเลิกไปเลย) และ put off = postpone (เลื่อนเวลาออกไปก่อน)'
        },
        {
          id: 'e5-sw6',
          statement: 'หากพูดว่า "I\'m feeling a bit under the weather today." แปลว่า "วันนี้ฉันกำลังยืนตากฝนอยู่ข้างนอก"',
          isTrue: false,
          explanation: 'ผิด! สำนวน "under the weather" แปลว่า รู้สึกไม่สบาย/ครั่นเนื้อครั่นตัว (slightly sick/ill) ไม่เกี่ยวกับการยืนตากฝน'
        },
        {
          id: 'e5-sw7',
          statement: 'เมื่อรับโทรศัพท์และปลายสายขอพูดกับเราเอง คำตอบที่เป็นธรรมชาติคือ "Speaking."',
          isTrue: true,
          explanation: 'ถูกต้อง! ในการคุยโทรศัพท์ภาษาอังกฤษ เมื่อคนรับสายคือบุคคลที่ปลายสายต้องการคุยด้วย ให้ตอบสั้นๆ สุภาพว่า "Speaking."'
        },
        {
          id: 'e5-sw8',
          statement: 'ป้าย "KEEP OFF THE GRASS" แปลว่า "กรุณาช่วยกันดูแลและนั่งเล่นบนสนามหญ้าได้"',
          isTrue: false,
          explanation: 'ผิด! "Keep off" แปลว่า ให้อยู่ห่างจาก / ห้ามเหยียบ ดังนั้น "KEEP OFF THE GRASS" จึงแปลว่า ห้ามเดินหรือเหยียบสนามหญ้า'
        }
      ]
    },
    stage2Match: {
      title: 'ด่าน 2: Speed Match จับคู่สำนวน ป้าย และคำตอบสุดเป๊ะ!',
      subtitle: 'จับคู่สำนวน/วลีภาษาอังกฤษกับความหมายหรือคำตอบที่ถูกต้อง',
      pairs: [
        { id: 'e5-m1', left: 'once in a blue moon', right: 'นานๆ ครั้ง / แทบไม่ค่อยเกิดขึ้น (very rarely)' },
        { id: 'e5-m2', left: 'hit the books', right: 'ตั้งใจอ่านหนังสืออย่างหนัก (study very hard)' },
        { id: 'e5-m3', left: 'run out of', right: 'ใช้จนหมดเกลี้ยง (have none left)' },
        { id: 'e5-m4', left: 'Do you mind if I sit here?', right: 'Not at all. Go right ahead! (เชิญเลย ไม่รังเกียจ)' },
        { id: 'e5-m5', left: 'FRAGILE', right: 'แตกหักง่าย กรุณายกด้วยความระมัดระวัง' },
        { id: 'e5-m6', left: 'put up with', right: 'อดทนต่อสิ่งที่น่ารำคาญ (tolerate)' }
      ]
    },
    stage3Steps: {
      title: 'ด่าน 3: เรียง 4 ขั้นตอนวิเคราะห์ข้อสอบ Conversation & Notices',
      subtitle: 'ฝึกกระบวนการคิดอย่างเป็นระบบก่อนเลือกคำตอบในห้องสอบสาธิตฯ และ Gifted',
      items: [
        {
          id: 'e5-st1',
          prompt: 'เรียงลำดับ 4 ขั้นตอนในการทำข้อสอบบทสนทนา (Situational Dialogue) ให้ไม่พลาดกับดักความสุภาพ',
          stepsInOrder: [
            'ระบุฉากและบทบาทของคู่สนทนา (Who & Where) เช่น แพทย์–คนไข้, พนักงาน–ลูกค้า หรือเพื่อนสนิท เพื่อรู้ระดับความสุภาพ',
            'อ่านทั้งประโยคก่อนหน้าและประโยคถัดจากช่องว่าง เพื่อจับความเชื่อมโยงของคำถาม–คำตอบและน้ำเสียง',
            'เช็กกับดักโครงสร้างเฉพาะ เช่น "Would you mind...?" (ตอบ Not at all เพื่ออนุญาต) หรือสำนวนที่ไม่แปลตรงตัว',
            'ตัดตัวเลือกที่ผิดกาลเทศะ หยาบคาย หรือตอบไม่ตรงประเด็น แล้วทวนบทสนทนาทั้งหมดให้ลื่นไหลเป็นธรรมชาติ'
          ],
          explanation: 'การเช็กบริบท + ประโยคก่อน/หลัง + กับดักโครงสร้างสุภาพ จะช่วยตัดตัวลวงแบบแปลตรงตัวภาษาไทยออกไปได้หมด!'
        }
      ]
    },
    stage4Trap: {
      title: 'ด่าน 4: จับโป๊ะกับดักบทสนทนาและสำนวน!',
      subtitle: 'วิเคราะห์ข้อผิดพลาดที่นักเรียนไทยพลาดบ่อยที่สุดในการสอบเข้า ม.1',
      items: [
        {
          id: 'e5-tr1',
          scenario: 'A: "Do you mind if I borrow your eraser?"\nB: "Yes, please! Here you are."',
          flawedClaim: 'นักเรียนเลือกตอบ "Yes, please!" เพราะคิดว่าจะให้เพื่อนยืมยางลบอย่างเต็มใจ',
          options: [
            'ตอบถูกแล้วเพราะ "Yes, please!" เป็นการตอบรับอย่างสุภาพที่สุด',
            'ผิด! คำถาม "Do you mind...?" ถามว่า "รังเกียจไหม" ถ้าจะให้ยืมต้องตอบ "No, not at all." หรือ "Of course not."',
            'ผิดเพราะต้องตอบว่า "Yes, I mind." ถึงจะแปลว่าให้ยืม',
            'ผิดเพราะควรใช้ "Never mind." แทนคำว่า "Yes, please!"'
          ],
          correctIndex: 1,
          explanation: 'กับดักคลาสสิก! "Do you mind...?" แปลว่า "คุณรังเกียจไหม?" หากยินดีให้ยืมต้องตอบเชิงปฏิเสธว่าไม่รังเกียจ เช่น "Not at all." / "Of course not." / "No, go ahead."'
        },
        {
          id: 'e5-tr2',
          scenario: 'Ploy: "My grandmother is in the hospital."\nMint: "Never mind! Break a leg!"',
          flawedClaim: 'นักเรียนใช้ "Never mind!" เพื่อปลอบใจ และใช้ "Break a leg!" เพื่ออวยพรให้หายไวๆ',
          options: [
            'ใช้ถูกทั้งสองสำนวนเพราะเป็นการปลอบใจและให้กำลังใจ',
            'ผิดเฉพาะ "Break a leg!" แต่ "Never mind!" ใช้แสดงความเสียใจเมื่อมีคนป่วยได้',
            'ผิดทั้งสองสำนวน! เมื่อได้ข่าวร้ายต้องพูด "I\'m sorry to hear that. I hope she gets well soon." (Never mind ใช้รับคำขอโทษ และ Break a leg ใช้อวยพรก่อนขึ้นแสดง/แข่ง)',
            'ผิดเฉพาะ "Never mind!" ต้องเปลี่ยนเป็น "Congratulations!"'
          ],
          correctIndex: 2,
          explanation: 'เลือกสำนวนต้องตรงโอกาส! "I\'m sorry to hear that." ใช้แสดงความเสียใจต่อข่าวร้าย ส่วน "Never mind" ใช้รับคำขอโทษ และ "Break a leg!" ใช้อวยพรก่อนการแสดง/แข่งขัน ไม่ใช้กับคนป่วย!'
        },
        {
          id: 'e5-tr3',
          scenario: 'ข้อความ: "The math quiz was a piece of cake, so Tom had to bite the bullet and fail it."',
          flawedClaim: 'นักเรียนคิดว่า "a piece of cake" แปลว่า "ข้อสอบน่ากิน/ยากมาก" และ "bite the bullet" แปลว่า "สอบตก"',
          options: [
            'ผิด! "a piece of cake" แปลว่า ง่ายมาก (very easy) ส่วน "bite the bullet" แปลว่า กัดฟันยอมทำสิ่งที่ยากหรือไม่ชอบ ไม่ได้แปลว่าสอบตก',
            'ถูกแล้วเพราะการกินเค้กในห้องสอบทำให้สอบตกได้',
            'ผิดเฉพาะ "bite the bullet" ซึ่งแปลว่า ได้คะแนนเต็ม',
            'ผิดเฉพาะ "a piece of cake" ซึ่งแปลว่า ทำไม่ทันเวลา'
          ],
          correctIndex: 0,
          explanation: '"a piece of cake" แปลว่า ง่ายดายมาก (หมูๆ) ดังนั้นถ้าข้อสอบง่ายมาก ทอมควรทำได้สบายๆ ส่วน "bite the bullet" แปลว่า กัดฟันทำสิ่งที่ยากหรือหลีกเลี่ยงไม่ได้'
        }
      ]
    },
    stage5Boss: {
      title: 'ด่าน 5: Boss Battle — Master of Situations',
      subtitle: 'พิชิตบอสบทสนทนา สำนวน และป้ายประกาศ 5 ข้อเพื่อปลดล็อคคลังข้อสอบ E5 ครบ 150 ข้อ!',
      bossName: 'Dialogue Maestro',
      questions: [
        {
          id: 'e5-b1',
          prompt: 'Passenger: "Excuse me, would you mind switching seats so I can sit next to my daughter?"\nRose: "_______ I\'d be happy to!"',
          options: ['Yes, I would.', 'Not at all.', 'Never mind.', 'Yes, please.'],
          correctIndex: 1,
          explanation: 'ประโยคต่อมาบอก "I\'d be happy to!" (ยินดีเลย) แสดงว่าโรสไม่รังเกียจที่จะสลับที่นั่ง คำถาม "Would you mind...?" จึงต้องตอบ "Not at all." (ไม่รังเกียจเลย)'
        },
        {
          id: 'e5-b2',
          prompt: 'Receptionist: "Hello, Star Clinic. How may I help you?"\nCaller: "Good morning. Could I speak to Dr. Nida, please?"\nReceptionist: "_______ I\'ll put you through right away."',
          options: ['Hold on a moment, please.', 'You\'re welcome.', 'Nice to meet you.', 'Long time no see.'],
          correctIndex: 0,
          explanation: 'พนักงานต้อนรับกำลังจะโอนสายให้ ("I\'ll put you through right away.") จึงต้องขอให้ปลายสายถือสายรอสักครู่ → "Hold on a moment, please."'
        },
        {
          id: 'e5-b3',
          prompt: 'Korn rarely eats fast food; he only has a burger _______.',
          options: ['on cloud nine', 'under the weather', 'once in a blue moon', 'raining cats and dogs'],
          correctIndex: 2,
          explanation: 'คำว่า "rarely" (แทบจะไม่ / นานๆ ครั้ง) ตรงความหมายกับสำนวน "once in a blue moon" (นานๆ ครั้ง)'
        },
        {
          id: 'e5-b4',
          prompt: 'Because of the sudden thunderstorm, the school had to _______ the outdoor sports day until next Friday.',
          options: ['put off', 'look after', 'run out of', 'get along with'],
          correctIndex: 0,
          explanation: 'มีคำว่า "until next Friday" (ไปเป็นวันศุกร์หน้า) แปลว่า "เลื่อนออกไป" (postpone) ซึ่งตรงกับ Phrasal Verb "put off"'
        },
        {
          id: 'e5-b5',
          prompt: 'A notice at a museum reads: "Flash photography is strictly prohibited. Visitors under 12 enter free with an adult." Which statement is TRUE?',
          options: [
            'Children under 12 can enter alone for free.',
            'Visitors are not allowed to use a camera flash inside.',
            'Everyone must pay full price to take photos.',
            'Adults enter free if they bring a camera.'
          ],
          correctIndex: 1,
          explanation: '"Flash photography is strictly prohibited" แปลว่า ห้ามใช้แฟลชถ่ายภาพโดยเด็ดขาด ส่วนเด็กอายุต่ำกว่า 12 ปีเข้าฟรีได้เฉพาะเมื่อมากับผู้ใหญ่ (ไม่ใช่มาคนเดียว)'
        }
      ]
    }
  },
  questions: {
    easy: [
      {
        id: 'E5-E-01',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Teacher: "Good morning, class. How are you today?"\nStudents: "Good morning, teacher. _______"',
        options: [
          'We are fine, thank you. And you?',
          'See you tomorrow.',
          'Nice to meet you, too.',
          'You are welcome.'
        ],
        correctIndex: 0,
        explanation: 'เมื่อครูทักทายและถามว่า "How are you today?" (วันนี้สบายดีไหม) คำตอบที่เหมาะสมคือ "We are fine, thank you. And you?"'
      },
      {
        id: 'E5-E-02',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Namo sets his alarm clock for 6:00 a.m. so he can _______ early for school.',
        options: ['turn off', 'wake up', 'put on', 'throw away'],
        correctIndex: 1,
        explanation: 'ตั้งนาฬิกาปลุกตอน 6 โมงเช้าเพื่อจะได้ "ตื่นนอน" เช้า → wake up'
      },
      {
        id: 'E5-E-03',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'You see a sign that says "NO PARKING" in front of a hospital gate. What does it mean?',
        options: [
          'You can park your car here for free.',
          'You must drive very fast here.',
          'You cannot leave your car here.',
          'Only bicycles can stop here.'
        ],
        correctIndex: 2,
        explanation: '"NO PARKING" แปลว่า ห้ามจอดรถ ดังนั้นจึงหมายถึงห้ามจอดทิ้งรถไว้บริเวณนี้ (You cannot leave your car here.)'
      },
      {
        id: 'E5-E-04',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Ploy: "Thank you very much for lending me your umbrella."\nMint: "_______"',
        options: ['I am sorry.', 'Goodbye.', 'How do you do?', 'You\'re welcome.'],
        correctIndex: 3,
        explanation: 'เมื่อมีคนกล่าวขอบคุณ ("Thank you very much") คำตอบรับที่สุภาพและถูกต้องคือ "You\'re welcome." (ด้วยความยินดี)'
      },
      {
        id: 'E5-E-05',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Please _______ the lights before you leave the classroom to save electricity.',
        options: ['turn off', 'look for', 'wake up', 'get on'],
        correctIndex: 0,
        explanation: 'ประหยัดไฟฟ้าก่อนออกจากห้องเรียน ต้อง "ปิด" ไฟ → turn off'
      },
      {
        id: 'E5-E-06',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'A cleaner places a yellow sign saying "CAUTION: WET FLOOR" in the hallway. What should students do?',
        options: [
          'Run quickly across the hall.',
          'Walk carefully so they do not slip.',
          'Pour more water on the floor.',
          'Sit down on the hallway floor.'
        ],
        correctIndex: 1,
        explanation: '"CAUTION: WET FLOOR" แปลว่า ระวังพื้นเปียก นักเรียนจึงควรเดินอย่างระมัดระวังเพื่อไม่ให้ลื่นล้ม'
      },
      {
        id: 'E5-E-07',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Korn accidentally steps on Rose\'s shoe.\nKorn: "Oh! I\'m so sorry."\nRose: "_______"',
        options: ['Good luck!', 'Congratulations!', 'Never mind. It\'s okay.', 'Yes, please.'],
        correctIndex: 2,
        explanation: 'เมื่อเพื่อนขอโทษเรื่องอุบัติเหตุเล็กน้อย ควรตอบปลอบว่า "ไม่เป็นไร" → "Never mind. It\'s okay."'
      },
      {
        id: 'E5-E-08',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'I can\'t find my house keys anywhere. Can you help me _______ them?',
        options: ['put on', 'turn on', 'take off', 'look for'],
        correctIndex: 3,
        explanation: 'หากุญแจบ้านไม่เจอ จึงขอให้ช่วย "ค้นหา" → look for'
      },
      {
        id: 'E5-E-09',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'On a glass shop door, you see the word "PULL". How should you open the door?',
        options: [
          'Pull the handle toward yourself.',
          'Push the door away from yourself.',
          'Knock loudly and wait outside.',
          'Use the back entrance instead.'
        ],
        correctIndex: 0,
        explanation: '"PULL" แปลว่า ดึงเข้าหาตัว (ตรงข้ามกับ PUSH ที่แปลว่า ผลักออก)'
      },
      {
        id: 'E5-E-10',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Student: "Excuse me, _______ I go to the restroom, please?"\nTeacher: "Yes, of course. Come back quickly."',
        options: ['Do', 'May', 'Are', 'Have'],
        correctIndex: 1,
        explanation: 'การขออนุญาตครูในห้องเรียนอย่างสุภาพใช้ "May I + V1...?" → "May I go to the restroom, please?"'
      },
      {
        id: 'E5-E-11',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'It is very cold outside today. Don\'t forget to _______ your warm jacket.',
        options: ['take off', 'give up', 'put on', 'throw away'],
        correctIndex: 2,
        explanation: 'ข้างนอกอากาศหนาวมาก อย่าลืม "สวมใส่" เสื้อกันหนาว → put on'
      },
      {
        id: 'E5-E-12',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Where would you most likely see a sign saying "DO NOT FEED THE ANIMALS"?',
        options: ['At a post office', 'In a classroom', 'At a shoe store', 'At a zoo'],
        correctIndex: 3,
        explanation: '"DO NOT FEED THE ANIMALS" (ห้ามให้อาหารสัตว์) เป็นป้ายที่พบได้บ่อยที่สุดในสวนสัตว์ (At a zoo)'
      },
      {
        id: 'E5-E-13',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Anna: "Hi, Tom. This is my cousin, Pim."\nTom: "Nice to meet you, Pim."\nPim: "_______"',
        options: [
          'Nice to meet you, too.',
          'I\'m fine, thanks.',
          'You\'re welcome.',
          'Excuse me.'
        ],
        correctIndex: 0,
        explanation: 'เมื่อมีคนทักทายว่า "Nice to meet you." (ยินดีที่ได้รู้จัก) ต้องตอบกลับว่า "Nice to meet you, too."'
      },
      {
        id: 'E5-E-14',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'In Thailand, visitors usually _______ their shoes before entering someone\'s house.',
        options: ['put on', 'take off', 'pick up', 'turn on'],
        correctIndex: 1,
        explanation: 'ก่อนเข้าบ้านในประเทศไทยมักจะ "ถอด" รองเท้า → take off'
      },
      {
        id: 'E5-E-15',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'You see a sign that reads "SILENCE PLEASE" on a wall. Where are you?',
        options: ['At a football stadium', 'At a busy market', 'In a library', 'At a rock concert'],
        correctIndex: 2,
        explanation: '"SILENCE PLEASE" (กรุณางดใช้เสียง/เงียบ) เป็นป้ายมาตรฐานในห้องสมุด (In a library)'
      },
      {
        id: 'E5-E-16',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Customer: "Excuse me. _______ is this blue backpack?"\nShopkeeper: "It\'s 450 baht."',
        options: ['How many', 'How old', 'How tall', 'How much'],
        correctIndex: 3,
        explanation: 'คำตอบบอกราคา ("It\'s 450 baht.") ดังนั้นคำถามถามราคาต้องใช้ "How much"'
      },
      {
        id: 'E5-E-17',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Please _______ the plastic bottles on the ground and put them in the recycling bin.',
        options: ['pick up', 'wake up', 'sit down', 'give up'],
        correctIndex: 0,
        explanation: 'เก็บขวดพลาสติกบนพื้นใส่ถังรีไซเคิล → "pick up" (หยิบ/เก็บขึ้นมา)'
      },
      {
        id: 'E5-E-18',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'A sign on a park lawn says "NO LITTERING". What are visitors NOT allowed to do?',
        options: [
          'Take photographs',
          'Drop trash on the ground',
          'Walk their dogs',
          'Sit on benches'
        ],
        correctIndex: 1,
        explanation: '"NO LITTERING" แปลว่า ห้ามทิ้งขยะเรี่ยราด (Do not drop trash on the ground)'
      },
      {
        id: 'E5-E-19',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Waiter: "What would you like to drink?"\nCustomer: "_______"',
        options: [
          'Fried rice with chicken, please.',
          'It costs 50 baht.',
          'An iced green tea, please.',
          'The restaurant is very clean.'
        ],
        correctIndex: 2,
        explanation: 'พนักงานถามว่าจะรับเครื่องดื่มอะไร ("What would you like to drink?") คำตอบที่ตรงคำถามคือเครื่องดื่ม "An iced green tea, please."'
      },
      {
        id: 'E5-E-20',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Don\'t _______! Keep practicing every day and you will pass the entrance exam.',
        options: ['stand up', 'put on', 'get off', 'give up'],
        correctIndex: 3,
        explanation: 'ประโยคให้กำลังใจว่าให้ฝึกต่อไปทุกวัน อย่า "ยอมแพ้" → give up'
      },
      {
        id: 'E5-E-21',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'What does a red "DO NOT ENTER" sign on a door mean?',
        options: [
          'You must not go inside.',
          'You should open the door slowly.',
          'Everyone is welcome inside.',
          'The shop is having a big sale.'
        ],
        correctIndex: 0,
        explanation: '"DO NOT ENTER" แปลว่า ห้ามเข้า (You must not go inside.)'
      },
      {
        id: 'E5-E-22',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Tourist: "_______ How can I get to the post office?"\nLocal: "Go straight ahead and turn left at the corner."',
        options: ['Thank you.', 'Excuse me.', 'Never mind.', 'Good night.'],
        correctIndex: 1,
        explanation: 'ก่อนเข้าไปสอบถามทางจากคนแปลกหน้าอย่างสุภาพ ต้องขึ้นต้นด้วย "Excuse me." (ขอโทษนะครับ/คะ)'
      },
      {
        id: 'E5-E-23',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'My parents are going out tonight, so I have to stay home and _______ my little sister.',
        options: ['look for', 'throw away', 'look after', 'turn off'],
        correctIndex: 2,
        explanation: 'พ่อแม่ออกไปข้างนอก จึงต้องอยู่บ้านเพื่อ "ดูแล" น้องสาว → look after (take care of)'
      },
      {
        id: 'E5-E-24',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'You see a green sign with a running person and the word "EXIT". What does it show?',
        options: [
          'Where to buy tickets',
          'Where the restrooms are',
          'Where to park your bike',
          'The way out of the building'
        ],
        correctIndex: 3,
        explanation: '"EXIT" แปลว่า ทางออก ป้ายสีเขียวรูปคนวิ่งแสดงทางออกจากอาคาร'
      },
      {
        id: 'E5-E-25',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Mr. Brown: "How do you do, Ms. Suda?"\nMs. Suda: "_______"',
        options: ['How do you do?', 'I am a teacher.', 'I am doing homework.', 'See you later.'],
        correctIndex: 0,
        explanation: 'สำนวนทักทายอย่างเป็นทางการเมื่อพบกันครั้งแรก "How do you do?" ต้องตอบกลับด้วย "How do you do?" เสมอ'
      },
      {
        id: 'E5-E-26',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'The bus is arriving! Let\'s _______ quickly before the doors close.',
        options: ['get off', 'get on', 'turn off', 'clean up'],
        correctIndex: 1,
        explanation: 'รถเมล์กำลังมาและต้องรีบ "ขึ้นรถ" ก่อนประตูปิด → get on (the bus)'
      },
      {
        id: 'E5-E-27',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'A sign inside a computer lab says "NO FOOD OR DRINKS". Which action breaks this rule?',
        options: [
          'Typing an English essay',
          'Using headphones quietly',
          'Drinking orange juice near a keyboard',
          'Saving a file to a USB drive'
        ],
        correctIndex: 2,
        explanation: 'ป้ายห้ามนำอาหารและเครื่องดื่มเข้าห้องคอมพิวเตอร์ ดังนั้นการดื่มน้ำส้มใกล้คีย์บอร์ดจึงเป็นการทำผิดกฎ'
      },
      {
        id: 'E5-E-28',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Rose: "Happy Birthday, Ploy! Here is a small gift for you."\nPloy: "_______"',
        options: [
          'Happy New Year!',
          'I\'m sorry to hear that.',
          'Excuse me, please.',
          'Thank you so much! That\'s very kind of you.'
        ],
        correctIndex: 3,
        explanation: 'เมื่อเพื่อนอวยพรวันเกิดและให้ของขวัญ ต้องกล่าวขอบคุณอย่างสุภาพ → "Thank you so much! That\'s very kind of you."'
      },
      {
        id: 'E5-E-29',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'We need to _______ the BTS Skytrain at Siam Station to change lines.',
        options: ['get off', 'put on', 'wake up', 'look after'],
        correctIndex: 0,
        explanation: 'ต้อง "ลงจาก" รถไฟฟ้าที่สถานีสยามเพื่อเปลี่ยนสาย → get off'
      },
      {
        id: 'E5-E-30',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'A sign on a door inside a restaurant says "STAFF ONLY". Who is allowed to go through this door?',
        options: [
          'Hungry customers',
          'People who work at the restaurant',
          'Young children and parents',
          'Tourists taking photos'
        ],
        correctIndex: 1,
        explanation: '"STAFF ONLY" แปลว่า เฉพาะพนักงาน/เจ้าหน้าที่เท่านั้น (People who work at the restaurant)'
      },
      {
        id: 'E5-E-31',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Ben: "I have a bad cold, so I can\'t come to football practice today."\nKorn: "Oh no! _______"',
        options: [
          'Congratulations!',
          'Have a nice trip!',
          'Get well soon!',
          'You\'re welcome!'
        ],
        correctIndex: 2,
        explanation: 'เมื่อเพื่อนบอกว่าไม่สบายเป็นหวัด ควรอวยพรให้หายป่วยไวๆ → "Get well soon!"'
      },
      {
        id: 'E5-E-32',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'It\'s very hot in here. Could you please _______ the electric fan?',
        options: ['turn off', 'take off', 'throw away', 'turn on'],
        correctIndex: 3,
        explanation: 'ในห้องร้อนมาก จึงขอให้ช่วย "เปิด" พัดลม → turn on'
      },
      {
        id: 'E5-E-33',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'A sign in an art museum shows a camera inside a red circle with a line through it ("NO PHOTOGRAPHY"). What does it mean?',
        options: [
          'You are not allowed to take pictures here.',
          'You can buy cameras at the gift shop.',
          'Cameras must be turned on at all times.',
          'Only professional photographers can enter.'
        ],
        correctIndex: 0,
        explanation: 'สัญลักษณ์กล้องถ่ายรูปมีเครื่องหมายขีดฆ่าสีแดง ("NO PHOTOGRAPHY") แปลว่า ห้ามถ่ายภาพ'
      },
      {
        id: 'E5-E-34',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Host: "Would you like some cold water?"\nGuest: "_______ I\'m very thirsty."',
        options: ['No, thank you.', 'Yes, please.', 'Never mind.', 'I\'m sorry.'],
        correctIndex: 1,
        explanation: 'ผู้มาเยือนบอกว่ากระหายน้ำมาก ("I\'m very thirsty.") จึงตอบรับอย่างสุภาพว่า "Yes, please."'
      },
      {
        id: 'E5-E-35',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Your bedroom is very messy. Please _______ your room before dinner.',
        options: ['wake up', 'hurry up', 'clean up', 'give up'],
        correctIndex: 2,
        explanation: 'ห้องนอนรกมาก ("messy") จึงขอให้ช่วย "ทำความสะอาด/เก็บกวาด" ห้อง → clean up'
      },
      {
        id: 'E5-E-36',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'A shop door sign reads: "OPEN: Mon–Sat 9:00 a.m. – 6:00 p.m. / CLOSED: Sunday". When can you shop there?',
        options: [
          'On Sunday at 10:00 a.m.',
          'On Monday at 8:00 a.m.',
          'On Saturday at 7:00 p.m.',
          'On Friday at 2:00 p.m.'
        ],
        correctIndex: 3,
        explanation: 'ร้านเปิดวันจันทร์–เสาร์ เวลา 9:00–18:00 น. ดังนั้นวันศุกร์เวลา 14:00 น. (Friday at 2:00 p.m.) จึงอยู่ในช่วงเวลาเปิดทำการ'
      },
      {
        id: 'E5-E-37',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Namo: "May I borrow your ruler for a minute?"\nPim: "_______ Here you go."',
        options: ['Sure, no problem.', 'No, I don\'t.', 'You\'re welcome.', 'Goodbye.'],
        correctIndex: 0,
        explanation: 'ประโยคต่อมาบอก "Here you go." (นี่จ้ะ เอาไปเลย) แสดงว่าพิมยินดีให้ยืม จึงต้องตอบว่า "Sure, no problem."'
      },
      {
        id: 'E5-E-38',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'สพฐ. ม.1',
        prompt: '_______! Our school bus leaves in five minutes!',
        options: ['Sit down', 'Hurry up', 'Take off', 'Turn off'],
        correctIndex: 1,
        explanation: 'รถโรงเรียนจะออกในอีก 5 นาที ต้องบอกให้ "รีบหน่อย!" → Hurry up!'
      },
      {
        id: 'E5-E-39',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'A sign next to a flower garden says "KEEP OFF THE GRASS". What should you do?',
        options: [
          'Water the grass every morning.',
          'Pick some flowers to take home.',
          'Stay on the paved path and do not step on the grass.',
          'Have a picnic on the middle of the lawn.'
        ],
        correctIndex: 2,
        explanation: '"KEEP OFF THE GRASS" แปลว่า ห้ามเดินเหยียบสนามหญ้า จึงควรเดินบนทางเดินที่จัดไว้ให้เท่านั้น'
      },
      {
        id: 'E5-E-40',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'O-NET ป.6',
        prompt: 'Boy: "_______"\nGirl: "It\'s half past three."',
        options: [
          'What day is today?',
          'How much is this watch?',
          'Where is the clock?',
          'Excuse me, what time is it?'
        ],
        correctIndex: 3,
        explanation: 'คำตอบบอกเวลา ("It\'s half past three." = บ่าย 3 โมงครึ่ง) คำถามจึงต้องถามเวลา → "Excuse me, what time is it?"'
      },
      {
        id: 'E5-E-41',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Those bananas are rotten. Please _______ them in the trash can.',
        options: ['throw away', 'put on', 'look after', 'get on'],
        correctIndex: 0,
        explanation: 'กล้วยเน่าเสียแล้ว ("rotten") จึงต้อง "ทิ้ง" ลงถังขยะ → throw away'
      },
      {
        id: 'E5-E-42',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'On the glass door of a bookstore, there is a sign saying "PUSH". How do you open it?',
        options: [
          'Pull it toward you.',
          'Press it away from you.',
          'Slide it to the left.',
          'Wait for someone to knock.'
        ],
        correctIndex: 1,
        explanation: '"PUSH" แปลว่า ผลักออกไปข้างหน้า (Press it away from you.)'
      },
      {
        id: 'E5-E-43',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Teacher: "These boxes are so heavy!"\nStudent: "_______"\nTeacher: "Oh, thank you! You\'re so helpful."',
        options: [
          'Never mind.',
          'Good night, teacher.',
          'Let me help you carry them.',
          'They are not my boxes.'
        ],
        correctIndex: 2,
        explanation: 'ครูบ่นว่ากล่องหนักมากและตอนท้ายขอบคุณว่านักเรียนมีน้ำใจ แสดงว่านักเรียนต้องอาสาช่วยถือ → "Let me help you carry them."'
      },
      {
        id: 'E5-E-44',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Let\'s check the school website to _______ when the science camp starts.',
        options: ['sit down', 'take off', 'put on', 'find out'],
        correctIndex: 3,
        explanation: 'เข้าไปดูเว็บไซต์โรงเรียนเพื่อ "ค้นหาข้อมูล/สืบให้รู้" ว่าค่ายวิทยาศาสตร์เริ่มเมื่อไร → find out'
      },
      {
        id: 'E5-E-45',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Look at Rose\'s Tuesday schedule: [08:30 Math | 09:30 English | 10:30 Science | 11:30 Lunch]. Which subject does Rose study right before lunch?',
        options: ['Science', 'Math', 'English', 'Art'],
        correctIndex: 0,
        explanation: 'พักเที่ยง (Lunch) เวลา 11:30 น. วิชาที่เรียนก่อนหน้าทันทีเวลา 10:30 น. คือ Science'
      },
      {
        id: 'E5-E-46',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'At 4:00 p.m., school finishes.\nMint: "My mom is here to pick me up. _______"\nRose: "Bye! See you tomorrow!"',
        options: [
          'Good morning!',
          'Goodbye! See you tomorrow!',
          'Nice to meet you!',
          'How are you?'
        ],
        correctIndex: 1,
        explanation: 'เมื่อเลิกเรียนและแม่มารับกลับบ้าน ต้องกล่าวคำบอกลา → "Goodbye! See you tomorrow!"'
      },
      {
        id: 'E5-E-47',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Before buying these sneakers, I want to _______ them to make sure they fit.',
        options: ['turn off', 'wake up', 'try on', 'give up'],
        correctIndex: 2,
        explanation: 'ก่อนซื้อรองเท้าผ้าใบ ต้องขอ "ลองสวมใส่" ดูว่าพอดีไหม → try on'
      },
      {
        id: 'E5-E-48',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'A sign at a gas station shows a cigarette crossed out in red ("NO SMOKING"). Why is this sign there?',
        options: [
          'Because cigarettes are sold inside.',
          'Because people must buy matches here.',
          'Because smoking is allowed only near the pumps.',
          'Because smoking here is forbidden and very dangerous.'
        ],
        correctIndex: 3,
        explanation: 'ป้าย "NO SMOKING" ในปั๊มน้ำมันแปลว่า ห้ามสูบบุหรี่เด็ดขาดเพราะอันตรายมาก (อาจเกิดเพลิงไหม้/ระเบิดได้)'
      },
      {
        id: 'E5-E-49',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สพฐ. ม.1',
        prompt: 'Teacher: "Did you remember to bring your English workbook?"\nStudent: "_______ I left it on my desk at home."',
        options: [
          'I\'m sorry, I forgot it.',
          'You\'re welcome.',
          'Congratulations!',
          'That\'s a great idea.'
        ],
        correctIndex: 0,
        explanation: 'ประโยคต่อมายอมรับว่าลืมไว้บนโต๊ะที่บ้าน จึงต้องกล่าวขอโทษและบอกว่าลืม → "I\'m sorry, I forgot it."'
      },
      {
        id: 'E5-E-50',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'easy',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'recall',
        sourceStyle: 'O-NET ป.6',
        prompt: 'When the school principal entered the hall, all the students had to _______ to show respect.',
        options: ['lie down', 'stand up', 'throw away', 'turn off'],
        correctIndex: 1,
        explanation: 'เมื่อผู้อำนวยการโรงเรียนเดินเข้ามาในหอประชุม นักเรียนทุกคนจึง "ลุกขึ้นยืน" เพื่อทำความเคารพ → stand up'
      }
    ],
    medium: [
      {
        id: 'E5-M-01',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Passenger A: "Excuse me, would you mind opening the window a little? It\'s quite stuffy in here."\nPassenger B: "_______ Let me open it for you."',
        options: [
          'Yes, of course!',
          'Not at all.',
          'Yes, I mind.',
          'Never mind.'
        ],
        correctIndex: 1,
        explanation: 'ประโยคต่อมา B บอกว่า "Let me open it for you." แปลว่ายินดีเปิดให้ ดังนั้นกับคำถาม "Would you mind...?" (รังเกียจไหม) ต้องตอบ "Not at all." (ไม่รังเกียจเลย)'
      },
      {
        id: 'E5-M-02',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Rose studied every grammar rule carefully, so the English test was _______ for her.',
        options: [
          'a piece of cake',
          'under the weather',
          'raining cats and dogs',
          'costing an arm and a leg'
        ],
        correctIndex: 0,
        explanation: 'โรสทบทวนไวยากรณ์อย่างละเอียดทุกข้อ ข้อสอบภาษาอังกฤษจึง "ง่ายดายมาก" → a piece of cake'
      },
      {
        id: 'E5-M-03',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'A sticker on a vending machine says "OUT OF ORDER". What does this notice tell you?',
        options: [
          'The snacks inside are free today.',
          'You must stand in a straight line.',
          'The machine is broken and cannot be used.',
          'Only coins are accepted by this machine.'
        ],
        correctIndex: 2,
        explanation: '"OUT OF ORDER" แปลว่า เครื่องเสีย/ชำรุด ไม่สามารถใช้งานได้ในขณะนี้'
      },
      {
        id: 'E5-M-04',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Doctor: "Good afternoon, Namo. _______"\nNamo: "I\'ve had a terrible sore throat and a cough since yesterday."',
        options: [
          'How much do you weigh?',
          'Where do you go to school?',
          'Are you ready to order?',
          'What seems to be the problem?'
        ],
        correctIndex: 3,
        explanation: 'ในบริบทโรงพยาบาลเมื่อคนไข้เล่าอาการเจ็บคอและไอ แพทย์จะถามนำด้วย "What seems to be the problem?" หรือ "What\'s the matter?"'
      },
      {
        id: 'E5-M-05',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'We have _______ milk! Could you please buy a carton on your way home?',
        options: ['put off', 'looked after', 'run out of', 'taken after'],
        correctIndex: 2,
        explanation: 'ขอให้ซื้อนมกลับบ้าน แสดงว่านม "หมดเกลี้ยงแล้ว" → run out of (มีไม่เหลือแล้ว)'
      },
      {
        id: 'E5-M-06',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'A wooden crate delivered to the science lab is stamped "FRAGILE — HANDLE WITH CARE". Why?',
        options: [
          'The items inside can break easily.',
          'The crate is too heavy for one person.',
          'The package contains frozen food.',
          'The box must be opened immediately.'
        ],
        correctIndex: 0,
        explanation: '"FRAGILE" แปลว่า แตกหักง่าย และ "HANDLE WITH CARE" แปลว่า กรุณาเคลื่อนย้ายด้วยความระมัดระวัง'
      },
      {
        id: 'E5-M-07',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Caller: "Hello, may I speak to Ploy, please?"\nPloy: "_______ Who is calling, please?"',
        options: [
          'Wait a minute.',
          'Speaking.',
          'I am fine.',
          'Never mind.'
        ],
        correctIndex: 1,
        explanation: 'เมื่อเจ้าตัว (Ploy) เป็นผู้รับสายโทรศัพท์เอง ใช้คำตอบมาตรฐานสุภาพว่า "Speaking." (กำลังพูดสายอยู่ค่ะ)'
      },
      {
        id: 'E5-M-08',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Pim didn\'t join the badminton match today because she is feeling _______.',
        options: [
          'a piece of cake',
          'fingers crossed',
          'break a leg',
          'under the weather'
        ],
        correctIndex: 3,
        explanation: 'ไม่ได้มาตีแบดมินตันเพราะรู้สึก "ไม่สบาย/ครั่นเนื้อครั่นตัว" → under the weather'
      },
      {
        id: 'E5-M-09',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Medicine Label: "Adults & Children 12+: Take 2 tablets every 6 hours. Do NOT exceed 6 tablets in 24 hours." What is the maximum number of tablets a 13-year-old can take in one day?',
        options: ['6 tablets', '2 tablets', '8 tablets', '12 tablets'],
        correctIndex: 0,
        explanation: 'ฉลากระบุชัดเจนว่า "Do NOT exceed 6 tablets in 24 hours" (ห้ามเกิน 6 เม็ดใน 24 ชั่วโมง) ดังนั้นเด็กอายุ 13 ปีทานได้สูงสุด 6 เม็ดต่อวัน'
      },
      {
        id: 'E5-M-10',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Student A: "Do you mind if I sit in this empty chair?"\nStudent B: "_______ My friend isn\'t coming today."',
        options: [
          'Yes, go ahead.',
          'Of course not. Go right ahead.',
          'Yes, I do.',
          'Thank you very much.'
        ],
        correctIndex: 1,
        explanation: 'เพื่อนของ B ไม่มาแล้ว จึงอนุญาตให้นั่งได้ คำถาม "Do you mind if I...?" ต้องตอบปฏิเสธความรังเกียจ → "Of course not. Go right ahead."'
      },
      {
        id: 'E5-M-11',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'The final exam is only three days away! It\'s time to turn off the TV and _______.',
        options: [
          'call off',
          'rain cats and dogs',
          'hit the books',
          'cost an arm and a leg'
        ],
        correctIndex: 2,
        explanation: 'ใกล้สอบในอีก 3 วัน ต้องปิดทีวีแล้ว "ตั้งใจอ่านหนังสืออย่างหนัก" → hit the books'
      },
      {
        id: 'E5-M-12',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'A sign near a staircase reads "MIND YOUR STEP". What is the purpose of this sign?',
        options: [
          'To tell people to run up the stairs quickly',
          'To warn people not to sit on the steps',
          'To ask people to clean their shoes',
          'To remind people to walk carefully so they don\'t trip'
        ],
        correctIndex: 3,
        explanation: '"MIND YOUR STEP" (หรือ WATCH YOUR STEP) แปลว่า ระวังสะดุด/ระวังก้าวพลาด ใช้เตือนให้เดินอย่างระมัดระวัง'
      },
      {
        id: 'E5-M-13',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Caller: "Could I speak to Mr. Somchai, please?"\nSecretary: "I\'m sorry, he is in a meeting right now. _______"\nCaller: "Yes, please tell him that Mrs. Linda called."',
        options: [
          'Would you like to leave a message?',
          'Hold on, I\'ll call him right away.',
          'You have the wrong number.',
          'Nice to meet you.'
        ],
        correctIndex: 0,
        explanation: 'ผู้รับสายแจ้งว่าคุณสมชายติดประชุมอยู่ และปลายสายตอบรับว่าขอฝากข้อความไว้ คำถามจึงต้องเป็น "Would you like to leave a message?"'
      },
      {
        id: 'E5-M-14',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'The tennis tournament had to be _______ completely because the court was flooded.',
        options: ['looked up', 'called off', 'got along with', 'looked forward to'],
        correctIndex: 1,
        explanation: 'สนามน้ำท่วมจนต้อง "ยกเลิกทั้งหมด" (cancelled completely) → called off (ต่างจาก put off ที่แปลว่าเลื่อนออกไป)'
      },
      {
        id: 'E5-M-15',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'School Library Notice: "Opening Hours: Mon–Fri 07:30–16:30. Books may be borrowed for 7 days. Late fee: 5 baht per day." If Mint returns a book 3 days late, how much must she pay?',
        options: ['5 baht', '10 baht', '15 baht', '35 baht'],
        correctIndex: 2,
        explanation: 'ค่าปรับคืนช้าวันละ 5 บาท (5 baht per day) คืนช้า 3 วัน → 5 × 3 = 15 baht'
      },
      {
        id: 'E5-M-16',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Salesperson: "Good afternoon. May I help you find anything?"\nCustomer: "_______ I\'ll let you know if I need help."',
        options: [
          'Yes, give me that shirt.',
          'How much is the check?',
          'You\'re welcome.',
          'No, thank you. I\'m just looking.'
        ],
        correctIndex: 3,
        explanation: 'ลูกค้าบอกว่าเดี๋ยวถ้าต้องการความช่วยเหลือจะบอกเอง แสดงว่าแค่อยากเดินดูก่อน คำตอบสุภาพในร้านค้าคือ "No, thank you. I\'m just looking."'
      },
      {
        id: 'E5-M-17',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'We can\'t ride our bicycles to the park right now—it\'s _______ outside!',
        options: [
          'raining cats and dogs',
          'a piece of cake',
          'hitting the books',
          'under the weather'
        ],
        correctIndex: 0,
        explanation: 'ปั่นจักรยานไปสวนไม่ได้เพราะข้างนอก "ฝนตกหนักมาก" → raining cats and dogs'
      },
      {
        id: 'E5-M-18',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'A bottle of cough syrup has the warning "KEEP OUT OF REACH OF CHILDREN". Where should parents store this bottle?',
        options: [
          'On the dining table next to the juice',
          'In a high locked cabinet where kids cannot grab it',
          'Inside a child\'s school backpack',
          'On a low shelf in the playroom'
        ],
        correctIndex: 1,
        explanation: '"KEEP OUT OF REACH OF CHILDREN" แปลว่า เก็บให้พ้นมือเด็ก จึงควรเก็บในตู้สูงที่ล็อกได้และเด็กเอื้อมไม่ถึง'
      },
      {
        id: 'E5-M-19',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Korn: "I\'m bored. There\'s nothing to do this afternoon."\nBen: "_______"\nKorn: "That sounds like a great idea!"',
        options: [
          'I\'m sorry to hear that.',
          'Congratulations!',
          'How about going to the science museum?',
          'You\'re welcome.'
        ],
        correctIndex: 2,
        explanation: 'กรณ์ตอบรับว่า "That sounds like a great idea!" (ฟังดูเป็นไอเดียที่ดีเลย) แสดงว่าเบนต้องเสนอแนะกิจกรรม → "How about + V-ing?"'
      },
      {
        id: 'E5-M-20',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'That designer smartphone _______; I\'d rather save my allowance for something more useful.',
        options: [
          'breaks a leg',
          'hits the books',
          'runs out of time',
          'costs an arm and a leg'
        ],
        correctIndex: 3,
        explanation: 'ตัดสินใจเก็บเงินไว้ซื้อของที่มีประโยชน์กว่าเพราะสมาร์ตโฟนเครื่องนั้น "แพงมาก/แพงหูฉี่" → costs an arm and a leg'
      },
      {
        id: 'E5-M-21',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Train Schedule (Bangkok → Ayutthaya): Train 101 departs 07:10 (arrives 08:25) | Train 103 departs 07:50 (arrives 09:05) | Train 105 departs 08:30 (arrives 09:45). Rose must reach Ayutthaya BEFORE 9:00 a.m. Which train must she take?',
        options: ['Train 101', 'Train 103', 'Train 105', 'Any of the three trains'],
        correctIndex: 0,
        explanation: 'โรสต้องถึงอยุธยาก่อน 9:00 น. ขบวน 101 ถึง 08:25 น. ส่วนขบวน 103 ถึง 09:05 น. (ช้าเกินไป) ดังนั้นต้องขึ้น Train 101 เท่านั้น'
      },
      {
        id: 'E5-M-22',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Check-in Staff: "Here is your boarding pass. _______"\nPassenger: "A window seat, please. I love looking at the clouds."',
        options: [
          'How many bags do you have?',
          'Would you prefer a window or an aisle seat?',
          'Where are you flying today?',
          'May I see your passport?'
        ],
        correctIndex: 1,
        explanation: 'ผู้โดยสารตอบเลือกที่นั่งริมหน้าต่าง ("A window seat, please.") คำถามของพนักงานเคาน์เตอร์เช็กอินจึงต้องถามระหว่างที่นั่งริมหน้าต่างหรือริมทางเดิน'
      },
      {
        id: 'E5-M-23',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Rose is really _______ meeting her pen pal from Japan next month.',
        options: ['putting off', 'running out of', 'looking forward to', 'breaking down'],
        correctIndex: 2,
        explanation: 'ตั้งตารอคอยที่จะได้พบเพื่อนทางจดหมายจากญี่ปุ่น → looking forward to (+ V-ing)'
      },
      {
        id: 'E5-M-24',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'A food allergy label on a cookie box states: "ALLERGEN INFO: Contains wheat, milk, and peanuts." Who should avoid eating these cookies?',
        options: [
          'People who dislike chocolate',
          'People who are allergic to seafood only',
          'Vegetarians who do not eat meat',
          'People with a peanut allergy'
        ],
        correctIndex: 3,
        explanation: 'ฉลากระบุว่ามีส่วนผสมของแป้งสาลี นม และถั่วลิสง ("peanuts") ดังนั้นผู้ที่แพ้ถั่วลิสงจึงต้องหลีกเลี่ยง'
      },
      {
        id: 'E5-M-25',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Ploy: "I\'m going onstage for the speech contest in two minutes!"\nMint: "You\'ve got this, Ploy! _______"',
        options: [
          'Break a leg!',
          'I\'m sorry to hear that.',
          'Hold on a second.',
          'Mind your step!'
        ],
        correctIndex: 0,
        explanation: 'เพื่อนกำลังจะขึ้นเวทีประกวดสุนทรพจน์ สำนวนอวยพรให้โชคดีก่อนขึ้นเวทีคือ "Break a leg!"'
      },
      {
        id: 'E5-M-26',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Because the coach had a high fever, the team had to _______ the practice until Thursday.',
        options: ['call off', 'put off', 'get over', 'take after'],
        correctIndex: 1,
        explanation: 'มีคำว่า "until Thursday" (เลื่อนไปจนถึงวันพฤหัสบดี) แปลว่าเลื่อนกำหนดการ (postpone) → put off'
      },
      {
        id: 'E5-M-27',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Notice at the school gate: "BEWARE OF THE DOG". What is the sign warning visitors about?',
        options: [
          'A dog is lost in the neighborhood.',
          'Dogs are welcome inside the shop.',
          'There is a fierce dog inside that might bite.',
          'Free dog food is given away here.'
        ],
        correctIndex: 2,
        explanation: '"BEWARE OF THE DOG" แปลว่า ระวังสุนัขดุ เตือนผู้มาเยือนให้ระวังสุนัขที่อาจกัดได้'
      },
      {
        id: 'E5-M-28',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Pim: "My pet rabbit passed away last night."\nRose: "Oh no, Pim. _______"',
        options: [
          'Congratulations!',
          'Never mind!',
          'Good for you!',
          'I\'m so sorry to hear that.'
        ],
        correctIndex: 3,
        explanation: 'เมื่อเพื่อนเล่าข่าวเศร้าว่าสัตว์เลี้ยงเสียชีวิต ต้องแสดงความเสียใจและเห็นใจด้วย "I\'m so sorry to hear that."'
      },
      {
        id: 'E5-M-29',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Everyone says Namo _______ his grandfather because they both have curly hair and love painting.',
        options: ['takes after', 'breaks down', 'looks up', 'puts off'],
        correctIndex: 0,
        explanation: 'หน้าตาและนิสัยคล้ายคุณปู่ (ผมหยักศกและชอบวาดรูปเหมือนกัน) → "take after" (ละม้ายคล้ายคลึงกับญาติผู้ใหญ่)'
      },
      {
        id: 'E5-M-30',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Cinema Ticket Prices: Regular = 200 baht | Student (with ID) = 140 baht | Wednesday Special (all seats) = 100 baht. How much does a Grade 6 student pay on Wednesday?',
        options: ['140 baht', '100 baht', '200 baht', '240 baht'],
        correctIndex: 1,
        explanation: 'วันพุธมีโปรโมชัน "Wednesday Special (all seats) = 100 baht" สำหรับทุกที่นั่ง ดังนั้นนักเรียน ป.6 ในวันพุธจ่าย 100 บาท'
      },
      {
        id: 'E5-M-31',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Korn: "Guess what! I won first prize in the national robotics competition!"\nTeacher: "_______ I\'m so proud of your hard work!"',
        options: [
          'What a pity!',
          'I\'m sorry to hear that.',
          'Congratulations!',
          'Excuse me!'
        ],
        correctIndex: 2,
        explanation: 'เมื่อเพื่อนหรือนักเรียนชนะรางวัลที่ 1 ต้องกล่าวแสดงความยินดี → "Congratulations!"'
      },
      {
        id: 'E5-M-32',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'If you don\'t know the meaning of a new English word, you can _______ it _______ in a dictionary.',
        options: [
          'put / off',
          'call / off',
          'get / over',
          'look / up'
        ],
        correctIndex: 3,
        explanation: 'ค้นหาความหมายของคำศัพท์ในพจนานุกรมใช้ Phrasal Verb "look up" (look it up)'
      },
      {
        id: 'E5-M-33',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Swimming Pool Rules: "1. Shower before entering the pool. 2. No diving in the shallow end. 3. Children under 10 must be accompanied by an adult." Which rule applies to an 8-year-old child?',
        options: [
          'The child must come with an adult.',
          'The child is not allowed to shower.',
          'The child may dive in the shallow end.',
          'The child can swim alone on weekends.'
        ],
        correctIndex: 0,
        explanation: 'กฎข้อ 3 ระบุว่าเด็กอายุต่ำกว่า 10 ปีต้องมีผู้ใหญ่มาด้วย ("must be accompanied by an adult") เด็กอายุ 8 ปีจึงต้องมากับผู้ใหญ่'
      },
      {
        id: 'E5-M-34',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Waiter: "Here is your bill, sir. That comes to 380 baht."\nCustomer: "Here is 400 baht. _______"\nWaiter: "Thank you very much, sir!"',
        options: [
          'Are you ready to order?',
          'Keep the change.',
          'Check, please.',
          'I\'m just looking.'
        ],
        correctIndex: 1,
        explanation: 'ค่าอาหาร 380 บาท ลูกค้ายื่นให้ 400 บาท และบริกรกล่าวขอบคุณอย่างมาก แสดงว่าลูกค้าให้ทิปไม่ต้องทอน → "Keep the change."'
      },
      {
        id: 'E5-M-35',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Mint is so friendly that she _______ everyone in her new class.',
        options: ['runs out of', 'breaks down', 'gets along with', 'puts off'],
        correctIndex: 2,
        explanation: 'มิ้นท์เป็นมิตรมากจึง "เข้ากันได้ดีกับ" ทุกคนในห้องใหม่ → gets along with'
      },
      {
        id: 'E5-M-36',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'School Field Trip Notice: "Destination: National Science Museum | Date: Nov 18 | Fee: 250 baht | Submit your signed permission slip by Nov 12." What must students hand in by November 12?',
        options: [
          'A science project poster',
          'A museum map',
          'A new school uniform',
          'A signed permission slip'
        ],
        correctIndex: 3,
        explanation: 'ประกาศระบุว่า "Submit your signed permission slip by Nov 12" (ส่งใบขออนุญาตผู้ปกครองที่มีลายเซ็นภายในวันที่ 12 พ.ย.)'
      },
      {
        id: 'E5-M-37',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Ben: "Would you like to come to my birthday party this Saturday?"\nNamo: "_______ I have to visit my grandparents in Chiang Mai."',
        options: [
          'I\'d love to, but I\'m afraid I can\'t.',
          'No, I hate parties.',
          'Yes, I will definitely come.',
          'You\'re welcome.'
        ],
        correctIndex: 0,
        explanation: 'นะโมติดไปเยี่ยมคุณปู่คุณย่าที่เชียงใหม่ จึงต้องปฏิเสธคำเชิญอย่างสุภาพ → "I\'d love to, but I\'m afraid I can\'t."'
      },
      {
        id: 'E5-M-38',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'It took Uncle Joe two weeks to _______ the flu, but he feels much stronger now.',
        options: ['take after', 'get over', 'call off', 'run out of'],
        correctIndex: 1,
        explanation: 'ใช้เวลา 2 สัปดาห์กว่าจะ "หายจาก" ไข้หวัดใหญ่ → get over (recover from)'
      },
      {
        id: 'E5-M-39',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'A promotion banner at a stationery shop reads: "BUY 2 GET 1 FREE on all notebooks! (Excludes art sketchbooks)". If Ploy buys 2 art sketchbooks, will she get a third one free?',
        options: [
          'Yes, because sketchbooks are notebooks.',
          'Yes, if she pays in cash.',
          'No, because art sketchbooks are excluded from the offer.',
          'Only if she buys 4 sketchbooks.'
        ],
        correctIndex: 2,
        explanation: 'วงเล็บระบุข้อยกเว้นชัดเจนว่า "(Excludes art sketchbooks)" = ไม่รวมสมุดวาดเขียน ดังนั้นจึงไม่ได้รับสิทธิ์ซื้อ 2 แถม 1'
      },
      {
        id: 'E5-M-40',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Student: "I couldn\'t hear the homework page number because the hallway was noisy. _______"\nTeacher: "Sure, it\'s pages 42 and 43."',
        options: [
          'Never mind, teacher.',
          'Congratulations!',
          'Keep the change, please.',
          'Pardon me? Could you repeat that, please?'
        ],
        correctIndex: 3,
        explanation: 'ฟังเลขหน้าการบ้านไม่ชัดและต้องการขอให้ครูพูดซ้ำอย่างสุภาพ → "Pardon me? Could you repeat that, please?"'
      },
      {
        id: 'E5-M-41',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Our school van _______ on the highway this morning, so we had to wait for a mechanic.',
        options: ['broke down', 'looked forward to', 'got along with', 'took after'],
        correctIndex: 0,
        explanation: 'ต้องรอช่างซ่อมรถบนทางด่วน แสดงว่ารถตู้ "เสีย/เครื่องดับ" → broke down (break down)'
      },
      {
        id: 'E5-M-42',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Museum Sign: "OPEN Tue–Sun 9:00 a.m.–5:00 p.m. | CLOSED Mondays | Admission: Adults 100฿, Under 12 FREE." Which statement is TRUE?',
        options: [
          'The museum is open every single day.',
          'An 11-year-old visitor enters for free on Sunday.',
          'Adults enter free on Mondays.',
          'The museum closes at 7:00 p.m.'
        ],
        correctIndex: 1,
        explanation: 'พิพิธภัณฑ์เปิดอังคาร–อาทิตย์ (ปิดวันจันทร์) และเด็กอายุต่ำกว่า 12 ปีเข้าฟรี ดังนั้นเด็กอายุ 11 ปีเข้าฟรีในวันอาทิตย์ได้'
      },
      {
        id: 'E5-M-43',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Rose: "I\'m having trouble understanding these math word problems."\nKorn: "_______ We can review them together."',
        options: [
          'Break a leg!',
          'That\'s too bad.',
          'Why don\'t we study at the library after school?',
          'Hold on a moment, please.'
        ],
        correctIndex: 2,
        explanation: 'กรณ์เสนอให้มาทบทวนด้วยกัน ("We can review them together.") รูปประโยคชวน/ให้คำแนะนำที่เหมาะสมคือ "Why don\'t we + V1...?"'
      },
      {
        id: 'E5-M-44',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Rose: "The scholarship results come out tomorrow morning! I\'m so nervous!"\nMom: "Don\'t worry, sweetheart. _______!"',
        options: [
          'It costs an arm and a leg',
          'It\'s raining cats and dogs',
          'You\'re under the weather',
          'Fingers crossed'
        ],
        correctIndex: 3,
        explanation: 'สำนวน "Fingers crossed!" (หรือ Keep your fingers crossed!) แปลว่า ขอให้โชคดี/ขอให้สมหวังดังใจ ใช้พูดตอนลุ้นผลสอบหรือผลรางวัล'
      },
      {
        id: 'E5-M-45',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Lost & Found Notice: "LOST: A silver digital watch with a blue strap near the basketball court on Tuesday. Please contact Pim in Room 6/2." Where was the watch lost?',
        options: [
          'Near the basketball court',
          'Inside Room 6/2',
          'In the school cafeteria',
          'At the library entrance'
        ],
        correctIndex: 0,
        explanation: 'ประกาศระบุชัดว่าทำหายบริเวณใกล้สนามบาสเกตบอล ("near the basketball court") ส่วนห้อง 6/2 คือห้องที่ให้เอาไปคืน'
      },
      {
        id: 'E5-M-46',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Waiter: "Good evening. _______"\nCustomer: "Yes, I\'ll have the grilled salmon and a glass of lemonade, please."',
        options: [
          'Would you like the bill now?',
          'Are you ready to order?',
          'How does the soup taste?',
          'Can I try this on?'
        ],
        correctIndex: 1,
        explanation: 'ลูกค้าตอบ "Yes" แล้วสั่งอาหารกับเครื่องดื่มทันที แสดงว่าพนักงานเสิร์ฟเพิ่งถามว่าพร้อมสั่งอาหารหรือยัง → "Are you ready to order?"'
      },
      {
        id: 'E5-M-47',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Which phrasal verb best replaces "postpone" in the sentence "Let\'s postpone the club meeting until Monday"?',
        options: ['call off', 'run out of', 'put off', 'get over'],
        correctIndex: 2,
        explanation: '"postpone" (เลื่อนออกไป) มีความหมายตรงกับ Phrasal Verb "put off" (ต่างจาก call off ที่แปลว่า cancel/ยกเลิก)'
      },
      {
        id: 'E5-M-48',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'A sign on a park footbridge says: "DISMOUNT AND WALK YOUR BICYCLE ACROSS THE BRIDGE". What must cyclists do?',
        options: [
          'Ride as fast as possible across the bridge.',
          'Leave their bicycles locked at the park gate.',
          'Ring their bicycle bells while riding across.',
          'Get off their bicycles and push them across.'
        ],
        correctIndex: 3,
        explanation: '"DISMOUNT" แปลว่า ลงจากจักรยาน แล้วจูงเดินข้ามสะพาน ("walk your bicycle across")'
      },
      {
        id: 'E5-M-49',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ม.1',
        prompt: 'Receptionist: "Hello, Sunrise School. _______"\nCaller: "Hello, could I speak to the principal\'s office, please?"\nReceptionist: "Hold on a moment, I\'ll transfer your call."',
        options: [
          'How may I help you?',
          'Who are you?',
          'Goodbye and thank you.',
          'I\'m sorry to hear that.'
        ],
        correctIndex: 0,
        explanation: 'พนักงานรับโทรศัพท์ของโรงเรียน/องค์กรจะกล่าวทักทายอย่างสุภาพว่า "How may I help you?" (มีอะไรให้ช่วยคะ/ครับ)'
      },
      {
        id: 'E5-M-50',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'medium',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'ห้องแข่งขันสูง ม.1',
        prompt: 'Weather Forecast: [Thu: Heavy Rain 26°C | Fri: Thunderstorms 25°C | Sat: Sunny & Clear 30°C | Sun: Cloudy with Showers 27°C]. Which day is BEST for an outdoor class picnic?',
        options: ['Thursday', 'Saturday', 'Friday', 'Sunday'],
        correctIndex: 1,
        explanation: 'วันพฤหัสบดี ศุกร์ และอาทิตย์มีฝน/พายุฝนฟ้าคะนอง มีเพียงวันเสาร์ที่แดดออกท้องฟ้าแจ่มใส ("Sunny & Clear") จึงเหมาะกับการปิกนิกกลางแจ้งที่สุด'
      }
    ],
    hard: [
      {
        id: 'E5-H-01',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Friend: "Would you mind if I borrowed your laptop for the whole weekend?"\nYou (you need it to finish your science report): "_______"',
        options: [
          'Not at all! Don\'t touch my laptop!',
          'No way, go buy your own laptop.',
          'I\'m really sorry, but I actually need it to finish my science report.',
          'Of course not, I can\'t lend it to you.'
        ],
        correctIndex: 2,
        explanation: 'หากจำเป็นต้องปฏิเสธคำขอ "Would you mind if I...?" อย่างสุภาพ ให้ขอโทษและชี้แจงเหตุผลโดยไม่หยาบคาย → "I\'m really sorry, but I actually need it..." (ตัวเลือก A และ D ใช้ Not at all / Of course not ซึ่งแปลว่าอนุญาต จึงขัดแย้งกับใจความ)'
      },
      {
        id: 'E5-H-02',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Uncle Dan lives in Australia now, so we only get to see him _______.',
        options: [
          'on cloud nine',
          'biting the bullet',
          'spilling the beans',
          'once in a blue moon'
        ],
        correctIndex: 3,
        explanation: 'คุณลุงย้ายไปอยู่ออสเตรเลียแล้ว พวกเราจึงได้เจอกันแค่ "นานๆ ครั้ง" → once in a blue moon'
      },
      {
        id: 'E5-H-03',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Science Fair Flyer: "Open to Grades 4–6 students in teams of 2–3. Register by Oct 20 (max 15 teams). Projects must be original—no store-bought kits allowed." Which group is ELIGIBLE to join?',
        options: [
          'Two Grade 6 students who built their own solar oven and register on Oct 18',
          'One Grade 5 student working alone with a handmade volcano',
          'Four Grade 6 students registering on Oct 15',
          'Two Grade 4 students who assembled a store-bought robot kit on Oct 19'
        ],
        correctIndex: 0,
        explanation: 'เงื่อนไข: ป.4–ป.6, ทีมละ 2–3 คน, ลงทะเบียนภายใน 20 ต.ค., และต้องสร้างเองห้ามใช้ชุดคิตสำเร็จรูป มีเพียงตัวเลือก A ที่ผ่านทุกเงื่อนไข (2 คน ป.6 ทำเอง ลงทะเบียน 18 ต.ค.)'
      },
      {
        id: 'E5-H-04',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Customer: "_______ My mushroom soup is completely cold."\nWaiter: "I sincerely apologize, madam. I\'ll bring you a fresh, hot bowl right away."',
        options: [
          'This restaurant serves terrible food!',
          'Excuse me, could you possibly warm this up for me?',
          'Never mind, I love cold soup anyway.',
          'Hold on a second, give me the check.'
        ],
        correctIndex: 1,
        explanation: 'การแจ้งปัญหาอาหารในร้านอย่างสุภาพและรักษามารยาทใช้โครงสร้าง "Excuse me, could you possibly...?" เพื่อขอให้ช่วยอุ่นหรือเปลี่ยนให้ใหม่'
      },
      {
        id: 'E5-H-05',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Even though Tom hates going to the dentist, his toothache got so bad that he had to _______ and make an appointment.',
        options: [
          'spill the beans',
          'sit on the fence',
          'bite the bullet',
          'burn the midnight oil'
        ],
        correctIndex: 2,
        explanation: 'แม้จะกลัวหมอฟันแต่ปวดฟันหนักมากจนต้อง "กัดฟันยอมทำสิ่งที่ยาก/หลีกเลี่ยงไม่ได้" → bite the bullet'
      },
      {
        id: 'E5-H-06',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Express Train Timetable: [Train A: 06:30* | Train B: 07:15 | Train C: 08:00**] Footnotes: *Does not operate on weekends or public holidays. **Express—skips Bang Sue & Don Mueang stations. If Namo needs to board at Don Mueang on Sunday morning, which train can he take?',
        options: [
          'Train A only',
          'Train C only',
          'Both Train A and Train B',
          'Train B only'
        ],
        correctIndex: 3,
        explanation: 'วันอาทิตย์เป็นวันหยุดสุดสัปดาห์ ทำให้ Train A ไม่วิ่ง (*Does not operate on weekends) และ Train C ไม่จอดสถานีดอนเมือง (**skips Don Mueang) ดังนั้นขึ้นได้เฉพาะ Train B เท่านั้น'
      },
      {
        id: 'E5-H-07',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Situation: On a rainy Monday morning, Korn drops his backpack in a puddle and misses the school bus. He sighs and mutters, "Well, what a fantastic start to the week!" What does Korn actually mean?',
        options: [
          'He is frustrated because his week started terribly.',
          'He is excited to walk to school in the rain.',
          'He thinks Mondays are always lucky days.',
          'He is grateful that the bus left early.'
        ],
        correctIndex: 0,
        explanation: 'นี่คือการพูดประชดประชัน (Sarcasm/Irony) จากบริบทที่ทำกระเป๋าตกน้ำและตกรถโรงเรียน พร้อมถอนหายใจ ("sighs and mutters") แปลว่าเขารู้สึกหงุดหงิดที่สัปดาห์เริ่มต้นได้อย่างย่ำแย่'
      },
      {
        id: 'E5-H-08',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Ploy was supposed to keep the surprise party a secret, but she accidentally _______ during lunch!',
        options: [
          'sat on the fence',
          'spilled the beans',
          'bit the bullet',
          'called it a day'
        ],
        correctIndex: 1,
        explanation: 'ต้องเก็บงานปาร์ตี้เซอร์ไพรส์เป็นความลับ แต่เผลอ "หลุดปากเปิดเผยความลับ" → spilled the beans (spill the beans)'
      },
      {
        id: 'E5-H-09',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Library Policy: "Standard loan: 14 days. You may renew a book ONCE for 7 more days UNLESS another member has reserved it." Rose borrowed a novel 14 days ago, and another student placed a reservation on it yesterday. What must Rose do?',
        options: [
          'Keep the book for 7 more days automatically.',
          'Renew the book online twice.',
          'Return the book now because reserved books cannot be renewed.',
          'Pay a fine before borrowing it for another month.'
        ],
        correctIndex: 2,
        explanation: 'เงื่อนไขระบุคำว่า "UNLESS another member has reserved it" (เว้นแต่จะมีสมาชิกคนอื่นจองต่อ) เมื่อมีคนจองแล้ว โรสจึงต่ออายุยืมไม่ได้และต้องนำหนังสือมาคืนทันที'
      },
      {
        id: 'E5-H-10',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Guest: "Excuse me, I booked a quiet non-smoking room, but my room smells strongly of smoke."\nReceptionist: "_______ Let me move you to a freshly cleaned room on the top floor immediately."',
        options: [
          'That\'s not my fault, sir.',
          'You should open the window yourself.',
          'Never mind, you\'ll get used to it.',
          'I\'m terribly sorry for the inconvenience.'
        ],
        correctIndex: 3,
        explanation: 'พนักงานต้อนรับโรงแรมเมื่อเกิดข้อผิดพลาดเรื่องห้องพักต้องกล่าวขออภัยอย่างเป็นทางการและสุภาพมาก → "I\'m terribly sorry for the inconvenience."'
      },
      {
        id: 'E5-H-11',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'While cleaning the attic, Mint unexpectedly _______ a box of her grandmother\'s old postcards from 1975.',
        options: ['came across', 'turned down', 'looked down on', 'made up for'],
        correctIndex: 0,
        explanation: '"come across" แปลว่า บังเอิญไปพบ (สิ่งของ/ข้อมูล) โดยไม่ได้ตั้งใจ (find by chance)'
      },
      {
        id: 'E5-H-12',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Allergy Medicine Warning: "May cause drowsiness. Do not drive or operate heavy machinery after taking. Consult a doctor before giving to children under 12." Which statement is TRUE?',
        options: [
          'The medicine gives you extra energy to drive.',
          'People who take this medicine may feel sleepy and should not drive.',
          'Children aged 10 can safely take it without asking a doctor.',
          'Only truck drivers are allowed to take this medicine.'
        ],
        correctIndex: 1,
        explanation: '"drowsiness" แปลว่า อาการง่วงซึม ฉลากเตือนว่าอาจทำให้ง่วงและห้ามขับรถหรือคุมเครื่องจักรหนัก และเด็กต่ำกว่า 12 ปีต้องปรึกษาแพทย์ก่อน'
      },
      {
        id: 'E5-H-13',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Caller: "Hello, is this Pizza Palace? I\'d like to order two large pizzas."\nReceiver: "_______ This is a private residence."\nCaller: "Oh, I\'m so sorry to bother you!"',
        options: [
          'Hold on, I\'ll bake them right now.',
          'Speaking. What toppings would you like?',
          'I\'m afraid you have the wrong number.',
          'Would you like to leave a message?'
        ],
        correctIndex: 2,
        explanation: 'ปลายสายโทรมาสั่งพิซซ่าแต่ที่นี่เป็นบ้านพักส่วนตัว ("This is a private residence.") จึงต้องแจ้งอย่างสุภาพว่าโทรผิดเบอร์ → "I\'m afraid you have the wrong number."'
      },
      {
        id: 'E5-H-14',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Missing the early train seemed unlucky at first, but it turned out to be _______ because I met my favorite author on the next train!',
        options: [
          'once in a blue moon',
          'the ball in my court',
          'sitting on the fence',
          'a blessing in disguise'
        ],
        correctIndex: 3,
        explanation: 'ตอนแรกดูเหมือนโชคร้าย (ตกรถไฟ) แต่สุดท้ายกลับกลายเป็นเรื่องดี (ได้เจอนักเขียนคนโปรด) ตรงกับสำนวน "a blessing in disguise" (โชคร้ายที่กลายเป็นดี)'
      },
      {
        id: 'E5-H-15',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Amusement Park Ride Policy: [Under 100 cm: Not permitted | 100–129 cm: Must ride with an adult 18+ | 130 cm+: May ride alone]. Ben is 125 cm tall and is visiting with his 16-year-old brother. Can Ben ride?',
        options: [
          'No, because his brother is under 18 years old.',
          'Yes, because 125 cm is above 100 cm and his brother is older.',
          'Yes, Ben can ride alone.',
          'No, because nobody under 18 can enter the park.'
        ],
        correctIndex: 0,
        explanation: 'เบนสูง 125 ซม. อยู่ในช่วง 100–129 ซม. ซึ่งบังคับต้องนั่งกับผู้ใหญ่ที่อายุ 18 ปีขึ้นไป ("an adult 18+") พี่ชายของเบนอายุ 16 ปี จึงยังไม่เข้าเกณฑ์ผู้ใหญ่'
      },
      {
        id: 'E5-H-16',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Doctor: "Take these antibiotics for five days and drink plenty of fluids. _______"\nPatient: "Understood, doctor. Thank you very much."',
        options: [
          'Break a leg at the hospital.',
          'If the symptoms persist after three days, please come back for a check-up.',
          'You shouldn\'t take any medicine at all.',
          'Never mind if you feel worse.'
        ],
        correctIndex: 1,
        explanation: 'คำแนะนำติดตามอาการของแพทย์ที่เป็นธรรมชาติและสมเหตุสมผลคือ "หากอาการยังไม่ดีขึ้นหลังผ่านไป 3 วัน ให้กลับมาตรวจซ้ำ" ("If the symptoms persist...")'
      },
      {
        id: 'E5-H-17',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'I can\'t _______ the loud construction noise next door anymore—I can barely concentrate on my homework!',
        options: ['bring up', 'run into', 'put up with', 'come across'],
        correctIndex: 2,
        explanation: 'ทนฟังเสียงก่อสร้างดังข้างบ้านไม่ไหวแล้ว → "put up with" แปลว่า อดทนต่อ (tolerate)'
      },
      {
        id: 'E5-H-18',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Parking Garage Rates: "First 30 minutes: FREE | Thereafter: 20 baht per hour (part of an hour counts as a full hour) | Daily Maximum: 150 baht." Rose\'s father parks from 10:00 a.m. to 12:45 p.m. How much must he pay?',
        options: ['40 baht', '50 baht', '150 baht', '60 baht'],
        correctIndex: 3,
        explanation: 'จอดตั้งแต่ 10:00 ถึง 12:45 รวม 2 ชั่วโมง 45 นาที หักฟรี 30 นาทีแรก เหลือ 2 ชั่วโมง 15 นาที กฎระบุว่าเศษของชั่วโมงคิดเต็ม 1 ชั่วโมง จึงคิดเป็น 3 ชั่วโมง → 3 × 20 = 60 baht!'
      },
      {
        id: 'E5-H-19',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Rose wants to ask her teacher for a big favor (writing a recommendation letter). Which request is the MOST polite and appropriate?',
        options: [
          'I was wondering if you could possibly write a recommendation letter for me.',
          'Write a recommendation letter for me before Friday, okay?',
          'Do you mind to write me a letter right now?',
          'Give me a recommendation letter because I need it.'
        ],
        correctIndex: 0,
        explanation: 'การขอความช่วยเหลือเรื่องสำคัญจากครูหรือผู้ใหญ่ โครงสร้างที่สุภาพนุ่มนวลที่สุดคือ "I was wondering if you could possibly + V1..." (ส่วน C ผิดไวยากรณ์เพราะ mind ต้องตามด้วย V-ing)'
      },
      {
        id: 'E5-H-20',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'When Rose learned she had won a full scholarship to her dream school, she was _______ all week!',
        options: [
          'under the weather',
          'on cloud nine',
          'sitting on the fence',
          'burning the midnight oil'
        ],
        correctIndex: 1,
        explanation: 'ได้ทุนเต็มจำนวนเข้าโรงเรียนในฝัน ย่อม "ดีใจสุดขีด/มีความสุขมาก" → on cloud nine'
      },
      {
        id: 'E5-H-21',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Airport Security Notice: "Carry-on liquids must be in containers of 100 ml or less, all fitting inside ONE clear 1-liter resealable plastic bag per passenger." Which item will be REJECTED at security?',
        options: [
          'A 50 ml bottle of hand sanitizer inside a clear zip bag',
          'Two 80 ml bottles of lotion in one clear 1-liter bag',
          'A half-empty 250 ml shampoo bottle containing 80 ml of shampoo',
          'A solid bar of soap in a dry pouch'
        ],
        correctIndex: 2,
        explanation: 'กฎระบุขนาด "ภาชนะ" ("containers of 100 ml or less") แม้จะมีแชมพูเหลือแค่ 80 ml แต่ขวดบรรจุมีขนาด 250 ml เกิน 100 ml จึงถูกปฏิเสธไม่ให้ถือขึ้นเครื่อง!'
      },
      {
        id: 'E5-H-22',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Customer: "Excuse me, the zipper on this jacket I bought yesterday is already broken. Here is my receipt."\nStore Manager: "I\'m very sorry about that. _______"',
        options: [
          'We don\'t sell receipts here.',
          'Why did you break the zipper?',
          'Keep the change, please.',
          'Would you prefer a full refund or an exchange for a new one?'
        ],
        correctIndex: 3,
        explanation: 'ลูกค้ามีใบเสร็จและสินค้าชำรุดจากร้าน ผู้จัดการร้านที่มืออาชีพจะขอโทษและเสนอทางเลือกคืนเงินหรือเปลี่ยนตัวใหม่ → "Would you prefer a full refund or an exchange for a new one?"'
      },
      {
        id: 'E5-H-23',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'My sister had to _______ all week to finish her university research paper before the deadline.',
        options: [
          'burn the midnight oil',
          'spill the beans',
          'sit on the fence',
          'be a blessing in disguise'
        ],
        correctIndex: 0,
        explanation: 'ทำงานวิจัยดึกดื่นตลอดทั้งสัปดาห์เพื่อให้ทันกำหนดส่ง → "burn the midnight oil" (ทำงานหรืออ่านหนังสือดึกดื่น)'
      },
      {
        id: 'E5-H-24',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Cafeteria Survey (200 students voted for favorite lunch): [Pad Thai: 75 | Chicken Rice: 60 | Noodle Soup: 45 | Fried Rice: 20]. Which conclusion is supported by the data?',
        options: [
          'More than half of the students chose Pad Thai.',
          'Pad Thai and Chicken Rice together received more than two-thirds of the votes.',
          'Fried Rice was more popular than Noodle Soup.',
          'Noodle Soup received more than a quarter of all votes.'
        ],
        correctIndex: 1,
        explanation: 'เช็กทีละข้อจากทั้งหมด 200 คน: ผัดไทย + ข้าวมันไก่ = 75 + 60 = 135 คน (67.5%) ซึ่งมากกว่า 2/3 (133.3 คน) จึงตอบข้อ B ส่วน A ผิด (75 น้อยกว่าครึ่งหนึ่งคือ 100), C ผิด (20 < 45), และ D ผิด (ก๋วยเตี๋ยวได้ 45 ซึ่งน้อยกว่าหนึ่งในสี่คือ 50)'
      },
      {
        id: 'E5-H-25',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Judge: "Your piano performance today was truly breathtaking, Mint!"\nMint (responding modestly and politely): "_______"',
        options: [
          'Yes, I know I am the best pianist here.',
          'No, I played horribly and you are wrong.',
          'Thank you so much! It\'s very kind of you to say so.',
          'Never mind, don\'t mention it.'
        ],
        correctIndex: 2,
        explanation: 'การตอบรับคำชมอย่างสุภาพและถ่อมตัวที่เป็นธรรมชาติในภาษาอังกฤษคือ "Thank you so much! It\'s very kind of you to say so."'
      },
      {
        id: 'E5-H-26',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Korn couldn\'t decide whether to join the coding club or the robotics club, so he kept _______ for two weeks.',
        options: [
          'on cloud nine',
          'biting the bullet',
          'spilling the beans',
          'sitting on the fence'
        ],
        correctIndex: 3,
        explanation: 'ลังเลไม่ยอมตัดสินใจเลือกข้างใดข้างหนึ่ง → "sit on the fence" (ลังเล/ไม่เลือกฝ่าย)'
      },
      {
        id: 'E5-H-27',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Concert Hall Policy: "Doors open at 6:30 p.m. Performance starts promptly at 7:00 p.m. Latecomers will ONLY be admitted during the intermission at 7:45 p.m." If a family arrives at 7:10 p.m., what will happen?',
        options: [
          'They must wait outside the hall until 7:45 p.m.',
          'They can walk quietly to their seats right away.',
          'They will receive a full refund immediately.',
          'The performance will pause for them to sit down.'
        ],
        correctIndex: 0,
        explanation: 'การแสดงเริ่มตรงเวลา 19:00 น. และผู้มาสาย ("Latecomers") จะได้รับอนุญาตให้เข้าหอประชุมได้เฉพาะช่วงพักครึ่งเวลา 19:45 น. เท่านั้น'
      },
      {
        id: 'E5-H-28',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Ploy: "I think we should make our science poster completely dark black with tiny gray text."\nRose (disagreeing tactfully): "_______ However, lighter colors might be easier for the judges to read from afar."',
        options: [
          'That is a terrible idea!',
          'I see your point, and black looks dramatic.',
          'You never listen to anyone.',
          'Never mind, let\'s cancel the project.'
        ],
        correctIndex: 1,
        explanation: 'การเห็นต่างอย่างมีมารยาทในการทำงานกลุ่มควรยอมรับมุมมองของเพื่อนก่อน ("I see your point...") แล้วค่อยเสนอข้อปรับปรุงด้วย "However..."'
      },
      {
        id: 'E5-H-29',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'My cousin _______ a well-paid job offer in another city because she wanted to stay close to her parents.',
        options: ['came across', 'brought up', 'turned down', 'ran into'],
        correctIndex: 2,
        explanation: 'อยากอยู่ใกล้พ่อแม่จึง "ปฏิเสธ" ข้อเสนองานในต่างจังหวัด → "turn down" (ปฏิเสธข้อเสนอ/คำเชิญ)'
      },
      {
        id: 'E5-H-30',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Community Recycling Notice: "ACCEPTED: Clean plastic bottles (caps removed), flattened cardboard, aluminum cans. NOT ACCEPTED: Greasy pizza boxes, broken glass, plastic bags." Which item can go into this bin?',
        options: [
          'A pizza box stained with cheese and oil',
          'A shattered drinking glass',
          'A clean plastic shopping bag',
          'A rinsed water bottle with its cap taken off'
        ],
        correctIndex: 3,
        explanation: 'สิ่งที่รับรีไซเคิลคือขวดพลาสติกที่ล้างสะอาดและถอดฝาออกแล้ว ("Clean plastic bottles (caps removed)") ส่วนกล่องพิซซ่าเปื้อนน้ำมัน แก้วแตก และถุงพลาสติกอยู่ในรายการไม่รับ'
      },
      {
        id: 'E5-H-31',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Two teachers are talking in the hallway, and Namo needs to tell Mr. Lee an urgent message from the principal. How should Namo start?',
        options: [
          'Excuse me, sorry to interrupt, Mr. Lee, but the principal asked to see you right away.',
          'Stop talking now! The principal wants you.',
          'Hey Lee! Listen to me for a second.',
          'Hold on, you guys are talking too much.'
        ],
        correctIndex: 0,
        explanation: 'เมื่อจำเป็นต้องขัดจังหวะบทสนทนาของผู้ใหญ่เพราะมีเรื่องด่วน ต้องใช้ประโยคสุภาพว่า "Excuse me, sorry to interrupt, ..."'
      },
      {
        id: 'E5-H-32',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Coach: "I\'ve given you two options for the training schedule. Now _______—let me know what you decide by tomorrow."',
        options: [
          'it\'s a blessing in disguise',
          'the ball is in your court',
          'you\'re on cloud nine',
          'it\'s once in a blue moon'
        ],
        correctIndex: 1,
        explanation: 'โค้ชให้ตัวเลือกไปแล้วและถึงตาที่เราต้องเป็นฝ่ายตัดสินใจและลงมือทำ → "the ball is in your court" (ถึงตาคุณตัดสินใจ/รับผิดชอบแล้ว)'
      },
      {
        id: 'E5-H-33',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Online Bookstore Shipping Table: [Orders under 500฿: Standard 45฿, Express 90฿ | Orders 500฿+: Standard FREE, Express 50฿]. Pim buys books totaling 520 baht and chooses Express shipping. What is her total cost?',
        options: ['520 baht', '565 baht', '570 baht', '610 baht'],
        correctIndex: 2,
        explanation: 'ยอดซื้อ 520 บาท (เกิน 500 บาท) ได้สิทธิ์ส่ง Standard ฟรี แต่พิมเลือก Express ซึ่งมีค่าส่ง 50 บาท → รวม 520 + 50 = 570 baht'
      },
      {
        id: 'E5-H-34',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Gate Agent: "Attention passengers on Flight TG204 to Chiang Mai. Due to heavy fog, boarding has been delayed by 40 minutes and moved to Gate B9."\nPassenger: "Excuse me, _______"\nGate Agent: "No, sir. Your current boarding pass is still valid."',
        options: [
          'Where is Chiang Mai located?',
          'How much does a new ticket cost?',
          'Can I fly the airplane myself?',
          'Do I need to get a new boarding pass?'
        ],
        correctIndex: 3,
        explanation: 'เจ้าหน้าที่ตอบว่า "No, sir. Your current boarding pass is still valid." (ไม่ต้องครับ บอร์ดดิ้งพาสใบเดิมยังใช้ได้) คำถามจึงต้องถามว่าต้องออกบอร์ดดิ้งพาสใหม่หรือไม่'
      },
      {
        id: 'E5-H-35',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Ben missed Monday\'s math lesson, so he stayed after school to _______ the work he had missed.',
        options: ['make up for', 'look down on', 'turn down', 'put up with'],
        correctIndex: 0,
        explanation: 'อยู่ต่อหลังเลิกเรียนเพื่อ "ชดเชย" งานที่ขาดไป → "make up for" (ชดเชย/ทดแทน)'
      },
      {
        id: 'E5-H-36',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Hotel Checkout Policy: "Standard checkout is 12:00 p.m. Late checkout until 3:00 p.m. costs 50% of the room rate (subject to availability). After 3:00 p.m., a full extra night will be charged." If a guest checks out at 4:15 p.m., what applies?',
        options: [
          'The guest pays 50% of one night\'s rate.',
          'The guest is charged for one full extra night.',
          'Late checkout is always free for families.',
          'The guest pays nothing if the room is clean.'
        ],
        correctIndex: 1,
        explanation: 'นโยบายระบุว่าหลัง 15:00 น. ("After 3:00 p.m.") จะถูกคิดค่าห้องเต็ม 1 คืน ("a full extra night") ดังนั้นเช็กเอาต์ 16:15 น. ต้องจ่ายเต็มคืน'
      },
      {
        id: 'E5-H-37',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Korn: "Guess who I just saw at the bookstore? Our old Grade 3 teacher, Mr. Jack!"\nMint: "_______ I thought he moved to Canada two years ago!"',
        options: [
          'Mind your step!',
          'You\'re welcome!',
          'You\'re kidding! Really?',
          'I\'m afraid I can\'t.'
        ],
        correctIndex: 2,
        explanation: 'มิ้นท์ประหลาดใจมากเพราะนึกว่าคุณครูย้ายไปแคนาดาแล้ว สำนวนแสดงความตกใจ/ไม่อยากเชื่ออย่างเป็นธรรมชาติกับเพื่อนคือ "You\'re kidding! Really?"'
      },
      {
        id: 'E5-H-38',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'A true leader respects everyone and never _______ people who have less money or experience.',
        options: ['makes up for', 'comes across', 'runs into', 'looks down on'],
        correctIndex: 3,
        explanation: 'ผู้นำที่ดีจะเคารพทุกคนและไม่เคย "ดูถูก/ดูแคลน" ผู้อื่น → "look down on" (ดูถูก)'
      },
      {
        id: 'E5-H-39',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Museum Photography Policy: "Personal non-flash photos are allowed in Permanent Galleries only. Tripods and selfie sticks are banned everywhere. No photography of any kind in the Royal Treasures Hall." Which action is PERMITTED?',
        options: [
          'Taking a handheld smartphone photo without flash in a Permanent Gallery',
          'Using a tripod without flash in a Permanent Gallery',
          'Taking a no-flash photo inside the Royal Treasures Hall',
          'Using a selfie stick in the Permanent Galleries'
        ],
        correctIndex: 0,
        explanation: 'อนุญาตให้ถ่ายภาพส่วนตัวโดยไม่ใช้แฟลชได้เฉพาะใน Permanent Galleries และห้ามใช้ขาตั้งกล้อง/ไม้เซลฟี่ทุกพื้นที่ รวมถึงห้ามถ่ายภาพทุกชนิดใน Royal Treasures Hall → มีเพียงข้อ A ที่ทำได้'
      },
      {
        id: 'E5-H-40',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Team Leader: "So Ben prepares the slides, Ploy writes the script, and I design the quiz. _______"\nMembers: "Yes, everything is crystal clear!"',
        options: [
          'Sorry, you have the wrong number.',
          'Just to make sure we\'re on the same page, does everyone agree with their role?',
          'Never mind, nobody needs to do anything.',
          'I\'m sorry to hear that.'
        ],
        correctIndex: 1,
        explanation: 'หัวหน้าทีมสรุปหน้าที่ของทุกคนแล้วต้องการทวนความเข้าใจให้ตรงกัน สำนวนที่เหมาะที่สุดคือ "Just to make sure we\'re on the same page..." (เพื่อให้แน่ใจว่าเราเข้าใจตรงกัน)'
      },
      {
        id: 'E5-H-41',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Guess who I _______ at the skytrain station this morning? My primary school English teacher!',
        options: ['put up with', 'turned down', 'ran into', 'made up for'],
        correctIndex: 2,
        explanation: 'บังเอิญเจอ "คน" ที่สถานีรถไฟฟ้าโดยไม่ได้นัดหมาย → "run into" (meet someone unexpectedly)'
      },
      {
        id: 'E5-H-42',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'City Bus Transfer Notice: "A 15-baht transfer ticket lets you switch to ONE connecting bus within 60 minutes in the SAME direction. Not valid for return trips." Namo buys a transfer ticket heading north at 09:10. Which ride is VALID?',
        options: [
          'Boarding a southbound bus back home at 09:40',
          'Boarding a second northbound bus at 10:25',
          'Taking two different northbound buses at 09:30 and 09:50',
          'Boarding one connecting northbound bus at 09:55'
        ],
        correctIndex: 3,
        explanation: 'เงื่อนไข: ต่อรถได้ 1 คัน ภายใน 60 นาที (ไม่เกิน 10:10 น.) และต้องไปทิศทางเดิม (ทิศเหนือ ห้ามขากลับ) ดังนั้นขึ้นรถต่อทิศเหนือ 1 คันเวลา 09:55 น. จึงใช้ได้ถูกต้อง'
      },
      {
        id: 'E5-H-43',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'application',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'Pim: "Could you read my essay draft and tell me honestly what you think?"\nRose (giving constructive, kind feedback): "_______"',
        options: [
          'Your main ideas are really strong, though shortening the introduction might make it flow even better.',
          'This essay is boring and makes no sense at all.',
          'I didn\'t read it because it looked too long.',
          'Congratulations on winning the Nobel Prize!'
        ],
        correctIndex: 0,
        explanation: 'การให้ข้อเสนอแนะเชิงสร้างสรรค์อย่างมีมารยาท (Constructive Feedback) ควรเริ่มจากชมจุดแข็งก่อนแล้วค่อยเสนอแนะจุดที่ปรับปรุงได้ด้วยน้ำเสียงนุ่มนวล'
      },
      {
        id: 'E5-H-44',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'During the student council meeting, Rose decided to _______ the idea of adding more shaded benches to the playground.',
        options: ['look down on', 'bring up', 'turn down', 'put up with'],
        correctIndex: 1,
        explanation: '"bring up" ในบริบทการประชุมแปลว่า ยกประเด็น/เสนอหัวข้อขึ้นมาพูดคุย (mention / raise a topic)'
      },
      {
        id: 'E5-H-45',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'School Uniform Announcement: "PE uniforms are worn every Wednesday. However, during Final Exam Week (Feb 24–28), ALL students must wear regular school uniforms every day, including Wednesday." What must students wear on Wednesday, Feb 26?',
        options: [
          'Their PE uniform as usual',
          'Casual clothes of their choice',
          'Their regular school uniform',
          'A Scout uniform'
        ],
        correctIndex: 2,
        explanation: 'วันที่ 26 ก.พ. อยู่ในช่วงสัปดาห์สอบปลายภาค (24–28 ก.พ.) ประกาศระบุข้อยกเว้นว่าทุกคนต้องใส่ชุดนักเรียนปกติทุกวันรวมถึงวันพุธ'
      },
      {
        id: 'E5-H-46',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Situational Dialogues & Politeness',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'A: "Did you say we are meeting at the library at 3:15?"\nB: "Actually, I said 3:50—fifteen minutes before the bookstore closes."\nA: "_______ I almost got the time mixed up!"',
        options: [
          'That\'s none of your business.',
          'Hold on, who is speaking?',
          'Break a leg at the library!',
          'Oh, thanks for clarifying!'
        ],
        correctIndex: 3,
        explanation: 'เมื่อเพื่อนช่วยแก้ความเข้าใจผิดเรื่องเวลา (3:15 vs 3:50) คำตอบที่สุภาพและตรงบริบทคือ "Oh, thanks for clarifying!" (ขอบคุณที่ช่วยย้ำให้ชัดเจนนะ!)'
      },
      {
        id: 'E5-H-47',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Although Mint and her brother are good friends, they rarely _______ when choosing a movie to watch.',
        options: [
          'see eye to eye',
          'burn the midnight oil',
          'spill the beans',
          'bite the bullet'
        ],
        correctIndex: 0,
        explanation: 'แม้จะเป็นพี่น้องที่สนิทกันแต่แทบไม่ค่อย "เห็นตรงกัน/ใจตรงกัน" เวลาเลือกหนัง → "see eye to eye" (agree completely)'
      },
      {
        id: 'E5-H-48',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'School Electricity Usage Chart (in kWh): [Jan: 4,200 | Feb: 4,100 | Mar (AC Campaign Started): 3,600 | Apr (School Break): 1,800]. Why did electricity usage drop sharply in April?',
        options: [
          'Because the school bought twice as many computers',
          'Because students were away on school break',
          'Because electricity prices doubled in April',
          'Because the air-conditioning campaign ended in March'
        ],
        correctIndex: 1,
        explanation: 'ในเดือนเมษายนมีการระบุกำกับไว้ว่า "(School Break)" คือช่วงปิดภาคเรียน ทำให้นักเรียนไม่อยู่โรงเรียนและค่าไฟลดฮวบเหลือ 1,800 kWh'
      },
      {
        id: 'E5-H-49',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Common M.1 Idioms & Phrasal Verbs',
        bloom: 'comprehension',
        sourceStyle: 'สาธิตฯ ขั้นสูง',
        prompt: 'We have been practicing our drama lines for four hours straight and everyone is exhausted. Let\'s _______ and continue tomorrow morning.',
        options: [
          'spill the beans',
          'sit on the fence',
          'call it a day',
          'bring it up'
        ],
        correctIndex: 2,
        explanation: 'ซ้อมบทละครติดต่อกัน 4 ชั่วโมงจนหมดแรงและจะมาต่อพรุ่งนี้เช้า จึงพูดว่า "พอแค่นี้ก่อนสำหรับวันนี้" → "call it a day"'
      },
      {
        id: 'E5-H-50',
        moduleId: 'E5',
        subjectId: 'english',
        difficulty: 'hard',
        subSkill: 'Signs, Notices & Charts',
        bloom: 'application',
        sourceStyle: 'Gifted / EP ม.1',
        prompt: 'Spelling Bee Rules: "Each round lasts 3 minutes. Contestants get ONE chance to ask for the word\'s definition and ONE chance to hear it in a sentence. Once a contestant starts spelling aloud, they cannot restart." Which action results in a rule violation?',
        options: [
          'Asking the judge to use the word in a sentence before spelling',
          'Asking for the meaning of the word once',
          'Taking 10 seconds to think silently before starting to spell',
          'Stopping halfway through spelling a word and asking to start over'
        ],
        correctIndex: 3,
        explanation: 'กฎระบุชัดเจนว่าเมื่อเริ่มสะกดออกเสียงแล้ว ห้ามเริ่มสะกดใหม่ ("Once a contestant starts spelling aloud, they cannot restart.") ดังนั้นการหยุดกลางคันแล้วขอเริ่มใหม่จึงผิดกติกา'
      }
    ]
  }
};
