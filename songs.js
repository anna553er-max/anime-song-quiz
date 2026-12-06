(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});

  const CATEGORIES = {
    all: {
      id: 'all',
      label: 'ทุกหมวด (All)',
      desc: 'รวมทุกเพลงอนิเมะดังจากทุกยุค'
    },
    modern: {
      id: 'modern',
      label: 'ยุคใหม่ 2019+',
      desc: 'เพลงฮิตติดชาร์ตยุคใหม่ ตั้งแต่ปี 2019 เป็นต้นมา'
    },
    shonen: {
      id: 'shonen',
      label: 'ตำนาน Shonen',
      desc: 'สายบู๊โชเน็นระดับตำนาน ฟังปุ๊บฮึกเหิมปั๊บ'
    },
    classic: {
      id: 'classic',
      label: 'คลาสสิก & มูฟวี่',
      desc: 'เพลงขึ้นหิ้ง มูฟวี่ซึ้งๆ และตำนานแห่งยุค'
    }
  };

  // 50 iconic, globally recognizable anime songs balanced across modern (18), shonen (16), classic (16)
  const ANIME_SONGS = [
    // ================= MODERN (18) =================
    {
      id: 'gurenge',
      animeEn: 'Demon Slayer: Kimetsu no Yaiba',
      animeTh: 'ดาบพิฆาตอสูร',
      songTitle: 'Gurenge',
      songTitleJp: '紅蓮華',
      artist: 'LiSA',
      type: 'OP1',
      year: 2019,
      category: 'modern',
      aliases: ['demon slayer', 'kimetsu no yaiba', 'kimetsu', 'kny', 'ดาบพิฆาตอสูร', 'gurenge', '紅蓮華'],
      searchQuery: 'LiSA Gurenge',
      matchArtist: ['lisa'],
      matchTitle: ['gurenge', '紅蓮華']
    },
    {
      id: 'homura',
      animeEn: 'Demon Slayer: Mugen Train',
      animeTh: 'ดาบพิฆาตอสูร ศึกรถไฟสู่นิรันดร์',
      songTitle: 'Homura',
      songTitleJp: '炎',
      artist: 'LiSA',
      type: 'Movie Theme',
      year: 2020,
      category: 'modern',
      aliases: ['demon slayer mugen train', 'mugen train', 'kimetsu no yaiba', 'ดาบพิฆาตอสูร', 'homura', '炎'],
      searchQuery: 'LiSA Homura',
      matchArtist: ['lisa'],
      matchTitle: ['homura', '炎']
    },
    {
      id: 'zankyosanka',
      animeEn: 'Demon Slayer: Entertainment District Arc',
      animeTh: 'ดาบพิฆาตอสูร ภาคย่านเริงรมย์',
      songTitle: 'Zankyosanka',
      songTitleJp: '残響散歌',
      artist: 'Aimer',
      type: 'OP2',
      year: 2021,
      category: 'modern',
      aliases: ['demon slayer', 'kimetsu no yaiba', 'entertainment district', 'ดาบพิฆาตอสูร', 'zankyosanka', 'zankyou sanka', '残響散歌'],
      searchQuery: 'Aimer Zankyosanka',
      matchArtist: ['aimer'],
      matchTitle: ['zankyosanka', 'zankyou', '残響散歌']
    },
    {
      id: 'idol',
      animeEn: 'Oshi no Ko',
      animeTh: 'เกิดใหม่เป็นลูกโอชิ',
      songTitle: 'Idol',
      songTitleJp: 'アイドル',
      artist: 'YOASOBI',
      type: 'OP1',
      year: 2023,
      category: 'modern',
      aliases: ['oshi no ko', 'เกิดใหม่เป็นลูกโอชิ', 'ลูกโอชิ', 'idol', 'アイドル'],
      searchQuery: 'YOASOBI Idol',
      matchArtist: ['yoasobi'],
      matchTitle: ['idol', 'アイドル']
    },
    {
      id: 'yuusha',
      animeEn: 'Frieren: Beyond Journey\'s End',
      animeTh: 'คำอธิษฐานในวันที่จากลา',
      songTitle: 'Yuusha',
      songTitleJp: '勇者',
      artist: 'YOASOBI',
      type: 'OP1',
      year: 2023,
      category: 'modern',
      aliases: ['frieren', 'sousou no frieren', 'คำอธิษฐานในวันที่จากลา', 'ฟรีเรน', 'yuusha', 'yusha', '勇者'],
      searchQuery: 'YOASOBI Yuusha',
      matchArtist: ['yoasobi'],
      matchTitle: ['yuusha', 'yusha', 'the brave', '勇者']
    },
    {
      id: 'kaibutsu',
      animeEn: 'BEASTARS',
      animeTh: 'บีสตาร์ส',
      songTitle: 'Kaibutsu',
      songTitleJp: '怪物',
      artist: 'YOASOBI',
      type: 'OP2',
      year: 2021,
      category: 'modern',
      aliases: ['beastars', 'บีสตาร์ส', 'kaibutsu', 'monster', '怪物'],
      searchQuery: 'YOASOBI Kaibutsu',
      matchArtist: ['yoasobi'],
      matchTitle: ['kaibutsu', 'monster', '怪物']
    },
    {
      id: 'kaikai-kitan',
      animeEn: 'Jujutsu Kaisen',
      animeTh: 'มหาเวทย์ผนึกมาร',
      songTitle: 'Kaikai Kitan',
      songTitleJp: '廻廻奇譚',
      artist: 'Eve',
      type: 'OP1',
      year: 2020,
      category: 'modern',
      aliases: ['jujutsu kaisen', 'jjk', 'มหาเวทย์ผนึกมาร', 'kaikai kitan', '廻廻奇譚'],
      searchQuery: 'Eve Kaikai Kitan',
      matchArtist: ['eve'],
      matchTitle: ['kaikai kitan', '廻廻奇譚']
    },
    {
      id: 'ao-no-sumika',
      animeEn: 'Jujutsu Kaisen: Hidden Inventory',
      animeTh: 'มหาเวทย์ผนึกมาร ซีซั่น 2',
      songTitle: 'Ao no Sumika',
      songTitleJp: '青のすみか',
      artist: 'Tatsuya Kitani',
      type: 'OP3',
      year: 2023,
      category: 'modern',
      aliases: ['jujutsu kaisen', 'jjk', 'มหาเวทย์ผนึกมาร', 'ao no sumika', 'where our blue is', '青のすみか'],
      searchQuery: 'Tatsuya Kitani Ao no Sumika',
      matchArtist: ['tatsuya kitani', 'kitani', 'キタニタツヤ'],
      matchTitle: ['ao no sumika', 'where our blue is', '青のすみか']
    },
    {
      id: 'specialz',
      animeEn: 'Jujutsu Kaisen: Shibuya Incident',
      animeTh: 'มหาเวทย์ผนึกมาร อุบัติการณ์ชิบูย่า',
      songTitle: 'SPECIALZ',
      songTitleJp: 'SPECIALZ',
      artist: 'King Gnu',
      type: 'OP4',
      year: 2023,
      category: 'modern',
      aliases: ['jujutsu kaisen', 'jjk', 'shibuya incident', 'มหาเวทย์ผนึกมาร', 'specialz'],
      searchQuery: 'King Gnu SPECIALZ',
      matchArtist: ['king gnu'],
      matchTitle: ['specialz']
    },
    {
      id: 'kick-back',
      animeEn: 'Chainsaw Man',
      animeTh: 'เชนซอว์แมน',
      songTitle: 'KICK BACK',
      songTitleJp: 'KICK BACK',
      artist: 'Kenshi Yonezu',
      type: 'OP1',
      year: 2022,
      category: 'modern',
      aliases: ['chainsaw man', 'csm', 'เชนซอว์แมน', 'kick back'],
      searchQuery: 'Kenshi Yonezu KICK BACK',
      matchArtist: ['kenshi yonezu', '米津玄師'],
      matchTitle: ['kick back']
    },
    {
      id: 'mixed-nuts',
      animeEn: 'SPY x FAMILY',
      animeTh: 'สปาย x แฟมิลี',
      songTitle: 'Mixed Nuts',
      songTitleJp: 'ミックスナッツ',
      artist: 'Official HIGE DANdism',
      type: 'OP1',
      year: 2022,
      category: 'modern',
      aliases: ['spy x family', 'spy family', 'สปาย x แฟมิลี', 'สปายแฟมิลี่', 'mixed nuts', 'ミックスナッツ'],
      searchQuery: 'Official HIGE DANdism Mixed Nuts',
      matchArtist: ['official hige dandism', 'hige dandism', '髭男'],
      matchTitle: ['mixed nuts', 'ミックスナッツ']
    },
    {
      id: 'bling-bang-bang-born',
      animeEn: 'Mashle: Magic and Muscles',
      animeTh: 'ศึกโลกเวทมนตร์คนพลังกล้าม',
      songTitle: 'Bling-Bang-Bang-Born',
      songTitleJp: 'Bling-Bang-Bang-Born',
      artist: 'Creepy Nuts',
      type: 'OP2',
      year: 2024,
      category: 'modern',
      aliases: ['mashle', 'มัช', 'ศึกโลกเวทมนตร์คนพลังกล้าม', 'bling bang bang born', 'bbbb'],
      searchQuery: 'Creepy Nuts Bling-Bang-Bang-Born',
      matchArtist: ['creepy nuts'],
      matchTitle: ['bling-bang-bang-born', 'bling bang bang born']
    },
    {
      id: 'otonoke',
      animeEn: 'DAN DA DAN',
      animeTh: 'ดันดาดัน',
      songTitle: 'Otonoke',
      songTitleJp: 'オトノケ',
      artist: 'Creepy Nuts',
      type: 'OP1',
      year: 2024,
      category: 'modern',
      aliases: ['dan da dan', 'dandadan', 'ดันดาดัน', 'otonoke', 'オトノケ'],
      searchQuery: 'Creepy Nuts Otonoke',
      matchArtist: ['creepy nuts'],
      matchTitle: ['otonoke', 'オトノケ']
    },
    {
      id: 'seishun-complex',
      animeEn: 'Bocchi the Rock!',
      animeTh: 'บจจิ เดอะ ร็อก!',
      songTitle: 'Seishun Complex',
      songTitleJp: '青春コンプレックス',
      artist: 'kessoku band',
      type: 'OP1',
      year: 2022,
      category: 'modern',
      aliases: ['bocchi the rock', 'bocchi', 'บจจิ', 'บจจิ เดอะ ร็อก', 'seishun complex', '青春コンプレックス'],
      searchQuery: 'kessoku band Seishun Complex',
      matchArtist: ['kessoku band', '結束バンド'],
      matchTitle: ['seishun complex', '青春コンプレックス']
    },
    {
      id: 'the-rumbling',
      animeEn: 'Attack on Titan: The Final Season',
      animeTh: 'ผ่าพิภพไททัน ไฟนอลซีซั่น',
      songTitle: 'The Rumbling',
      songTitleJp: 'The Rumbling',
      artist: 'SiM',
      type: 'OP7',
      year: 2022,
      category: 'modern',
      aliases: ['attack on titan', 'aot', 'shingeki no kyojin', 'snk', 'ผ่าพิภพไททัน', 'the rumbling', 'rumbling'],
      searchQuery: 'SiM The Rumbling',
      matchArtist: ['sim'],
      matchTitle: ['the rumbling', 'rumbling']
    },
    {
      id: 'shinzo-wo-sasageyo',
      animeEn: 'Attack on Titan Season 2',
      animeTh: 'ผ่าพิภพไททัน ซีซั่น 2',
      songTitle: 'Shinzo wo Sasageyo!',
      songTitleJp: '心臓を捧げよ!',
      artist: 'Linked Horizon',
      type: 'OP3',
      year: 2017,
      category: 'modern',
      aliases: ['attack on titan', 'aot', 'shingeki no kyojin', 'ผ่าพิภพไททัน', 'shinzo wo sasageyo', 'sasageyo', '心臓を捧げよ'],
      searchQuery: 'Linked Horizon Shinzo wo Sasageyo',
      matchArtist: ['linked horizon'],
      matchTitle: ['shinzo wo sasageyo', 'shinzou wo sasageyo', 'sasageyo', '心臓を捧げよ']
    },
    {
      id: 'guren-no-yumiya',
      animeEn: 'Attack on Titan',
      animeTh: 'ผ่าพิภพไททัน',
      songTitle: 'Guren no Yumiya',
      songTitleJp: '紅蓮の弓矢',
      artist: 'Linked Horizon',
      type: 'OP1',
      year: 2013,
      category: 'modern',
      aliases: ['attack on titan', 'aot', 'shingeki no kyojin', 'ผ่าพิภพไททัน', 'guren no yumiya', '紅蓮の弓矢'],
      searchQuery: 'Linked Horizon Guren no Yumiya',
      matchArtist: ['linked horizon'],
      matchTitle: ['guren no yumiya', '紅蓮の弓矢']
    },
    {
      id: 'inferno',
      animeEn: 'Fire Force',
      animeTh: 'หน่วยผจญคนไฟลุก',
      songTitle: 'Inferno',
      songTitleJp: 'インフェルノ',
      artist: 'Mrs. GREEN APPLE',
      type: 'OP1',
      year: 2019,
      category: 'modern',
      aliases: ['fire force', 'enen no shouboutai', 'หน่วยผจญคนไฟลุก', 'inferno', 'インフェルノ'],
      searchQuery: 'Mrs GREEN APPLE Inferno',
      matchArtist: ['mrs. green apple', 'mrs green apple'],
      matchTitle: ['inferno', 'インフェルノ']
    },

    // ================= SHONEN (16) =================
    {
      id: 'blue-bird',
      animeEn: 'Naruto Shippuden',
      animeTh: 'นารูโตะ ตำนานวายุสลาตัน',
      songTitle: 'Blue Bird',
      songTitleJp: 'ブルーバード',
      artist: 'Ikimonogakari',
      type: 'OP3',
      year: 2008,
      category: 'shonen',
      aliases: ['naruto', 'naruto shippuden', 'นารูโตะ', 'blue bird', 'ブルーバード'],
      searchQuery: 'Ikimonogakari Blue Bird',
      matchArtist: ['ikimonogakari', 'いきものがかり'],
      matchTitle: ['blue bird', 'ブルーバード']
    },
    {
      id: 'silhouette',
      animeEn: 'Naruto Shippuden',
      animeTh: 'นารูโตะ ตำนานวายุสลาตัน',
      songTitle: 'Silhouette',
      songTitleJp: 'シルエット',
      artist: 'KANA-BOON',
      type: 'OP16',
      year: 2014,
      category: 'shonen',
      aliases: ['naruto', 'naruto shippuden', 'นารูโตะ', 'silhouette', 'シルエット'],
      searchQuery: 'KANA-BOON Silhouette',
      matchArtist: ['kana-boon', 'kanaboon'],
      matchTitle: ['silhouette', 'シルエット']
    },
    {
      id: 'we-are',
      animeEn: 'One Piece',
      animeTh: 'วันพีซ',
      songTitle: 'We Are!',
      songTitleJp: 'ウィーアー!',
      artist: 'Hiroshi Kitadani',
      type: 'OP1',
      year: 1999,
      category: 'shonen',
      aliases: ['one piece', 'วันพีซ', 'we are', 'ウィーアー'],
      searchQuery: 'Hiroshi Kitadani We Are',
      matchArtist: ['hiroshi kitadani', 'kitadani', 'きただにひろし'],
      matchTitle: ['we are', 'ウィーアー']
    },
    {
      id: 'new-genesis',
      animeEn: 'One Piece Film: Red',
      animeTh: 'วันพีซ ฟิล์ม เรด',
      songTitle: 'New Genesis',
      songTitleJp: '新時代',
      artist: 'Ado',
      type: 'Movie Theme',
      year: 2022,
      category: 'shonen',
      aliases: ['one piece', 'one piece film red', 'film red', 'วันพีซ', 'new genesis', 'shinjidai', '新時代'],
      searchQuery: 'Ado New Genesis',
      matchArtist: ['ado'],
      matchTitle: ['new genesis', 'shinjidai', '新時代']
    },
    {
      id: 'unravel',
      animeEn: 'Tokyo Ghoul',
      animeTh: 'โตเกียวกูล',
      songTitle: 'unravel',
      songTitleJp: 'unravel',
      artist: 'TK from Ling tosite sigure',
      type: 'OP1',
      year: 2014,
      category: 'shonen',
      aliases: ['tokyo ghoul', 'โตเกียวกูล', 'unravel'],
      searchQuery: 'TK from Ling tosite sigure unravel',
      matchArtist: ['tk', 'ling tosite sigure', '凛として時雨'],
      matchTitle: ['unravel']
    },
    {
      id: 'again',
      animeEn: 'Fullmetal Alchemist: Brotherhood',
      animeTh: 'แขนกลคนแปรธาตุ',
      songTitle: 'again',
      songTitleJp: 'again',
      artist: 'YUI',
      type: 'OP1',
      year: 2009,
      category: 'shonen',
      aliases: ['fullmetal alchemist', 'fullmetal alchemist brotherhood', 'fmab', 'fma', 'แขนกลคนแปรธาตุ', 'again'],
      searchQuery: 'YUI again',
      matchArtist: ['yui'],
      matchTitle: ['again']
    },
    {
      id: 'peace-sign',
      animeEn: 'My Hero Academia',
      animeTh: 'มายฮีโร่ อคาเดเมีย',
      songTitle: 'Peace Sign',
      songTitleJp: 'ピースサイン',
      artist: 'Kenshi Yonezu',
      type: 'OP2',
      year: 2017,
      category: 'shonen',
      aliases: ['my hero academia', 'boku no hero academia', 'mha', 'bnha', 'มายฮีโร่', 'มายฮีโร่ อคาเดเมีย', 'peace sign', 'ピースサイン'],
      searchQuery: 'Kenshi Yonezu Peace Sign',
      matchArtist: ['kenshi yonezu', '米津玄師'],
      matchTitle: ['peace sign', 'ピースサイン']
    },
    {
      id: 'the-day',
      animeEn: 'My Hero Academia',
      animeTh: 'มายฮีโร่ อคาเดเมีย',
      songTitle: 'THE DAY',
      songTitleJp: 'THE DAY',
      artist: 'Porno Graffitti',
      type: 'OP1',
      year: 2016,
      category: 'shonen',
      aliases: ['my hero academia', 'boku no hero academia', 'mha', 'มายฮีโร่', 'the day'],
      searchQuery: 'Porno Graffitti THE DAY',
      matchArtist: ['porno graffitti', 'ポルノグラフィティ'],
      matchTitle: ['the day']
    },
    {
      id: 'departure',
      animeEn: 'Hunter x Hunter (2011)',
      animeTh: 'ฮันเตอร์ x ฮันเตอร์',
      songTitle: 'departure!',
      songTitleJp: 'departure!',
      artist: 'Masatoshi Ono',
      type: 'OP1',
      year: 2011,
      category: 'shonen',
      aliases: ['hunter x hunter', 'hunter hunter', 'hxh', 'ฮันเตอร์', 'ฮันเตอร์ x ฮันเตอร์', 'departure'],
      searchQuery: 'Masatoshi Ono departure',
      matchArtist: ['masatoshi ono', '小野正利'],
      matchTitle: ['departure']
    },
    {
      id: 'mob-99',
      animeEn: 'Mob Psycho 100',
      animeTh: 'ม็อบไซโค 100 คนพลังจิต',
      songTitle: '99',
      songTitleJp: '99',
      artist: 'MOB CHOIR',
      type: 'OP1',
      year: 2016,
      category: 'shonen',
      aliases: ['mob psycho 100', 'mob psycho', 'ม็อบไซโค', 'ม็อบไซโค 100', '99'],
      searchQuery: 'MOB CHOIR 99',
      matchArtist: ['mob choir'],
      matchTitle: ['99']
    },
    {
      id: 'cha-la-head-cha-la',
      animeEn: 'Dragon Ball Z',
      animeTh: 'ดราก้อนบอล Z',
      songTitle: 'CHA-LA HEAD-CHA-LA',
      songTitleJp: 'CHA-LA HEAD-CHA-LA',
      artist: 'Hironobu Kageyama',
      type: 'OP1',
      year: 1989,
      category: 'shonen',
      aliases: ['dragon ball z', 'dragon ball', 'dbz', 'ดราก้อนบอล', 'cha-la head-cha-la', 'cha la head cha la'],
      searchQuery: 'Hironobu Kageyama CHA-LA HEAD-CHA-LA',
      matchArtist: ['hironobu kageyama', '影山ヒロノブ'],
      matchTitle: ['cha-la head-cha-la', 'cha la head cha la']
    },
    {
      id: 'black-catcher',
      animeEn: 'Black Clover',
      animeTh: 'แบล็คโคลเวอร์',
      songTitle: 'Black Catcher',
      songTitleJp: 'Black Catcher',
      artist: 'Vickeblanka',
      type: 'OP10',
      year: 2020,
      category: 'shonen',
      aliases: ['black clover', 'แบล็คโคลเวอร์', 'black catcher'],
      searchQuery: 'Vickeblanka Black Catcher',
      matchArtist: ['vickeblanka', 'ビッケブランカ'],
      matchTitle: ['black catcher']
    },
    {
      id: 'crossing-field',
      animeEn: 'Sword Art Online',
      animeTh: 'ซอร์ดอาร์ตออนไลน์',
      songTitle: 'crossing field',
      songTitleJp: 'crossing field',
      artist: 'LiSA',
      type: 'OP1',
      year: 2012,
      category: 'shonen',
      aliases: ['sword art online', 'sao', 'ซอร์ดอาร์ตออนไลน์', 'crossing field'],
      searchQuery: 'LiSA crossing field',
      matchArtist: ['lisa'],
      matchTitle: ['crossing field']
    },
    {
      id: 'colors',
      animeEn: 'Code Geass',
      animeTh: 'โค้ด กีอัส',
      songTitle: 'COLORS',
      songTitleJp: 'COLORS',
      artist: 'FLOW',
      type: 'OP1',
      year: 2006,
      category: 'shonen',
      aliases: ['code geass', 'โค้ดกีอัส', 'โค้ด กีอัส', 'colors'],
      searchQuery: 'FLOW COLORS',
      matchArtist: ['flow'],
      matchTitle: ['colors']
    },
    {
      id: 'asterisk',
      animeEn: 'Bleach',
      animeTh: 'บลีช เทพมรณะ',
      songTitle: '*~Asterisk~',
      songTitleJp: '*~アスタリスク~',
      artist: 'ORANGE RANGE',
      type: 'OP1',
      year: 2004,
      category: 'shonen',
      aliases: ['bleach', 'บลีช', 'เทพมรณะ', 'asterisk', 'アスタリスク'],
      searchQuery: 'ORANGE RANGE Asterisk',
      matchArtist: ['orange range'],
      matchTitle: ['asterisk', 'アスタリスク']
    },
    {
      id: 'bloody-stream',
      animeEn: 'JoJo\'s Bizarre Adventure: Battle Tendency',
      animeTh: 'โจโจ้ ล่าข้ามศตวรรษ',
      songTitle: 'BLOODY STREAM',
      songTitleJp: 'BLOODY STREAM',
      artist: 'Coda',
      type: 'OP2',
      year: 2012,
      category: 'shonen',
      aliases: ['jojo', 'jojos bizarre adventure', 'โจโจ้', 'bloody stream'],
      searchQuery: 'Coda BLOODY STREAM',
      matchArtist: ['coda'],
      matchTitle: ['bloody stream']
    },

    // ================= CLASSIC & MOVIE (16) =================
    {
      id: 'cruel-angels-thesis',
      animeEn: 'Neon Genesis Evangelion',
      animeTh: 'อีวานเกเลียน',
      songTitle: 'A Cruel Angel\'s Thesis',
      songTitleJp: '残酷な天使のテーゼ',
      artist: 'Yoko Takahashi',
      type: 'OP1',
      year: 1995,
      category: 'classic',
      aliases: ['evangelion', 'neon genesis evangelion', 'nge', 'eva', 'อีวานเกเลียน', 'cruel angels thesis', 'zankoku na tenshi no thesis', '残酷な天使のテーゼ'],
      searchQuery: 'Yoko Takahashi Zankoku na Tenshi no Thesis',
      matchArtist: ['yoko takahashi', '高橋洋子'],
      matchTitle: ['cruel angel', 'zankoku', '残酷な天使']
    },
    {
      id: 'zenzenzense',
      animeEn: 'Your Name.',
      animeTh: 'หลับตาฝัน ถึงชื่อเธอ',
      songTitle: 'Zenzenzense',
      songTitleJp: '前前前世',
      artist: 'RADWIMPS',
      type: 'Movie Theme',
      year: 2016,
      category: 'classic',
      aliases: ['your name', 'kimi no na wa', 'หลับตาฝัน ถึงชื่อเธอ', 'zenzenzense', '前前前世'],
      searchQuery: 'RADWIMPS Zenzenzense',
      matchArtist: ['radwimps'],
      matchTitle: ['zenzenzense', '前前前世']
    },
    {
      id: 'sparkle',
      animeEn: 'Your Name.',
      animeTh: 'หลับตาฝัน ถึงชื่อเธอ',
      songTitle: 'Sparkle',
      songTitleJp: 'スパークル',
      artist: 'RADWIMPS',
      type: 'Movie Insert',
      year: 2016,
      category: 'classic',
      aliases: ['your name', 'kimi no na wa', 'หลับตาฝัน ถึงชื่อเธอ', 'sparkle', 'スパークル'],
      searchQuery: 'RADWIMPS Sparkle',
      matchArtist: ['radwimps'],
      matchTitle: ['sparkle', 'スパークル']
    },
    {
      id: 'suzume',
      animeEn: 'Suzume',
      animeTh: 'การผนึกประตูของซุซุเมะ',
      songTitle: 'Suzume (feat. Toaka)',
      songTitleJp: 'すずめ',
      artist: 'RADWIMPS',
      type: 'Movie Theme',
      year: 2022,
      category: 'classic',
      aliases: ['suzume', 'suzume no tojimari', 'ซุซุเมะ', 'การผนึกประตูของซุซุเมะ', 'すずめ'],
      searchQuery: 'RADWIMPS Suzume Toaka',
      matchArtist: ['radwimps', 'toaka'],
      matchTitle: ['suzume', 'すずめ']
    },
    {
      id: 'grand-escape',
      animeEn: 'Weathering With You',
      animeTh: 'ฤดูฝัน ฉันมีเธอ',
      songTitle: 'Grand Escape',
      songTitleJp: 'グランドエスケープ',
      artist: 'RADWIMPS feat. Toko Miura',
      type: 'Movie Theme',
      year: 2019,
      category: 'classic',
      aliases: ['weathering with you', 'tenki no ko', 'ฤดูฝัน ฉันมีเธอ', 'grand escape', 'グランドエスケープ'],
      searchQuery: 'RADWIMPS Grand Escape',
      matchArtist: ['radwimps', 'toko miura'],
      matchTitle: ['grand escape', 'グランドエスケープ']
    },
    {
      id: 'hikarunara',
      animeEn: 'Your Lie in April',
      animeTh: 'เพลงรักสองหัวใจ',
      songTitle: 'Hikarunara',
      songTitleJp: '光るなら',
      artist: 'Goose house',
      type: 'OP1',
      year: 2014,
      category: 'classic',
      aliases: ['your lie in april', 'shigatsu wa kimi no uso', 'เพลงรักสองหัวใจ', 'hikaru nara', 'hikarunara', '光るなら'],
      searchQuery: 'Goose house Hikaru nara',
      matchArtist: ['goose house'],
      matchTitle: ['hikaru', '光るなら']
    },
    {
      id: 'daddy-daddy-do',
      animeEn: 'Kaguya-sama: Love Is War',
      animeTh: 'สารภาพรักกับคุณคางุยะซะดีๆ',
      songTitle: 'DADDY! DADDY! DO! feat. Airi Suzuki',
      songTitleJp: 'DADDY! DADDY! DO!',
      artist: 'Masayuki Suzuki',
      type: 'OP2',
      year: 2020,
      category: 'classic',
      aliases: ['kaguya sama', 'kaguya-sama', 'love is war', 'คางุยะ', 'สารภาพรักกับคุณคางุยะ', 'daddy daddy do'],
      searchQuery: 'Masayuki Suzuki DADDY DADDY DO',
      matchArtist: ['masayuki suzuki', '鈴木雅之'],
      matchTitle: ['daddy']
    },
    {
      id: 'sincerely',
      animeEn: 'Violet Evergarden',
      animeTh: 'ไวโอเล็ต เอเวอร์การ์เดน',
      songTitle: 'Sincerely',
      songTitleJp: 'Sincerely',
      artist: 'TRUE',
      type: 'OP1',
      year: 2018,
      category: 'classic',
      aliases: ['violet evergarden', 'ไวโอเล็ต', 'ไวโอเล็ต เอเวอร์การ์เดน', 'sincerely'],
      searchQuery: 'TRUE Sincerely Violet Evergarden',
      matchArtist: ['true'],
      matchTitle: ['sincerely']
    },
    {
      id: 'hacking-to-the-gate',
      animeEn: 'Steins;Gate',
      animeTh: 'สไตนส์;เกท ฝ่าวิกฤตพิชิตกาลเวลา',
      songTitle: 'Hacking to the Gate',
      songTitleJp: 'Hacking to the Gate',
      artist: 'Kanako Ito',
      type: 'OP1',
      year: 2011,
      category: 'classic',
      aliases: ['steins gate', 'steins;gate', 'สไตนส์เกท', 'hacking to the gate'],
      searchQuery: 'Kanako Ito Hacking to the Gate',
      matchArtist: ['kanako ito', 'いとうかなこ'],
      matchTitle: ['hacking to the gate']
    },
    {
      id: 'butter-fly',
      animeEn: 'Digimon Adventure',
      animeTh: 'ดิจิมอน แอดเวนเจอร์',
      songTitle: 'Butter-Fly',
      songTitleJp: 'Butter-Fly',
      artist: 'Koji Wada',
      type: 'OP1',
      year: 1999,
      category: 'classic',
      aliases: ['digimon', 'digimon adventure', 'ดิจิมอน', 'butter-fly', 'butterfly'],
      searchQuery: 'Koji Wada Butter-Fly',
      matchArtist: ['koji wada', '和田光司'],
      matchTitle: ['butter-fly', 'butterfly']
    },
    {
      id: 'tank',
      animeEn: 'Cowboy Bebop',
      animeTh: 'คาวบอย บีบ๊อป',
      songTitle: 'Tank!',
      songTitleJp: 'Tank!',
      artist: 'SEATBELTS',
      type: 'OP1',
      year: 1998,
      category: 'classic',
      aliases: ['cowboy bebop', 'คาวบอย บีบ๊อป', 'tank'],
      searchQuery: 'SEATBELTS Tank Cowboy Bebop',
      matchArtist: ['seatbelts'],
      matchTitle: ['tank']
    },
    {
      id: 'only-my-railgun',
      animeEn: 'A Certain Scientific Railgun',
      animeTh: 'เรลกัน แฟ้มลับคดีวิทยาศาสตร์',
      songTitle: 'only my railgun',
      songTitleJp: 'only my railgun',
      artist: 'fripSide',
      type: 'OP1',
      year: 2009,
      category: 'classic',
      aliases: ['railgun', 'a certain scientific railgun', 'toaru kagaku no railgun', 'เรลกัน', 'only my railgun'],
      searchQuery: 'fripSide only my railgun',
      matchArtist: ['fripside'],
      matchTitle: ['only my railgun', 'railgun']
    },
    {
      id: 'god-knows',
      animeEn: 'The Melancholy of Haruhi Suzumiya',
      animeTh: 'เรียกเธอว่าพระเจ้า สึซึมิยะ ฮารุฮิ',
      songTitle: 'God knows...',
      songTitleJp: 'God knows...',
      artist: 'Aya Hirano',
      type: 'Insert Song',
      year: 2006,
      category: 'classic',
      aliases: ['haruhi suzumiya', 'the melancholy of haruhi suzumiya', 'ฮารุฮิ', 'สึซึมิยะ ฮารุฮิ', 'god knows'],
      searchQuery: 'Aya Hirano God knows',
      matchArtist: ['aya hirano', '平野綾', 'haruhi'],
      matchTitle: ['god knows']
    },
    {
      id: 'renai-circulation',
      animeEn: 'Bakemonogatari',
      animeTh: 'ปกรณัมของเหล่าภูต',
      songTitle: 'Renai Circulation',
      songTitleJp: '恋愛サーキュレーション',
      artist: 'Kana Hanazawa',
      type: 'OP4',
      year: 2009,
      category: 'classic',
      aliases: ['bakemonogatari', 'monogatari', 'ปกรณัมของเหล่าภูต', 'renai circulation', '恋愛サーキュレーション'],
      searchQuery: 'Kana Hanazawa Renai Circulation',
      matchArtist: ['kana hanazawa', '花澤香菜', 'nadeko'],
      matchTitle: ['renai circulation', '恋愛サーキュレーション']
    },
    {
      id: 'kimi-no-shiranai-monogatari',
      animeEn: 'Bakemonogatari',
      animeTh: 'ปกรณัมของเหล่าภูต',
      songTitle: 'Kimi no Shiranai Monogatari',
      songTitleJp: '君の知らない物語',
      artist: 'supercell',
      type: 'ED1',
      year: 2009,
      category: 'classic',
      aliases: ['bakemonogatari', 'monogatari', 'ปกรณัมของเหล่าภูต', 'kimi no shiranai monogatari', '君の知らない物語'],
      searchQuery: 'supercell Kimi no Shiranai Monogatari',
      matchArtist: ['supercell'],
      matchTitle: ['kimi no shiranai', '君の知らない物語']
    },
    {
      id: 'kyouran-hey-kids',
      animeEn: 'Noragami Aragoto',
      animeTh: 'โนรางามิ เทวดาขาจร',
      songTitle: 'Kyouran Hey Kids!!',
      songTitleJp: '狂乱 Hey Kids!!',
      artist: 'THE ORAL CIGARETTES',
      type: 'OP1',
      year: 2015,
      category: 'classic',
      aliases: ['noragami', 'noragami aragoto', 'โนรางามิ', 'เทวดาขาจร', 'kyouran hey kids', '狂乱 hey kids'],
      searchQuery: 'THE ORAL CIGARETTES Kyouran Hey Kids',
      matchArtist: ['the oral cigarettes', 'oral cigarettes'],
      matchTitle: ['kyouran hey kids', '狂乱']
    }
  ];

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || 'ANIME');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedInput) {
    let a = typeof seedInput === 'number' ? seedInput >>> 0 : hashSeed(seedInput);
    if (a === 0) a = 0x9e3779b9;
    return function nextRandom() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(list, rng) {
    const arr = list.slice();
    const rand = rng || Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function generateSeedCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
  }

  function normalizeAnswer(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFKC')
      .replace(/[’'`"“”.,!?;:~*()\[\]{}\-_\/\\]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isAnswerMatch(input, song) {
    const cleanInput = normalizeAnswer(input);
    if (!cleanInput || cleanInput.length < 2 || !song) return false;

    const candidates = [
      song.animeEn,
      song.animeTh,
      song.songTitle,
      song.songTitleJp,
      ...(song.aliases || [])
    ];

    for (let i = 0; i < candidates.length; i++) {
      const target = normalizeAnswer(candidates[i]);
      if (!target) continue;
      if (cleanInput === target) return true;
      // Allow clean unambiguous partial match when user types >= 5 characters (or >= 4 for Thai/CJK)
      const isNonAscii = /[^\x00-\x7F]/.test(cleanInput);
      const minLen = isNonAscii ? 3 : 5;
      if (cleanInput.length >= minLen && target.includes(cleanInput)) {
        return true;
      }
      if (target.length >= minLen && cleanInput.includes(target)) {
        return true;
      }
    }
    return false;
  }

  function getSongsByCategory(category) {
    if (!category || category === 'all') return ANIME_SONGS.slice();
    return ANIME_SONGS.filter((s) => s.category === category);
  }

  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64) {
    const padLen = (4 - (b64.length % 4)) % 4;
    const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function encodeChallenge(payload) {
    const compact = {
      v: 1,
      s: String(payload.seed || ''),
      c: String(payload.category || 'all'),
      r: Number(payload.rounds || 10),
      t: Number(payload.timeLimit || 20),
      m: String(payload.answerMode || 'choice'),
      n: String(payload.name || 'ผู้ท้าชิง').slice(0, 24),
      sc: Number(payload.score || 0),
      ok: Number(payload.correctCount || 0),
      rr: Array.isArray(payload.roundResults)
        ? payload.roundResults.map((item) => [
            String(item.songId || ''),
            item.correct ? 1 : 0,
            Number(item.points || 0)
          ])
        : []
    };
    return 'ASQ1-' + toBase64Url(JSON.stringify(compact));
  }

  function decodeChallenge(rawCode) {
    try {
      const cleaned = String(rawCode || '').trim();
      const match = cleaned.match(/ASQ1-([A-Za-z0-9\-_]+)/);
      if (!match) return null;
      const parsed = JSON.parse(fromBase64Url(match[1]));
      if (!parsed || parsed.v !== 1 || !parsed.s) return null;

      const category = CATEGORIES[parsed.c] ? parsed.c : 'all';
      const rounds = [5, 10, 15, 20, 30, 50].includes(Number(parsed.r)) ? Number(parsed.r) : 10;
      const timeLimit = [15, 20, 30].includes(Number(parsed.t)) ? Number(parsed.t) : 20;
      const answerMode = parsed.m === 'typing' ? 'typing' : 'choice';

      return {
        v: 1,
        seed: String(parsed.s),
        category,
        rounds,
        timeLimit,
        answerMode,
        name: String(parsed.n || 'ผู้ท้าชิง'),
        score: Number(parsed.sc || 0),
        correctCount: Number(parsed.ok || 0),
        roundResults: Array.isArray(parsed.rr)
          ? parsed.rr.map((tuple) => ({
              songId: String(tuple[0] || ''),
              correct: Boolean(tuple[1]),
              points: Number(tuple[2] || 0)
            }))
          : []
      };
    } catch (_err) {
      return null;
    }
  }

  function uniqueStrings(arr) {
    const seen = new Set();
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const val = String(arr[i] || '').trim();
      if (val && !seen.has(val)) {
        seen.add(val);
        out.push(val);
      }
    }
    return out;
  }

  function registerSongs(rows) {
    if (!Array.isArray(rows)) return 0;
    const existingIds = new Set(ANIME_SONGS.map((s) => s.id));
    let added = 0;

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!Array.isArray(row) || row.length < 9) continue;
      const id = String(row[0] || '').trim();
      if (!id || existingIds.has(id)) continue;

      const animeEn = String(row[1] || '').trim();
      const animeTh = String(row[2] || '').trim();
      const songTitle = String(row[3] || '').trim();
      const songTitleJp = String(row[4] || songTitle).trim();
      const artist = String(row[5] || '').trim();
      const type = String(row[6] || 'Theme').trim();
      const year = Number(row[7] || 2020);
      const category = CATEGORIES[row[8]] && row[8] !== 'all' ? row[8] : 'modern';
      const extraAliases = Array.isArray(row[9]) ? row[9] : [];
      const searchQuery = row[10] ? String(row[10]).trim() : artist + ' ' + songTitle;

      const aliases = uniqueStrings([animeEn, animeTh, songTitle, songTitleJp].concat(extraAliases));

      let matchArtist;
      if (Array.isArray(row[11]) && row[11].length > 0) {
        matchArtist = uniqueStrings(row[11].map((a) => String(a).toLowerCase()));
      } else {
        const splitArtists = artist
          .split(/\s*(?:feat\.?|ft\.?|×|&|,)\s*/i)
          .map((t) => t.trim().toLowerCase())
          .filter((t) => t.length >= 2);
        matchArtist = uniqueStrings([artist.toLowerCase()].concat(splitArtists));
      }

      let matchTitle;
      if (Array.isArray(row[12]) && row[12].length > 0) {
        matchTitle = uniqueStrings(row[12].map((t) => String(t).toLowerCase()));
      } else {
        const strippedTitle = songTitle.replace(/\s*\([^)]*\)/g, '').trim();
        matchTitle = uniqueStrings(
          [songTitle, strippedTitle, songTitleJp].map((t) => String(t || '').toLowerCase())
        );
      }

      ANIME_SONGS.push({
        id: id,
        animeEn: animeEn,
        animeTh: animeTh,
        songTitle: songTitle,
        songTitleJp: songTitleJp,
        artist: artist,
        type: type,
        year: year,
        category: category,
        aliases: aliases,
        searchQuery: searchQuery,
        matchArtist: matchArtist,
        matchTitle: matchTitle
      });
      existingIds.add(id);
      added += 1;
    }

    return added;
  }

  AniQuiz.CATEGORIES = CATEGORIES;
  AniQuiz.ANIME_SONGS = ANIME_SONGS;
  AniQuiz.registerSongs = registerSongs;
  AniQuiz.getSongsByCategory = getSongsByCategory;
  AniQuiz.hashSeed = hashSeed;
  AniQuiz.createRng = createRng;
  AniQuiz.seededShuffle = seededShuffle;
  AniQuiz.generateSeedCode = generateSeedCode;
  AniQuiz.normalizeAnswer = normalizeAnswer;
  AniQuiz.isAnswerMatch = isAnswerMatch;
  AniQuiz.encodeChallenge = encodeChallenge;
  AniQuiz.decodeChallenge = decodeChallenge;
})(window);
