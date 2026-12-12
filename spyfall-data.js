(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});

  const PACKS = [
    { id: 'all', label: 'ทุกหมวด' },
    { id: 'shonen', label: 'Shonen แอ็กชัน' },
    { id: 'modern', label: 'ยุคใหม่สุดฮิต' },
    { id: 'fantasy', label: 'แฟนตาซี / ต่างโลก' },
    { id: 'slice', label: 'ชีวิตประจำวัน / กีฬา' }
  ];

  // 32 Iconic Anime Locations (8 per pack), paired via undercoverId
  const LOCATIONS = [
    // ---- SHONEN (8) ----
    {
      id: 'ua-high',
      pack: 'shonen',
      icon: '🏫',
      nameTh: 'โรงเรียนฮีโร่ U.A.',
      nameEn: 'U.A. High School',
      anime: 'My Hero Academia',
      undercoverId: 'jujutsu-high',
      roles: [
        'นักเรียนห้อง 1-A',
        'อาจารย์ประจำชั้นสายโหด',
        'ช่างประดิษฐ์อุปกรณ์ซัพพอร์ต',
        'ผู้คุมสอบภาคปฏิบัติ',
        'หน่วยพยาบาล Recovery',
        'ฮีโร่มืออาชีพที่มาเยี่ยมชม',
        'ผู้ประกาศเสียงสนามประลอง',
        'สายลับแฝงตัวจากสมาพันธ์วิลเลิน'
      ]
    },
    {
      id: 'going-merry',
      pack: 'shonen',
      icon: '🏴‍☠️',
      nameTh: 'เรือโจรสลัดหมวกฟาง',
      nameEn: 'Going Merry / Thousand Sunny',
      anime: 'One Piece',
      undercoverId: 'marineford',
      roles: [
        'กัปตันตัวป่วน',
        'ต้นหนเรือดูแผนที่',
        'เชฟประจำเรือ',
        'นักดาบหลงทาง',
        'หมอประจำเรือสุดน่ารัก',
        'ช่างซ่อมเรือ',
        'นักดนตรีโครงกระดูก',
        'พลแม่นปืนช่างโม้'
      ]
    },
    {
      id: 'marineford',
      pack: 'shonen',
      icon: '⚓',
      nameTh: 'ศูนย์บัญชาการกองทัพเรือ',
      nameEn: 'Marineford HQ',
      anime: 'One Piece',
      undercoverId: 'going-merry',
      roles: [
        'พลเรือเอกสายชิล',
        'จอมพลเรือจอมเครียด',
        'นักโทษที่ถูกคุมตัว',
        'ช่างสื่อสารหอยทากดำ',
        'ทหารเรือชั้นผู้น้อย',
        'หน่วยแพทย์สนาม',
        'เจ็ดเทพโจรสลัดที่โดนเรียกตัว',
        'นักข่าวสายล้วงลับ'
      ]
    },
    {
      id: 'konoha-village',
      pack: 'shonen',
      icon: '🍃',
      nameTh: 'หมู่บ้านโคโนฮะงาคุเระ',
      nameEn: 'Konohagakure',
      anime: 'Naruto',
      undercoverId: 'soul-society',
      roles: [
        'โฮคาเงะผู้ดูแลเอกสารกองโต',
        'เกะนินจอมซน',
        'เจ้าของร้านราเมงอิจิราคุ',
        'อาจารย์โจนินมาสายตลอด',
        'หน่วยลับ ANBU สวมหน้ากาก',
        'ผู้คุมสอบจูนิน',
        'นินจาแพทย์โรงพยาบาลโคโนฮะ',
        'พ่อค้าอาวุธดาวกระจาย'
      ]
    },
    {
      id: 'soul-society',
      pack: 'shonen',
      icon: '⛩️',
      nameTh: 'โซลโซไซตี้ (เซย์เรย์เทย์)',
      nameEn: 'Soul Society',
      anime: 'Bleach',
      undercoverId: 'konoha-village',
      roles: [
        'หัวหน้าหน่วยพิทักษ์',
        'รองหัวหน้าหน่วยฝ่ายเอกสาร',
        'ยมทูตฝึกหัดเพิ่งได้ดาบฟันวิญญาณ',
        'หน่วยพยาบาลหน่วยที่ 4',
        'วิญญาณเร่ร่อนเมืองลูคอน',
        'ผู้คุมประตูเซย์เรย์เทย์',
        'นักวิจัยสำนักวิทยาการ',
        'แมวดำพูดได้จอมลึกลับ'
      ]
    },
    {
      id: 'hunter-exam',
      pack: 'shonen',
      icon: '🪪',
      nameTh: 'สนามสอบฮันเตอร์',
      nameEn: 'Hunter Exam Arena',
      anime: 'Hunter x Hunter',
      undercoverId: 'first-class-mage-exam',
      roles: [
        'ผู้เข้าสอบหมายเลขเด่น',
        'กรรมการคุมสอบลึกลับ',
        'รุ่นพี่สายแกล้งมือใหม่',
        'ผู้สังเกตการณ์จากสมาคมฮันเตอร์',
        'ทีมแพทย์ฉุกเฉินสนามสอบ',
        'นักมายากลสุดอันตราย',
        'นินจาผู้ใช้เน็นซุ่มเงียบ',
        'พนักงานขับเรือเหาะนำทาง'
      ]
    },
    {
      id: 'capsule-corp',
      pack: 'shonen',
      icon: '🛸',
      nameTh: 'บริษัทแคปซูลคอร์ป',
      nameEn: 'Capsule Corporation',
      anime: 'Dragon Ball',
      undercoverId: 'howls-castle',
      roles: [
        'นักวิทยาศาสตร์อัจฉริยะเจ้าของตึก',
        'ชาวไซย่าที่มาขอซ้อมในห้องแรงโน้มถ่วง',
        'ช่างประกอบยานอวกาศ',
        'แอนดรอยด์ที่มาแวะซ่อมแขน',
        'แมวจรผู้พิทักษ์สวน',
        'นักวิจัยฮอยปอยแคปซูล',
        'พนักงานฝ่ายต้อนรับ',
        'แขกจากต่างดาว'
      ]
    },
    {
      id: 'shiganshina',
      pack: 'shonen',
      icon: '🧱',
      nameTh: 'กำแพงเขตชิกันชิน่า',
      nameEn: 'Shiganshina District',
      anime: 'Attack on Titan',
      undercoverId: 'demon-slayer-hq',
      roles: [
        'ทหารหน่วยสำรวจ',
        'ทหารกองรักษาการณ์บนกำแพง',
        'ช่างซ่อมเครื่องเคลื่อนย้าย 3 มิติ',
        'สารวัตรทหารตัวท็อป',
        'หน่วยเสบียงและแก๊ส',
        'นักข่าวประจำเมืองชั้นใน',
        'ชาวบ้านเตรียมอพยพ',
        'ผู้สังเกตการณ์บนหอคอยสูง'
      ]
    },

    // ---- MODERN (8) ----
    {
      id: 'jujutsu-high',
      pack: 'modern',
      icon: '🧿',
      nameTh: 'โรงเรียนไสยเวทโตเกียว',
      nameEn: 'Tokyo Jujutsu High',
      anime: 'Jujutsu Kaisen',
      undercoverId: 'ua-high',
      roles: [
        'อาจารย์ผู้ทรงพลังที่ชอบซื้อขนมฝาก',
        'นักเรียนปีหนึ่งพลังคำสาป',
        'นักไสยเวทแพทย์ชันสูตร',
        'ผู้ช่วยขับรถคนสนิท',
        'นักเรียนปีสองสายอาวุธ',
        'อาจารย์ใหญ่ผู้สร้างตุ๊กตาต้องสาป',
        'ผู้ดูแลคลังวัตถุต้องสาป',
        'วิญญาณคำสาปแฝงตัว (ตัวเล็กๆ)'
      ]
    },
    {
      id: 'demon-slayer-hq',
      pack: 'modern',
      icon: '🦋',
      nameTh: 'คฤหาสน์ผีเสื้อ / หน่วยพิฆาตอสูร',
      nameEn: 'Butterfly Mansion & Corps HQ',
      anime: 'Demon Slayer',
      undercoverId: 'shiganshina',
      roles: [
        'เสาหลักประจำหน่วย',
        'นักดาบหน้าใหม่มารักษาแผล',
        'พยาบาลฝึกหัดคฤหาสน์ผีเสื้อ',
        'ช่างตีดาบนิจิรินขี้บ่น',
        'หน่วยคาคุชิ (คนแบกคนเจ็บ)',
        'อีกาสื่อสาร Kasugai',
        'ผู้ดูแลสวนดอกฟูจิ',
        'นักเรียนฝึกเป่าน้ำเต้า'
      ]
    },
    {
      id: 'eden-academy',
      pack: 'modern',
      icon: '🎩',
      nameTh: 'โรงเรียนเอกชนอีเดน',
      nameEn: 'Eden Academy',
      anime: 'SPY x FAMILY',
      undercoverId: 'shuchiin-academy',
      roles: [
        'นักเรียนตัวจิ๋วอ่านใจได้',
        'คุณหนูจอมหยิ่งแต่ใจอ่อน',
        'อาจารย์สุดเนี้ยบสาย "สง่างาม!"',
        'พ่อบ้านประจำหอพัก',
        'แม่บ้านที่มาดูแลความเรียบร้อย',
        'ผู้ปกครองแฝงตัวเป็นสายลับ',
        'สารวัตรนักเรียนฝ่ายมอบดาว Stella',
        'แม่ครัวห้องอาหารสุดหรู'
      ]
    },
    {
      id: 'blue-lock',
      pack: 'modern',
      icon: '⚽',
      nameTh: 'ศูนย์ฝึกฟุตบอล Blue Lock',
      nameEn: 'Blue Lock Facility',
      anime: 'Blue Lock',
      undercoverId: 'karasuno-gym',
      roles: [
        'กองหน้าอีโก้จัดอันดับท็อป',
        'ผู้กำกับโปรเจกต์พูดผ่านจอ',
        'ผู้ช่วยสาวฝ่ายประสานงาน',
        'ผู้รักษาประตูหุ่นยนต์ Blue Lock Man',
        'เชฟทำสเต๊กให้ทีมชนะ',
        'ช่างวิศวกรรมวิเคราะห์ข้อมูลสถิติ',
        'กองหน้าอันดับบ๊วยที่กำลังไต่เต้า',
        'สเกาต์จากทีมเยาวชน'
      ]
    },
    {
      id: 'strawberry-prod',
      pack: 'modern',
      icon: '🌟',
      nameTh: 'ค่ายไอดอล Strawberry Productions',
      nameEn: 'Strawberry Productions',
      anime: 'Oshi no Ko',
      undercoverId: 'starry-livehouse',
      roles: [
        'ไอดอลตัวท็อปแห่ง B-Komachi',
        'ประธานค่ายใส่แว่นกันแดด',
        'ผู้จัดการสาวคอยดูตารางงาน',
        'นักแสดงเด็กอัจฉริยะ',
        'ยูทูบเบอร์สายไลฟ์ร่วมค่าย',
        'สไตลิสต์ประจำเวที',
        'ช่างแต่งหน้าและช่างผม',
        'สต๊าฟถือแท่งไฟเชียร์หลังเวที'
      ]
    },
    {
      id: 'public-safety-devil',
      pack: 'modern',
      icon: '🪚',
      nameTh: 'หน่วยนักล่าปีศาจทางการ',
      nameEn: 'Public Safety Devil Hunters',
      anime: 'Chainsaw Man',
      undercoverId: 'nazarick',
      roles: [
        'ผู้บัญชาการสุดลึกลับ',
        'นักล่าปีศาจสายดาบสุดจริงจัง',
        'ปีศาจแฝงร่างในหน่วยพิเศษ 4',
        'นักล่ามือใหม่กินจุ',
        'หน่วยแพทย์ประเมินสัญญาปีศาจ',
        'เจ้าหน้าที่ฝ่ายเอกสารค่าเสียหาย',
        'ผู้ดูแลห้องขังปีศาจ',
        'สายสืบภาคสนาม'
      ]
    },
    {
      id: 'lycoreco-cafe',
      pack: 'modern',
      icon: '☕',
      nameTh: 'คาเฟ่ไลโคริโกะ (LycoReco)',
      nameEn: 'Cafe LycoReco',
      anime: 'Lycoris Recoil',
      undercoverId: 'anteiku-cafe',
      roles: [
        'เจ้าหน้าที่ Lycoris สายบู๊ร่าเริง',
        'คู่หู Lycoris สายเป๊ะยิงแม่น',
        'ผู้จัดการร้านอดีตสายลับ',
        'แฮกเกอร์ประจำร้านที่ซ่อนตัวในตู้',
        'ลูกค้าขาประจำมาซื้อขนมหวาน',
        'สายส่งข่าวใต้ดิน',
        'ครูฝึกยิงปืนหลังร้าน',
        'พนักงานส่งของลับ'
      ]
    },
    {
      id: 'anteiku-cafe',
      pack: 'modern',
      icon: '🎭',
      nameTh: 'ร้านกาแฟอันเทย์คุ (Anteiku)',
      nameEn: 'Anteiku Cafe',
      anime: 'Tokyo Ghoul',
      undercoverId: 'lycoreco-cafe',
      roles: [
        'พนักงานพาร์ตไทม์เพิ่งหัดชงกาแฟ',
        'เจ้าของร้านใจดีผู้รอบรู้',
        'บาริสต้าสายโหดประจำเคาน์เตอร์',
        'ลูกค้าที่แอบมาขอกาแฟพิเศษ',
        'นักชิมสุดเพี้ยน',
        'เจ้าหน้าที่ CCG ปลอมตัวมาสังเกตการณ์',
        'นักข่าวที่แอบถ่ายรูป',
        'คนส่งเมล็ดกาแฟลึกลับ'
      ]
    },

    // ---- FANTASY / ISEKAI (8) ----
    {
      id: 'first-class-mage-exam',
      pack: 'fantasy',
      icon: '🪄',
      nameTh: 'สนามสอบจอมเวทชั้นหนึ่ง',
      nameEn: 'First-Class Mage Exam',
      anime: 'Frieren',
      undercoverId: 'hunter-exam',
      roles: [
        'เอลฟ์จอมเวทอยู่มานับพันปี',
        'ศิษย์จอมเวทสายยิงโซลทรัค',
        'กรรมการคุมสอบระดับตำนาน',
        'จอมเวทสายวอเตอร์/น้ำแข็ง',
        'นักพรตประจำปาร์ตี้',
        'ผู้สังเกตการณ์สมาคมเวทมนตร์',
        'คนซ่อมโกเลมช่วยชีวิต',
        'ผู้เข้าสอบที่แอบซ่อนพลังจริง'
      ]
    },
    {
      id: 'aincrad',
      pack: 'fantasy',
      icon: '⚔️',
      nameTh: 'ปราสาทลอยฟ้าไอน์แครด',
      nameEn: 'Aincrad Floating Castle',
      anime: 'Sword Art Online',
      undercoverId: 'guild-hall-isekai',
      roles: [
        'นักดาบชุดดำสายโซโล่ (Beater)',
        'รองหัวหน้ากิลด์ Knights of the Blood',
        'ช่างตีดาบประจำเมืองชั้นล่าง',
        'พ่อค้าข่าวกรองสายหนู',
        'หัวหน้าปาร์ตี้บุกบอสชั้นบน',
        'AI น้อยนำทางผู้เล่น',
        'ผู้เล่นสายตกปลาและทำอาหาร',
        'กิลด์สีแดงที่ซุ่มดูอยู่'
      ]
    },
    {
      id: 'guild-hall-isekai',
      pack: 'fantasy',
      icon: '🍺',
      nameTh: 'กิลด์นักผจญภัยต่างโลก',
      nameEn: 'Isekai Adventurer Guild',
      anime: 'KonoSuba / Mushoku Tensei',
      undercoverId: 'aincrad',
      roles: [
        'พนักงานต้อนรับหน้าเคาน์เตอร์กิลด์',
        'นักผจญภัยเพิ่งถูกส่งมาต่างโลก',
        'จอมเวทระเบิดวันละนัดเดียว',
        'ครูเซเดอร์สายรับดาเมจ',
        'นักบวชสุดป่วนประจำบอร์ดเควสต์',
        'หัวหน้ากิลด์ตรวจระดับแรงก์',
        'พ่อค้ารับซื้อชิ้นส่วนมอนสเตอร์',
        'คนเมาเล่าตำนานในโรงเตี๊ยม'
      ]
    },
    {
      id: 'nazarick',
      pack: 'fantasy',
      icon: '💀',
      nameTh: 'มหาสุสานแห่งนาซาริค',
      nameEn: 'Great Tomb of Nazarick',
      anime: 'Overlord',
      undercoverId: 'public-safety-devil',
      roles: [
        'ผู้พิทักษ์ชั้นผู้จงรักภักดี',
        'หัวหน้าเมดกลุ่ม Pleiades',
        'ผู้ดูแลคลังสมบัติจอมดราม่า',
        'นักกลยุทธ์ร่างครึ่งอสูร',
        'อัศวินแห่งความตายเฝ้าประตู',
        'จอมเวทโครงกระดูกผู้ยิ่งใหญ่',
        'ผู้สร้างไอเทมและสโครลเวท',
        'สายลับจากอาณาจักรข้างเคียงที่หลงเข้ามา'
      ]
    },
    {
      id: 'bathhouse-spirited',
      pack: 'fantasy',
      icon: '🏮',
      nameTh: 'โรงอาบน้ำเทพเจ้า Aburaya',
      nameEn: 'Spirited Away Bathhouse',
      anime: 'Spirited Away',
      undercoverId: 'summer-festival',
      roles: [
        'แม่มดเจ้าของโรงอาบน้ำจอมเฮี้ยบ',
        'พนักงานใหม่เพิ่งโดนเปลี่ยนชื่อ',
        'หนุ่มปริศนาผู้ช่วยถือบัตร',
        'คุณลุงหกแขนห้องต้มน้ำ',
        'กบพนักงานรับแขกหน้าฟรอนต์',
        'เทพเจ้าแม่น้ำที่มาแช่น้ำพุ',
        'ภูตไร้หน้าผู้แจกทอง',
        'หนูอ้วนที่แอบตามมาเที่ยว'
      ]
    },
    {
      id: 'howls-castle',
      pack: 'fantasy',
      icon: '⚙️',
      nameTh: 'ปราสาทเวทมนตร์เดินได้ของฮาวล์',
      nameEn: "Howl's Moving Castle",
      anime: "Howl's Moving Castle",
      undercoverId: 'capsule-corp',
      roles: [
        'พ่อมดจอมเจ้าชู้แต่ใจดี',
        'คุณยาย/สาวน้อยฝ่ายทำความสะอาด',
        'ปีศาจไฟในเตาผิงจอมบ่น',
        'เด็กฝึกงานปลอมตัวเป็นคนแก่เวลาเปิดประตู',
        'หุ่นไล่กาหัวผักกาดจอมสุภาพ',
        'สุนัขสายลับจากวังหลวง',
        'ลูกค้ามาซื้อเครื่องราง',
        'คนที่หมุนวงล้อประตูเปลี่ยนเมือง'
      ]
    },
    {
      id: 'fairy-tail-guild',
      pack: 'fantasy',
      icon: '🔥',
      nameTh: 'กิลด์แฟรี่เทล (Fairy Tail)',
      nameEn: 'Fairy Tail Guild Hall',
      anime: 'Fairy Tail',
      undercoverId: 'dungeon-meshi',
      roles: [
        'ดราก้อนสเลเยอร์ไฟชอบพังโต๊ะ',
        'จอมเวทอัญเชิญเทพแห่งดวงดาว',
        'จอมเวทน้ำแข็งชอบถอดเสื้อไม่รู้ตัว',
        'สาวเกราะศาสตราสุดเข้มงวด',
        'บาร์เทนเดอร์สาวผู้ใจดี (แต่โหด)',
        'มาสเตอร์ร่างจิ๋วผู้คุมงบซ่อมเมือง',
        'แมวสีฟ้ามีปีก',
        'นักข่าวหนังสือพิมพ์เวทมนตร์'
      ]
    },
    {
      id: 'dungeon-meshi',
      pack: 'fantasy',
      icon: '🍲',
      nameTh: 'ดันเจี้ยนทำอาหารมอนสเตอร์',
      nameEn: 'Delicious in Dungeon',
      anime: 'Delicious in Dungeon',
      undercoverId: 'fairy-tail-guild',
      roles: [
        'อัศวินหัวหน้าปาร์ตี้คลั่งมอนสเตอร์',
        'คนแคระเชฟกูรูปรุงอาหารดันเจี้ยน',
        'เอลฟ์จอมเวทที่ไม่อยากกินแมลง',
        'ฮาล์ฟฟุทสายถอดกับดักและล้วงกระเป๋า',
        'นินจาสาวครึ่งอสูร',
        'ช่างซ่อมดาบและหม้อต้ม',
        'ภูตพรายเฝ้าชั้นลึก',
        'นักผจญภัยอีกทีมที่ตามกลิ่นอาหารมา'
      ]
    },

    // ---- SLICE OF LIFE / SPORTS / MUSIC (8) ----
    {
      id: 'karasuno-gym',
      pack: 'slice',
      icon: '🏐',
      nameTh: 'โรงยิมชมรมวอลเลย์บอลคาราสึโนะ',
      nameEn: 'Karasuno Volleyball Gym',
      anime: 'Haikyuu!!',
      undercoverId: 'blue-lock',
      roles: [
        'มือตบตัวเล็กแต่กระโดดสูงลิบ',
        'เซตเตอร์อัจฉริยะราชาแห่งสนาม',
        'ลิเบอโร่ผู้คุ้มกันพื้นสนาม',
        'ผู้จัดการชมรมคนสวย',
        'โค้ชจากร้านขายของชำซากาโนะชิตะ',
        'กัปตันทีมผู้คอยห้ามทัพ',
        'รุ่นน้องฝึกเก็บลูก',
        'แมวมองจากโรงเรียนคู่แข่ง'
      ]
    },
    {
      id: 'shuchiin-academy',
      pack: 'slice',
      icon: '💌',
      nameTh: 'ห้องสภานักเรียนโรงเรียนชูจิอิน',
      nameEn: 'Shuchiin Student Council Room',
      anime: 'Kaguya-sama: Love Is War',
      undercoverId: 'eden-academy',
      roles: [
        'ประธานนักเรียนสายอดหลับอดนอน',
        'รองประธานสาวตระกูลใหญ่จอมซึน',
        'เลขาธิการสายป่วนไม่รู้อีโหน่อีเหน่',
        'เหรัญญิกจอมกังวล',
        'สาวใช้คนสนิทประจำตระกูล',
        'นักเรียนที่มาปรึกษาความรัก',
        'อาจารย์ที่ปรึกษาสภา',
        'สมาชิกชมรมหนังสือพิมพ์'
      ]
    },
    {
      id: 'starry-livehouse',
      pack: 'slice',
      icon: '🎸',
      nameTh: 'ไลฟ์เฮาส์ STARRY ชิโมคิตาซาวะ',
      nameEn: 'Livehouse STARRY',
      anime: 'Bocchi the Rock!',
      undercoverId: 'strawberry-prod',
      roles: [
        'มือกีตาร์ขี้อายที่อยู่ในกล่องมะม่วง',
        'มือกลองสุดร่าเริง (Kessoku Band)',
        'มือเบสสายกินหญ้าจอมเท่',
        'นักร้องนำสายสดใสโซเชียล',
        'ผู้จัดการร้านสุดซึนพี่สาวมือกลอง',
        'ซาวด์เอ็นจิเนียร์หน้าบอร์ดมิกซ์',
        'มือเบสขาเมายอมเฝ้าบาร์',
        'แฟนคลับตัวยงหน้าเวที'
      ]
    },
    {
      id: 'kon-clubroom',
      pack: 'slice',
      icon: '🍰',
      nameTh: 'ห้องชมรมดนตรี K-ON! (จิบชาหลังเลิกเรียน)',
      nameEn: 'Light Music Clubroom',
      anime: 'K-ON!',
      undercoverId: 'motoshu-campsite',
      roles: [
        'มือกีตาร์กินเค้กมากกว่าซ้อม',
        'มือเบสขี้กลัวเรื่องผี',
        'มือกลองประธานชมรมจอมป่วน',
        'มือคีย์บอร์ดคุณหนูผู้เอาเค้กมาทุกวัน',
        'รุ่นน้องมือกีตาร์ทาสแมว',
        'อาจารย์ที่ปรึกษาสายเมทัล',
        'เพื่อนสนิทจากห้องข้างๆ',
        'ประธานนักเรียนที่มาตรวจงบชมรม'
      ]
    },
    {
      id: 'motoshu-campsite',
      pack: 'slice',
      icon: '⛺',
      nameTh: 'ลานกางเต็นท์วิวภูเขาไฟฟูจิ',
      nameEn: 'Motosu Lake Campsite',
      anime: 'Yuru Camp (Laid-Back Camp)',
      undercoverId: 'kon-clubroom',
      roles: [
        'สายโซโล่แคมป์ขี่สกู๊ตเตอร์',
        'สมาชิกชมรมกลางแจ้งจอมกินเก่ง',
        'ประธานชมรมสุดคึกวางแผนทริป',
        'คนชอบซื้ออุปกรณ์แคมป์ปิ้งลดราคา',
        'คนจุดเตาถ่านย่างเนื้อ/ต้มชาบู',
        'คนดูแลลานกางเต็นท์',
        'น้องหมาประจำบ้าน Chikuwa',
        'นักท่องเที่ยวมาถ่ายรูปฟูจิยามเช้า'
      ]
    },
    {
      id: 'mori-detective',
      pack: 'slice',
      icon: '🔍',
      nameTh: 'สำนักงานนักสืบโมริ',
      nameEn: 'Mouri Detective Agency',
      anime: 'Detective Conan',
      undercoverId: 'tracen-academy',
      roles: [
        'นักสืบนิทราผู้ยิ่งใหญ่',
        'เด็กแว่นอัจฉริยะตัวจริง',
        'ลูกสาวนักคาราเต้สายดำ',
        'ศาสตราจารย์จอมประดิษฐ์จากข้างบ้าน',
        'สายสืบหนุ่มพนักงานร้านปัวโรต์ชั้นล่าง',
        'ผู้หมวดตำรวจนครบาล',
        'ผู้จ้างวานให้ตามหาคนหาย',
        'จอมโจรคิดแฝงตัวมา'
      ]
    },
    {
      id: 'tracen-academy',
      pack: 'slice',
      icon: '🏇',
      nameTh: 'สถาบันเทรเซ็น & สนามแข่งม้าสาว',
      nameEn: 'Tracen Academy',
      anime: 'Uma Musume',
      undercoverId: 'mori-detective',
      roles: [
        'สาวม้าจอมกินจุเจ้าของฉายาอสูรสีเทา',
        'สาวม้าตัวแสบชอบใส่หมวกแปลกๆ',
        'เทรนเนอร์ประจำทีม',
        'ผู้อำนวยการโรงเรียนใส่แว่นกันแดด',
        'สาวม้าสายซ้อมวิ่งบนลู่',
        'ผู้บรรยายเสียงข้างสนามแข่ง',
        'คนทำแครอทแฮมเบิร์กในโรงอาหาร',
        'ช่างภาพกีฬาข้างสนาม'
      ]
    },
    {
      id: 'summer-festival',
      pack: 'slice',
      icon: '🎆',
      nameTh: 'งานเทศกาลฤดูร้อน & ดอกไม้ไฟอนิเมะ',
      nameEn: 'Anime Summer Festival',
      anime: 'General Slice of Life',
      undercoverId: 'bathhouse-spirited',
      roles: [
        'คนขายทาโกะยากิใส่ชุดยูกาตะ',
        'เจ้าของซุ้มตักปลาทอง',
        'คู่พระนางมาเดินดูพลุ',
        'เพื่อนที่กำลังหลงทางหาแก๊ง',
        'คนขายหน้ากากจิ้งจอก',
        'คนถ่ายรูปบนสะพานวัด',
        'คนขายน้ำแข็งไสสีรุ้ง',
        'เจ้าหน้าที่ดูแลความปลอดภัยงานวัด'
      ]
    }
  ];

  // 36 Iconic Anime Characters (9 per pack), paired via undercoverId
  const CHARACTERS = [
    // ---- SHONEN (9) ----
    {
      id: 'luffy',
      pack: 'shonen',
      icon: '👒',
      nameTh: 'มังกี้ ดี. ลูฟี่',
      nameEn: 'Monkey D. Luffy',
      anime: 'One Piece',
      vibe: 'รักเนื้อ หมวกฟาง ร่างยาง เกียร์ 5 อยากเป็นราชาโจรสลัด',
      undercoverId: 'naruto'
    },
    {
      id: 'naruto',
      pack: 'shonen',
      icon: '🍥',
      nameTh: 'อุซึมากิ นารูโตะ',
      nameEn: 'Naruto Uzumaki',
      anime: 'Naruto',
      vibe: 'ชุดส้ม ราเมง กระสุนวงจักร แยกเงาพันร่าง อยากเป็นโฮคาเงะ',
      undercoverId: 'luffy'
    },
    {
      id: 'goku',
      pack: 'shonen',
      icon: '🟠',
      nameTh: 'ซุน โกคู',
      nameEn: 'Son Goku',
      anime: 'Dragon Ball',
      vibe: 'พลังคลื่นเต่า ซูเปอร์ไซย่า กินจุ ชอบท้าสู้คนเก่งๆ',
      undercoverId: 'saitama'
    },
    {
      id: 'saitama',
      pack: 'shonen',
      icon: '🥊',
      nameTh: 'ไซตามะ',
      nameEn: 'Saitama',
      anime: 'One Punch Man',
      vibe: 'หัวโล้น ผ้าคลุมขาว ต่อยทีเดียวจอด กลัวพลาดโปรลดราคาซูเปอร์ฯ',
      undercoverId: 'goku'
    },
    {
      id: 'zoro',
      pack: 'shonen',
      icon: '⚔️',
      nameTh: 'โรโรโนอา โซโล',
      nameEn: 'Roronoa Zoro',
      anime: 'One Piece',
      vibe: 'ผมเขียว วิชาสามดาบ ชอบหลับ ชอบดื่ม และหลงทางเก่งระดับตำนาน',
      undercoverId: 'levi'
    },
    {
      id: 'levi',
      pack: 'shonen',
      icon: '🧹',
      nameTh: 'รีไวล์ แอคเคอร์แมน',
      nameEn: 'Levi Ackerman',
      anime: 'Attack on Titan',
      vibe: 'หัวหน้าหน่วยสำรวจ รักความสะอาด ดื่มชาดำ เก่งที่สุดในมนุษยชาติ',
      undercoverId: 'zoro'
    },
    {
      id: 'deku',
      pack: 'shonen',
      icon: '💚',
      nameTh: 'มิโดริยะ อิซึคุ (เดกุ)',
      nameEn: 'Izuku Midoriya (Deku)',
      anime: 'My Hero Academia',
      vibe: 'อัตลักษณ์ One For All จดสมุดวิเคราะห์ฮีโร่ ร้องไห้บ่อยแต่ใจสู้',
      undercoverId: 'asta'
    },
    {
      id: 'asta',
      pack: 'shonen',
      icon: '🗡️',
      nameTh: 'อัสตา',
      nameEn: 'Asta',
      anime: 'Black Clover',
      vibe: 'ไม่มีเวทมนตร์เลย เสียงดังมาก ถือดาบลบล้างเวท กล้ามแน่น อยากเป็นจักรพรรดิเวทมนตร์',
      undercoverId: 'deku'
    },
    {
      id: 'ichigo',
      pack: 'shonen',
      icon: '🧡',
      nameTh: 'คุโรซากิ อิจิโกะ',
      nameEn: 'Ichigo Kurosaki',
      anime: 'Bleach',
      vibe: 'ผมส้ม ดาบฟันวิญญาณอันเบ้อเริ่ม ตะโกนบังไค มีสายเลือดผสมทุกเผ่า',
      undercoverId: 'denji'
    },

    // ---- MODERN (9) ----
    {
      id: 'gojo',
      pack: 'modern',
      icon: '😎',
      nameTh: 'โกโจ ซาโตรุ',
      nameEn: 'Satoru Gojo',
      anime: 'Jujutsu Kaisen',
      vibe: 'ผ้าปิดตาสีดำ ดวงตาริคุกัน กางอาณาเขตไร้ขอบเขต ชอบของหวาน',
      undercoverId: 'kakashi'
    },
    {
      id: 'kakashi',
      pack: 'shonen',
      icon: '📘',
      nameTh: 'ฮาตาเกะ คาคาชิ',
      nameEn: 'Kakashi Hatake',
      anime: 'Naruto',
      vibe: 'ปิดหน้าตลอดเวลา เนตรวงแหวน 1 ข้าง นัดลูกศิษย์ทีไรมาสายเสมอ อ่านหนังสือแนวรักๆ',
      undercoverId: 'gojo'
    },
    {
      id: 'tanjiro',
      pack: 'modern',
      icon: '🌊',
      nameTh: 'คามาโดะ ทันจิโร่',
      nameEn: 'Tanjiro Kamado',
      anime: 'Demon Slayer',
      vibe: 'ต่างหูไพ่ ลายเสื้อตารางเขียวดำ จมูกดีเกินมนุษย์ พาน้องสาวอยู่ในกล่องไม้',
      undercoverId: 'itadori'
    },
    {
      id: 'itadori',
      pack: 'modern',
      icon: '👊',
      nameTh: 'อิตาโดริ ยูจิ',
      nameEn: 'Yuji Itadori',
      anime: 'Jujutsu Kaisen',
      vibe: 'กลืนนิ้วต้องสาป พละกำลังมหาศาล ประกายทมิฬ ชอบผู้หญิงตัวสูงก้นสวย',
      undercoverId: 'tanjiro'
    },
    {
      id: 'anya',
      pack: 'modern',
      icon: '🥜',
      nameTh: 'อาเนีย ฟอร์เจอร์',
      nameEn: 'Anya Forger',
      anime: 'SPY x FAMILY',
      vibe: 'อ่านใจคนได้ ชอบถั่วลิสง หน้ายิ้มกวนๆ (Heh) อยากช่วยภารกิจลับของพ่อ',
      undercoverId: 'conan'
    },
    {
      id: 'conan',
      pack: 'slice',
      icon: '🎀',
      nameTh: 'เอโดงาวะ โคนัน',
      nameEn: 'Conan Edogawa',
      anime: 'Detective Conan',
      vibe: 'ตัวจริงเป็นม.ปลายโดนย่อตัว ติดโบว์เปลี่ยนเสียง เตะบอลแรงมาก ที่ไหนมีโคนันที่นั่นมีคดี',
      undercoverId: 'anya'
    },
    {
      id: 'denji',
      pack: 'modern',
      icon: '⛓️',
      nameTh: 'เด็นจิ (Chainsaw Man)',
      nameEn: 'Denji',
      anime: 'Chainsaw Man',
      vibe: 'ดึงสายกลางอกแล้วงอกเลื่อยยนต์ คู่หูชื่อโปจิตะ ความฝันเรียบง่ายแค่ทาแยมบนขนมปัง',
      undercoverId: 'ichigo'
    },
    {
      id: 'ai-hoshino',
      pack: 'modern',
      icon: '⭐',
      nameTh: 'โฮชิโนะ ไอ',
      nameEn: 'Ai Hoshino',
      anime: 'Oshi no Ko',
      vibe: 'ประกายดาวคู่ในดวงตา ไอดอลในตำนานของ B-Komachi กับคำโกหกที่เป็นความรัก',
      undercoverId: 'marin'
    },
    {
      id: 'yor',
      pack: 'modern',
      icon: '🌹',
      nameTh: 'ยอร์ ฟอร์เจอร์',
      nameEn: 'Yor Forger',
      anime: 'SPY x FAMILY',
      vibe: 'แม่บ้านผู้เรียบร้อยที่จริงๆ คือนักฆ่า Thorn Princess ทำอาหารอันตรายมาก',
      undercoverId: 'kaguya'
    },

    // ---- FANTASY / STRATEGY (9) ----
    {
      id: 'frieren',
      pack: 'fantasy',
      icon: '🪄',
      nameTh: 'ฟรีเรน',
      nameEn: 'Frieren',
      anime: 'Frieren: Beyond Journey’s End',
      vibe: 'เอลฟ์จอมเวทอายุพันปี ตื่นสาย สะสมเวทแปลกๆ และโดนกล่องหีบสมบัติมิมิคกินประจำ',
      undercoverId: 'violet'
    },
    {
      id: 'violet',
      pack: 'fantasy',
      icon: '✉️',
      nameTh: 'ไวโอเล็ต เอเวอร์การ์เดน',
      nameEn: 'Violet Evergarden',
      anime: 'Violet Evergarden',
      vibe: 'อดีตทหารหญิงแขนกล มาเป็นนักเขียนจดหมายเพื่อตามหาความหมายของคำว่ารัก',
      undercoverId: 'frieren'
    },
    {
      id: 'kirito',
      pack: 'fantasy',
      icon: '🗡️',
      nameTh: 'คิริโตะ (คิริกายะ คาซึโตะ)',
      nameEn: 'Kirito',
      anime: 'Sword Art Online',
      vibe: 'ชุดดำ ถือดาบคู่ นักดาบโซโล่ Starburst Stream เล่นเกมไหนก็เก่งสุดในเซิร์ฟ',
      undercoverId: 'jinwoo'
    },
    {
      id: 'jinwoo',
      pack: 'fantasy',
      icon: '🕶️',
      nameTh: 'ซอง จินอู',
      nameEn: 'Sung Jinwoo',
      anime: 'Solo Leveling',
      vibe: 'จากฮันเตอร์แรงก์ E กากสุด สู่จักรพรรดิเงาผู้เรียกทัพเงาด้วยคำว่า ARISE',
      undercoverId: 'kirito'
    },
    {
      id: 'eren',
      pack: 'fantasy',
      icon: '🕊️',
      nameTh: 'เอเรน เยเกอร์',
      nameEn: 'Eren Yeager',
      anime: 'Attack on Titan',
      vibe: 'Tatakae! แปลงเป็นไททันจู่โจม ยอมทำทุกอย่างเพื่ออิสรภาพที่แท้จริง',
      undercoverId: 'lelouch'
    },
    {
      id: 'lelouch',
      pack: 'fantasy',
      icon: '♟️',
      nameTh: 'ลูลูช ลัมเพอร์รูจ (Zero)',
      nameEn: 'Lelouch vi Britannia',
      anime: 'Code Geass',
      vibe: 'พลังกีอัสสั่งการสมบูรณ์ด้วยการสบตา หน้ากากซีโร่ เล่นหมากรุกคุมเกมปฏิวัติโลก',
      undercoverId: 'eren'
    },
    {
      id: 'light',
      pack: 'fantasy',
      icon: '📓',
      nameTh: 'ยางามิ ไลท์ (คิระ)',
      nameEn: 'Light Yagami',
      anime: 'Death Note',
      vibe: 'สมุดบันทึกมรณะ นักเรียนดีเด่น กินมันฝรั่งทอดอย่างดุเดือด อยากเป็นพระเจ้าแห่งโลกใหม่',
      undercoverId: 'l-lawliet'
    },
    {
      id: 'l-lawliet',
      pack: 'fantasy',
      icon: '🍰',
      nameTh: 'แอล (L)',
      nameEn: 'L Lawliet',
      anime: 'Death Note',
      vibe: 'นั่งยองๆ บนเก้าอี้ ขอบตาดำ จับแก้ว/กระดาษด้วยปลายนิ้ว ชอบกินเค้กและของหวานตลอดเวลา',
      undercoverId: 'light'
    },
    {
      id: 'maomao',
      pack: 'fantasy',
      icon: '🧪',
      nameTh: 'เหมาเหมา',
      nameEn: 'Maomao',
      anime: 'The Apothecary Diaries',
      vibe: 'หมอยาในวังหลัง ตาเป็นประกายทุกครั้งที่ได้ชิมพิษ ฉลาดไขปริศนาได้ทุกเรื่อง',
      undercoverId: 'rin-shima'
    },

    // ---- SLICE OF LIFE / SPORTS / MUSIC (9) ----
    {
      id: 'bocchi',
      pack: 'slice',
      icon: '🎸',
      nameTh: 'โกโต้ ฮิโตริ (บจจิ)',
      nameEn: 'Hitori Gotoh (Bocchi)',
      anime: 'Bocchi the Rock!',
      vibe: 'ชุดวอร์มชมพู กลัวการเข้าสังคมขั้นสุด หลุดเฟรมเป็นพิกเซล แต่ดีดกีตาร์เทพมาก',
      undercoverId: 'yui-hirasawa'
    },
    {
      id: 'yui-hirasawa',
      pack: 'slice',
      icon: '🍓',
      nameTh: 'ฮิราซาว่า ยุย',
      nameEn: 'Yui Hirasawa',
      anime: 'K-ON!',
      vibe: 'ตั้งชื่อกีตาร์ว่ากีตะ ความจำสั้นเรื่องทฤษฎีดนตรี แต่มือแม่นและรักเค้กหลังเลิกเรียน',
      undercoverId: 'bocchi'
    },
    {
      id: 'hinata-shoyo',
      pack: 'slice',
      icon: '🏐',
      nameTh: 'ฮินาตะ โชโย',
      nameEn: 'Shoyo Hinata',
      anime: 'Haikyuu!!',
      vibe: 'ผมส้มตัวเล็ก แต่กระโดดสูงเหมือนยักษ์ตัวเล็ก ตบบอลเร็วคู่กับคาเงยามะ',
      undercoverId: 'isagi'
    },
    {
      id: 'isagi',
      pack: 'slice',
      icon: '🧩',
      nameTh: 'อิซางิ โยอิจิ',
      nameEn: 'Yoichi Isagi',
      anime: 'Blue Lock',
      vibe: 'เห็นสนามเหมือนชิ้นส่วนจิ๊กซอว์ (Metavision) ยิงตรง Direct Shot และปากร้ายขึ้นทุกแมตช์',
      undercoverId: 'hinata-shoyo'
    },
    {
      id: 'kaguya',
      pack: 'slice',
      icon: '🎀',
      nameTh: 'ชิโนมิยะ คางุยะ',
      nameEn: 'Kaguya Shinomiya',
      anime: 'Kaguya-sama: Love Is War',
      vibe: 'O kawaii koto... คุณหนูรองประธานสภา วางแผนซับซ้อน 100 ชั้นเพื่อให้เขาสารภาพรักก่อน',
      undercoverId: 'yor'
    },
    {
      id: 'marin',
      pack: 'slice',
      icon: '📸',
      nameTh: 'คิตากาว่า มาริน',
      nameEn: 'Marin Kitagawa',
      anime: 'My Dress-Up Darling',
      vibe: 'สาวแกลอารมณ์ดี รักอนิเมะและคอสเพลย์สุดใจ จ้างเพื่อนตัดชุดให้ตลอด',
      undercoverId: 'ai-hoshino'
    },
    {
      id: 'rin-shima',
      pack: 'slice',
      icon: '🛵',
      nameTh: 'ชิมะ ริน',
      nameEn: 'Rin Shima',
      anime: 'Yuru Camp',
      vibe: 'มวยผมกลม ขี่สกู๊ตเตอร์ออกไปกางเต็นท์คนเดียวเงียบๆ ชอบทำอาหารหน้าหนาว',
      undercoverId: 'maomao'
    },
    {
      id: 'oguri-cap',
      pack: 'slice',
      icon: '🍚',
      nameTh: 'โอกุริ แคป',
      nameEn: 'Oguri Cap',
      anime: 'Uma Musume: Cinderella Gray',
      vibe: 'อสูรสีเทาแห่งคาซามัตสึ หน้านิ่งพูดน้อย แต่วิ่งแซงทางตรงสุดโหด และกินข้าวทีละ 10 ถ้วย',
      undercoverId: 'gold-ship'
    },
    {
      id: 'gold-ship',
      pack: 'slice',
      icon: '🤪',
      nameTh: 'โกลด์ ชิป',
      nameEn: 'Gold Ship',
      anime: 'Uma Musume',
      vibe: 'ตัวป่วนระดับจักรวาล วิ่งไม่เคยปกติ ชอบกระโดดถีบเทรนเนอร์ตอนชนะทุกที',
      undercoverId: 'oguri-cap'
    }
  ];

  // 40 Fun Prompt Cards to keep conversation lively
  const PROMPT_CARDS = [
    // Locations (12)
    { id: 'loc-1', mode: 'locations', text: 'ถ้าเกิดไฟดับหรือมีเหตุฉุกเฉินที่นี่ คุณจะวิ่งไปหลบตรงไหนเป็นอันดับแรก?' },
    { id: 'loc-2', mode: 'locations', text: 'ที่นี่เปิดเพลงคลอแนวไหน หรือปกติได้ยินเสียงอะไรดังที่สุด?' },
    { id: 'loc-3', mode: 'locations', text: 'ค่าเข้าหรือค่าใช้จ่ายในการมาที่นี่ประมาณเท่าไหร่? ต้องมีคุณสมบัติพิเศษไหม?' },
    { id: 'loc-4', mode: 'locations', text: 'คนที่นี่แต่งตัวกันแบบไหน? มีเครื่องแบบบังคับหรือเปล่า?' },
    { id: 'loc-5', mode: 'locations', text: 'กลิ่นประจำตัวของที่นี่น่าจะเป็นกลิ่นอะไร?' },
    { id: 'loc-6', mode: 'locations', text: 'ถ้าต้องมาทำงานพาร์ตไทม์ที่นี่ 1 เดือน คุณคิดว่าตัวเองจะรอดไหม เพราะอะไร?' },
    { id: 'loc-7', mode: 'locations', text: 'ของอันตรายหรือสิ่งต้องห้ามที่สุดในสถานที่นี้คืออะไร?' },
    { id: 'loc-8', mode: 'locations', text: 'ถ้าชวนเพื่อนที่ไม่เคยดูอนิเมะมาที่นี่ เขาจะตกใจอะไรเป็นอย่างแรก?' },
    { id: 'loc-9', mode: 'locations', text: 'ช่วงเวลาที่ที่นี่คึกคักที่สุดคือตอนไหน?' },
    { id: 'loc-10', mode: 'locations', text: 'ถ้าหิวข้าวตอนอยู่ที่นี่ จะหาอะไรกินใกล้ที่สุด?' },
    { id: 'loc-11', mode: 'locations', text: 'ในสถานที่นี้มีโอกาสพังยับเยินเพราะการต่อสู้บ่อยแค่ไหน?' },
    { id: 'loc-12', mode: 'locations', text: 'ให้เปรียบเทียบที่นี่เป็นคำ 1 คำ คุณจะใช้คำว่าอะไร?' },

    // Character (12)
    { id: 'chr-1', mode: 'character', text: 'ถ้าคนนี้ต้องไปเดินซูเปอร์มาร์เก็ตกับคุณ คิดว่าเขาจะหยิบอะไรใส่ตะกร้าเป็นอย่างแรก?' },
    { id: 'chr-2', mode: 'character', text: 'สีประจำตัวหรือสีผม/สีชุดที่นึกถึงคนนี้ทันทีคือสีอะไร?' },
    { id: 'chr-3', mode: 'character', text: 'ถ้าคนนี้หลงมาอยู่ในโลกความจริง เขาจะโดนตำรวจจับเรื่องอะไรก่อน?' },
    { id: 'chr-4', mode: 'character', text: 'จุดอ่อนหรือเรื่องเปิ่นๆ ของคนนี้ที่คุณนึกออกคืออะไร?' },
    { id: 'chr-5', mode: 'character', text: 'คนนี้ถนัดการต่อสู้ระยะประชิด ระยะไกล หรือใช้สมองมากกว่ากัน?' },
    { id: 'chr-6', mode: 'character', text: 'ถ้าให้คนนี้มานั่งเล่น Spyfall ด้วย เขาจะเนียนหรือโดนจับได้ตั้งแต่วินาทีแรก?' },
    { id: 'chr-7', mode: 'character', text: 'เอกลักษณ์ที่มองไกลๆ 100 เมตรก็จำได้ของคนนี้คืออะไร?' },
    { id: 'chr-8', mode: 'character', text: 'ถ้าคนนี้มีช่อง YouTube ของตัวเอง น่าจะทำคอนเทนต์แนวไหน?' },
    { id: 'chr-9', mode: 'character', text: 'ท่าทางหรือประโยคติดปากที่นึกถึงเวลาเห็นหน้าคนนี้คือแบบไหน?' },
    { id: 'chr-10', mode: 'character', text: 'คนนี้มีเพื่อนสนิทหรือคู่หูที่ตัวติดกันเป็นพิเศษไหม?' },
    { id: 'chr-11', mode: 'character', text: 'ระดับความกวน vs ความจริงจังของคนนี้ เต็ม 10 ให้เท่าไหร่?' },
    { id: 'chr-12', mode: 'character', text: 'ของกินที่เข้ากับคนนี้สุดๆ หรือเขาชอบกินเป็นพิเศษคืออะไร?' },

    // Sound Spyfall (10)
    { id: 'snd-1', mode: 'sound', text: 'จังหวะเพลงที่ได้ยิน: ช้า ซึ้ง กลางๆ หรือมันส์แบบอยากวิ่ง?' },
    { id: 'snd-2', mode: 'sound', text: 'เสียงร้องเป็นนักร้องชาย นักร้องหญิง หรือร้องหลายคน/วง?' },
    { id: 'snd-3', mode: 'sound', text: 'เครื่องดนตรีที่เด่นสุดในพรีวิวที่ได้ยินคืออะไร (กีตาร์ร็อก / เปียโน / อิเล็กทรอนิกส์ / เครื่องเป่า)?' },
    { id: 'snd-4', mode: 'sound', text: 'ฟีลของเพลงนี้เข้ากับฉากแบบไหน — ฉากสู้บอส, ฉากไปโรงเรียน หรือฉากดราม่า?' },
    { id: 'snd-5', mode: 'sound', text: 'ถ้าเปิดเพลงนี้ตอนกลางคืนคนเดียว จะรู้สึกฮึกเหิม อบอุ่น หรือเศร้า?' },
    { id: 'snd-6', mode: 'sound', text: 'อนิเมะของเพลงนี้เป็นแนวแอ็กชัน, คอมเมดี้, โรแมนติก, แฟนตาซี หรือกีฬา?' },
    { id: 'snd-7', mode: 'sound', text: 'คิดว่าอนิเมะเรื่องนี้อยู่ยุคเก่า (ก่อน 2015) หรือยุคใหม่ (2019+)?' },
    { id: 'snd-8', mode: 'sound', text: 'ท่อนที่ได้ยินมีภาษาอังกฤษปนเยอะไหม หรือร้องญี่ปุ่นล้วน?' },
    { id: 'snd-9', mode: 'sound', text: 'เสียงเพลงนี้ฟังแล้วเหมือนเพลงเปิด (OP) สุดปัง หรือเพลงจบ (ED) ชิลๆ?' },
    { id: 'snd-10', mode: 'sound', text: 'ถ้าต้องอธิบายมู้ดของเพลงนี้ด้วยอีโมจิในหัว 1 อัน คุณนึกถึงอารมณ์แบบไหน?' },

    // General / Mind-game (6)
    { id: 'gen-1', mode: 'general', text: 'ตอนนี้คุณสงสัยใครที่สุดในวง? จ้องตาเขาแล้วถามคำถาม 1 ข้อเลย!' },
    { id: 'gen-2', mode: 'general', text: 'ให้ตอบแบบไม่ต้องคิดนาน: เรื่องนี้มีตัวละครหลักที่เราคุ้นเคยใส่แว่นหรือชุดนักเรียนไหม?' },
    { id: 'gen-3', mode: 'general', text: 'ถ้าต้องแนะนำเรื่องนี้ให้เพื่อนดูภายใน 1 ประโยค (ห้ามสปอยคำตอบ!) จะพูดว่าอะไร?' },
    { id: 'gen-4', mode: 'general', text: 'คิดว่าในกลุ่มเราตอนนี้มีใครตอบกำกวมแปลกๆ บ้าง?' },
    { id: 'gen-5', mode: 'general', text: 'คนก่อนหน้าที่เพิ่งพูดจบ คำตอบของเขาน่าเชื่อถือแค่ไหน เต็ม 10?' },
    { id: 'gen-6', mode: 'general', text: 'ถ้าเปิดโหวตตอนนี้เลย คุณพร้อมชี้ตัว Spy แล้วหรือยัง?' }
  ];

  AniQuiz.SPYFALL_DATA = {
    PACKS: PACKS,
    LOCATIONS: LOCATIONS,
    CHARACTERS: CHARACTERS,
    PROMPT_CARDS: PROMPT_CARDS
  };
})(window);
