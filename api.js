(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});

  const cache = new Map();
  const inFlight = new Map();

  let jsonpCounter = 0;
  let lastRequestAt = 0;
  let queueTail = Promise.resolve();
  let lastWorkingProvider = 'ready';

  const BAD_TERMS = [
    'karaoke',
    'instrumental',
    'off vocal',
    'off-vocal',
    'inst.',
    '(inst)',
    'piano',
    '8-bit',
    '8bit',
    'chiptune',
    'music box',
    'musicbox',
    'orgel',
    'tribute',
    'lofi',
    'lo-fi',
    'remix',
    'acoustic',
    'cover',
    'ringtone',
    'orchestra',
    'synthesizer',
    'made famous',
    'originally performed',
    'english ver',
    'english version',
    'thai ver',
    'nightcore',
    'sped up',
    'slowed',
    'lullaby',
    'guitar ver',
    'violin ver',
    'amalee',
    'leeandlie',
    'natewantstobattle',
    'animenz',
    'fonzi m',
    'raon',
    'pellek',
    'jonathan young',
    'studio yuraki',
    'will stetson',
    'rus piano',
    'theishter',
    '歌ってみた',
    'カバー',
    'オルゴール',
    'ピアノ',
    'カラオケ',
    'インスト',
    'オフボーカル',
    '吹奏楽',
    '着うた'
  ];

  const ARTIST_JP_ALIASES = {
    'zard': ['ZARD', '坂井泉水'],
    'mai kuraki': ['倉木麻衣'],
    'rina aiuchi': ['愛内里菜'],
    'miho komatsu': ['小松未歩'],
    'azumi uehara': ['上原あずみ'],
    'garnet crow': ['GARNET CROW'],
    'field of view': ['FIELD OF VIEW'],
    'maki ohguro': ['大黒摩季'],
    'breakerz': ['BREAKERZ'],
    'leo ieiri': ['家入レオ'],
    'kenshi yonezu': ['米津玄師'],
    'official hige dandism': ['Official髭男dism'],
    'mrs. green apple': ['Mrs. GREEN APPLE'],
    'mrs green apple': ['Mrs. GREEN APPLE'],
    'king gnu': ['King Gnu'],
    'creepy nuts': ['Creepy Nuts'],
    'yoasobi': ['YOASOBI', 'Ayase', '幾田りら'],
    'lilas ikuta': ['幾田りら'],
    'vaundy': ['Vaundy'],
    'kessoku band': ['結束バンド'],
    'tatsuya kitani': ['キタニタツヤ'],
    'soushi sakiyama': ['崎山蒼志'],
    'hitsujibungaku': ['羊文学'],
    'yorushika': ['ヨルシカ'],
    'zutomayo': ['ずっと真夜中でいいのに。'],
    'takahashi yoko': ['高橋洋子'],
    'yoko takahashi': ['高橋洋子'],
    'megumi hayashibara': ['林原めぐみ'],
    'masami okui': ['奥井雅美'],
    'koji wada': ['和田光司'],
    'aim': ['AiM', '前田愛'],
    'ayumi miyazaki': ['宮崎歩'],
    'hiroshi kitadani': ['きただにひろし'],
    'hironobu kageyama': ['影山ヒロノブ'],
    'ichiro mizuki': ['水木一郎'],
    'isao sasaki': ['ささきいさお'],
    'mitsuko horie': ['堀江美都子'],
    'rica matsumoto': ['松本梨香'],
    'joe hisaishi': ['久石譲'],
    'yumi matsutoya': ['松任谷由実', '荒井由実'],
    'yumi arai': ['荒井由実', '松任谷由実'],
    'tatsuro yamashita': ['山下達郎'],
    'mariya takeuchi': ['竹内まりや'],
    'miki matsubara': ['松原みき'],
    'anri': ['杏里'],
    'aoi teshima': ['手嶌葵'],
    'hiroyuki sawano': ['澤野弘之', 'SawanoHiroyuki[nZk]'],
    'sawanohiroyuki[nzk]': ['澤野弘之', 'SawanoHiroyuki[nZk]'],
    'yuki hayashi': ['林ゆうき'],
    'yoko kanno': ['菅野よう子'],
    'yuki kajiura': ['梶浦由記', 'FictionJunction'],
    'fictionjunction': ['FictionJunction', '梶浦由記'],
    'kalafina': ['Kalafina'],
    'kohei tanaka': ['田中公平'],
    'kenji kawai': ['川井憲次'],
    'shiro sagisu': ['鷺巣詩郎'],
    'yasuharu takanashi': ['高梨康治'],
    'masaru yokoyama': ['横山克'],
    'kensuke ushio': ['牛尾憲輔'],
    'yugo kanno': ['菅野祐悟'],
    'taku iwasaki': ['岩崎琢'],
    'asian kung-fu generation': ['ASIAN KUNG-FU GENERATION', 'アジアン・カンフー・ジェネレーション'],
    'ikimonogakari': ['いきものがかり'],
    'porno graffitti': ['ポルノグラフィティ'],
    'tk from ling tosite sigure': ['TK from 凛として時雨', '凛として時雨'],
    'ling tosite sigure': ['凛として時雨'],
    'sambomaster': ['サンボマスター'],
    'spitz': ['スピッツ'],
    'hikaru utada': ['宇多田ヒカル'],
    'utada hikaru': ['宇多田ヒカル'],
    'sheena ringo': ['椎名林檎'],
    'gen hoshino': ['星野源'],
    'aimyon': ['あいみょん'],
    'yuuri': ['優里'],
    'fujii kaze': ['藤井風'],
    'ryokuoushoku shakai': ['緑黄色社会'],
    'macaroni empitsu': ['マカロニえんぴつ'],
    'vicke blanka': ['ビッケブランカ'],
    'sakanaction': ['サカナクション'],
    'kyary pamyu pamyu': ['きゃりーぱみゅぱみゅ'],
    'sid': ['シド', 'SID'],
    'nano': ['ナノ', 'nano'],
    '96neko': ['96猫'],
    'mafumafu': ['まふまふ'],
    'soraru': ['そらる'],
    'eir aoi': ['藍井エイル'],
    'luna haruna': ['春奈るな'],
    'minami': ['美波'],
    'sayuri': ['さユり'],
    'maaya sakamoto': ['坂本真綾'],
    'nana mizuki': ['水樹奈々'],
    'mamoru miyano': ['宮野真守'],
    'kana hanazawa': ['花澤香菜'],
    'inori minase': ['水瀬いのり'],
    'sora amamiya': ['雨宮天'],
    'saori hayami': ['早見沙織'],
    'haruka tomatsu': ['戸松遥'],
    'aya hirano': ['平野綾'],
    'minori chihara': ['茅原実里'],
    'nagi yanagi': ['やなぎなぎ'],
    'konomi suzuki': ['鈴木このみ'],
    'masayoshi oishi': ['オーイシマサヨシ', '大石昌良'],
    'masayuki suzuki': ['鈴木雅之'],
    'akari nanawo': ['ナナヲアカリ'],
    'chiai fujikawa': ['藤川千愛'],
    'asaka': ['亜咲花'],
    'eri sasaki': ['佐々木恵梨'],
    'kimi no ne': ['キミのね'],
    'megumi nakajima': ['中島愛'],
    'walkure': ['ワルキューレ'],
    'muse': ["μ's"],
    'nijigasaki': ['虹ヶ咲学園スクールアイドル同好会'],
    'hoshimachi suisei': ['星街すいせい'],
    'tokoyami towa': ['常闇トワ'],
    'shirakami fubuki': ['白上フブキ'],
    'houshou marine': ['宝鐘マリン'],
    'usada pekora': ['兎田ぺこら'],
    'azumi waki': ['和氣あず未'],
    'marika kohno': ['高野麻里佳'],
    'akari kito': ['鬼頭明里'],
    'rie takahashi': ['高橋李依'],
    'ayaka ohashi': ['大橋彩香'],
    'manaka iwami': ['石見舞菜香'],
    'sumire uesaka': ['上坂すみれ'],
    'yui ogura': ['小倉唯'],
    'ikumi hasegawa': ['長谷川育美'],
    'yoshino aoyama': ['青山吉能'],
    'sayumi suzushiro': ['鈴代紗弓'],
    'saku mizuno': ['水野朔'],
    'yui horie': ['堀江由衣'],
    'yukari tamura': ['田村ゆかり'],
    'minami kuribayashi': ['栗林みな実'],
    'mami kawada': ['川田まみ'],
    'eiko shimamiya': ['島みやえい子'],
    'momoiro clover z': ['ももいろクローバーZ'],
    'nogizaka46': ['乃木坂46'],
    'wagakki band': ['和楽器バンド'],
    'arashi': ['嵐'],
    'tm network': ['TM NETWORK'],
    'ano': ['ano', 'あの'],
    'kano': ['鹿乃'],
    'machico': ['Machico'],
    'team spica': ['チーム〈スピカ〉', 'スピカ'],
    'shihoko hirata': ['平田志穂子'],
    'yumi kawamura': ['川村ゆみ'],
    'risa taneda': ['種田梨沙'],
    'eri kitamura': ['喜多村英梨'],
    'ayane sakura': ['佐倉綾音'],
    'maaya uchida': ['内田真礼'],
    'nao toyama': ['東山奈央'],
    'yoko hikasa': ['日笠陽子'],
    'aki toyosaki': ['豊崎愛生'],
    'ayana taketatsu': ['竹達彩奈'],
    'togenashi togeari': ['トゲナシトゲアリ'],
    'kocchi no kento': ['こっちのけんと'],
    'kashitaro ito': ['伊東歌詞太郎'],
    'anna tsurushima': ['鶴嶋乃愛'],
    'kujira': ['くじら'],
    'chogakusei': ['超学生'],
    'rokudenashi': ['ロクデナシ'],
    'mone kamishiraishi': ['上白石萌音'],
    'wanuka': ['和ぬか'],
    'meiyo densetsu': ['名誉伝説'],
    'koresawa': ['コレサワ'],
    'haku': ['珀'],
    'toshiki kondo': ['近藤利樹'],
    'yuika': ['『ユイカ』', 'ユイカ'],
    'watashi kobayashi': ['小林私'],
    'mulasaki ima': ['紫 今'],
    'masatoshi ono': ['小野正利'],
    'kousuke atari': ['中孝介'],
    'marina kawano': ['河野マリナ'],
    'rei yasuda': ['安田レイ'],
    'tomohisa sako': ['佐香智久'],
    'asuka okura': ['大倉明日香'],
    'rena uehara': ['上原れな'],
    'asami seto': ['瀬戸麻沙美'],
    'asami imai': ['今井麻美'],
    'yu takahashi': ['高橋優'],
    'koshi inaba': ['稲葉浩志'],
    'susumu hirasawa': ['平沢進'],
    'hideki saijo': ['西城秀樹'],
    'yoshifumi ushima': ['鵜島仁文'],
    'hitomi shimatani': ['島谷ひとみ'],
    'naomi tamura': ['田村直美'],
    'hikaru nishida': ['西田ひかる'],
    'takayoshi tanimoto': ['谷本貴義'],
    'aya ueto': ['上戸彩'],
    'arisa mizuki': ['観月ありさ'],
    'berryz koubou': ['Berryz工房'],
    'azusa tadokoro': ['田所あずさ'],
    'sumire morohoshi': ['諸星すみれ'],
    'yuka iguchi': ['井口裕香'],
    'yuiko ohara': ['大原ゆい子'],
    'momo asakura': ['麻倉もも'],
    'saeka uura': ['宇浦冴香'],
    'wednesday campanella': ['水曜日のカンパネラ'],
    'suiyoubi no campanella': ['水曜日のカンパネラ'],
    'kanoerana': ['カノエラナ'],
    'maki otsuki': ['大槻マキ'],
    'shoko nakagawa': ['中川翔子'],
    'yoko ishida': ['石田燿子'],
    'sachi tainaka': ['タイナカサチ'],
    'yui makino': ['牧野由依'],
    'maon kurosaki': ['黒崎真音'],
    'shiena nishizawa': ['西沢幸奏'],
    'suga shikao': ['スガシカオ'],
    'ayumi hamasaki': ['浜崎あゆみ'],
    'koda kumi': ['倖田來未'],
    'namie amuro': ['安室奈美恵'],
    'chihiro onitsuka': ['鬼束ちひろ'],
    'u-ka saegusa in db': ['三枝夕夏 IN db'],
    'stereopony': ['ステレオポニー'],
    'chatmonchy': ['チャットモンチー'],
    'home made kazoku': ['HOME MADE 家族'],
    'maximum the hormone': ['マキシマム ザ ホルモン'],
    'nightmare': ['NIGHTMARE', 'ナイトメア'],
    'frederic': ['フレデリック'],
    'takanori nishikawa': ['西川貴教', 'T.M.Revolution'],
    'masaaki endoh': ['遠藤正明'],
    'akira kushida': ['串田アキラ'],
    'yumi matsuzawa': ['松澤由美'],
    'hiroko moriguchi': ['森口博子'],
    'chihiro yonekura': ['米倉千尋'],
    'mari iijima': ['飯島真理'],
    'sakura tange': ['丹下桜'],
    'ritsuko okazaki': ['岡崎律子'],
    'akino arai': ['新居昭乃'],
    'chiaki ishikawa': ['石川智晶'],
    'yuuka nanri': ['南里侑香'],
    'kaori oda': ['織田かおり'],
    'aira yuuki': ['結城アイラ'],
    'aki misato': ['美郷あき'],
    'miyuki hashimoto': ['橋本みゆき'],
    'faylan': ['飛蘭'],
    'akiko shikata': ['志方あきこ'],
    'haruka shimotsuki': ['霜月はるか'],
    'mika nakashima': ['中島美嘉'],
    'ai otsuka': ['大塚愛'],
    'kaela kimura': ['木村カエラ'],
    'ayaka': ['絢香'],
    'mao abe': ['阿部真央'],
    'kana nishino': ['西野カナ'],
    'motohiro hata': ['秦 基博'],
    'sukima switch': ['スキマスイッチ'],
    'kobukuro': ['コブクロ'],
    'yuzu': ['ゆず'],
    'southern all stars': ['サザンオールスターズ'],
    'keisuke kuwata': ['桑田佳祐'],
    'masaharu fukuyama': ['福山雅治'],
    'koji tamaki': ['玉置浩二'],
    'tokyo jihen': ['東京事変'],
    'fujifabric': ['フジファブリック'],
    'straightener': ['ストレイテナー'],
    'negoto': ['ねごと'],
    'passepied': ['パスピエ'],
    'gesu no kiwami otome': ['ゲスの極み乙女'],
    'okazaki taiiku': ['岡崎体育'],
    'taiiku okazaki': ['岡崎体育'],
    'keina suda': ['須田景凪'],
    'natori': ['なとり'],
    'kiiro akiyama': ['秋山黄色'],
    'kiro akiyama': ['秋山黄色'],
    'yoh kamiyama': ['神山羊'],
    'masaki suda': ['菅田将暉'],
    'mayumi gojo': ['五條真由美'],
    'kanako miyamoto': ['宮本佳那子'],
    'aya ikeda': ['池田彩'],
    'mayu kudou': ['工藤真由'],
    'rie kitagawa': ['北川理恵'],
    'mikuni shimokawa': ['下川みくに'],
    'aya kamiki': ['上木彩矢'],
    'aiko kitahara': ['北原愛子'],
    'shiori takei': ['竹井詩織里'],
    'yumi shizukusa': ['滴草由実'],
    'keiko utoku': ['宇徳敬子'],
    'dempagumi.inc': ['でんぱ組.inc'],
    'natsuki hanae': ['花江夏樹'],
    'psychic lover': ['サイキックラバー'],
    'road of major': ['ロードオブメジャー'],
    'suzuko mimori': ['三森すずこ'],
    'yoshino nanjo': ['南條愛乃'],
    'tomoyo kurosawa': ['黒沢ともよ'],
    'konomi kohara': ['小原好美'],
    'aoi koga': ['古賀葵'],
    'airi suzuki': ['鈴木愛理'],
    'yui ishikawa': ['石川由依'],
    'kenichi suzumura': ['鈴村健一'],
    'hiroshi kamiya': ['神谷浩史'],
    'daisuke ono': ['小野大輔'],
    'junichi suwabe': ['諏訪部順一'],
    'kensho ono': ['小野賢章'],
    'miyu irino': ['入野自由'],
    'tetsuya kakihara': ['柿原徹也'],
    'shouta aoi': ['蒼井翔太'],
    'yuma uchida': ['内田雄馬'],
    'nobuhiko okamoto': ['岡本信彦'],
    'yuki kaji': ['梶裕貴'],
    'kaito ishikawa': ['石川界人'],
    'shunichi toki': ['土岐隼一'],
    'toshiki masuda': ['増田俊樹'],
    'soma saito': ['斉藤壮馬'],
    'wagakkiband': ['和楽器バンド'],
    'kaho nakamura': ['中村佳穂'],
    'eiichi ohtaki': ['大滝詠一'],
    'nobuyo oyama': ['大山のぶ代'],
    'kumiko osugi': ['大杉久美子'],
    'rimi natsukawa': ['夏川りみ'],
    'tetsuya takeda': ['武田鉄矢'],
    'yuko uno': ['宇野ゆう子'],
    'yumiko seki': ['関ゆみ子'],
    'marina watanabe': ['渡辺満里奈'],
    'kazuo kumakura': ['熊倉一雄'],
    'kiyoshi hikawa': ['氷川きよし'],
    'kayo ishu': ['伊集加代子'],
    'yasuyuki okamura': ['岡村靖幸'],
    'mariko tone': ['刀根麻理子'],
    'kanako narikiyo': ['成清加奈子'],
    'masanori ikeda': ['池田政典'],
    'kanako wada': ['和田加奈子'],
    'hideyuki nagashima': ['長島秀幸'],
    'kiyonori matsuo': ['松尾清憲'],
    'anzen chitai': ['安全地帯'],
    'yoshie hayasaka': ['早坂好恵'],
    'yoshimi iwasaki': ['岩崎良美'],
    'isao bitou': ['尾藤イサオ'],
    'tokiko kato': ['加藤登紀子'],
    'azumi inoue': ['井上あずみ'],
    'etsuko yakushimaru': ['やくしまるえつこ'],
    'mai fukuda': ['福田舞'],
    'masayoshi yamazaki': ['山崎まさよし'],
    'rekishi': ['レキシ'],
    'akihisa kondou': ['近藤晃央'],
    'kenichi kurosawa': ['黒沢健一'],
    'you izumi': ['和泉容'],
    'aya kagami': ['加賀美あや'],
    'shunichi miyamoto': ['宮本駿一'],
    'hitomi takahashi': ['高橋瞳'],
    'shizuka kudo': ['工藤静香'],
    'kou shibasaki': ['柴咲コウ'],
    'kazuyoshi saito': ['斉藤和義'],
    'hiroomi tosaka': ['HIROOMI TOSAKA', 'ØMI'],
    'vickeblanka': ['ビッケブランカ'],
    'nanawo akari': ['ナナヲアカリ']
  };

  function enqueueRequest(fn) {
    const run = queueTail.then(function () {
      const now = Date.now();
      const waitMs = Math.max(0, 300 - (now - lastRequestAt));
      return new Promise(function (resolve) {
        global.setTimeout(resolve, waitMs);
      }).then(function () {
        lastRequestAt = Date.now();
        return fn();
      });
    });

    queueTail = run.catch(function () {});
    return run;
  }

  function jsonpRequest(baseUrl, callbackParam, timeoutMs) {
    const waitLimit = timeoutMs || 8500;
    return new Promise(function (resolve, reject) {
      const cbName = '__aniQuizJsonp_' + ++jsonpCounter + '_' + Date.now();
      const separator = baseUrl.indexOf('?') === -1 ? '?' : '&';
      const fullUrl = baseUrl + separator + encodeURIComponent(callbackParam || 'callback') + '=' + cbName;

      const script = global.document.createElement('script');
      script.async = true;
      script.src = fullUrl;

      let settled = false;
      let timerId = null;

      function cleanup() {
        if (timerId !== null) {
          global.clearTimeout(timerId);
          timerId = null;
        }
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
        // Replace with no-op so late arriving responses never throw ReferenceError
        global[cbName] = function () {};
        global.setTimeout(function () {
          try {
            delete global[cbName];
          } catch (_err) {
            global[cbName] = undefined;
          }
        }, 12000);
      }

      global[cbName] = function (data) {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(data);
      };

      script.onerror = function () {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP script load error'));
      };

      timerId = global.setTimeout(function () {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP request timed out'));
      }, waitLimit);

      (global.document.head || global.document.body).appendChild(script);
    });
  }

  const DIACRITIC_MAP = {
    'á': 'a', 'à': 'a', 'â': 'a', 'ä': 'a', 'ã': 'a', 'å': 'a',
    'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e',
    'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i',
    'ó': 'o', 'ò': 'o', 'ô': 'o', 'ö': 'o', 'õ': 'o', 'ø': 'o',
    'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u',
    'ñ': 'n', 'ç': 'c', 'ý': 'y', 'ÿ': 'y'
  };

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFKC')
      .replace(/[áàâäãåéèêëíìîïóòôöõøúùûüñçýÿ]/g, function (ch) {
        return DIACRITIC_MAP[ch] || ch;
      })
      .trim();
  }

  function upgradeItunesArtwork(url) {
    if (!url) return '';
    return String(url).replace(/\/\d+x\d+bb\./, '/300x300bb.');
  }

  function escapeRegExp(str) {
    return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function hasJapaneseChars(str) {
    return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf\uff66-\uff9f]/.test(String(str || ''));
  }

  function stripEditionSuffix(str) {
    return String(str || '')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\[[^\]]*\]/g, ' ')
      .replace(/【[^】]*】/g, ' ')
      .replace(/（[^）]*）/g, ' ')
      .replace(/\s+-\s*(?:tv|short|movie|full|game|remaster|single|album|ver\.?|version|edit|size).*$/i, ' ')
      .replace(/～[^～]*～/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeTokensText(str) {
    return normalizeText(str)
      .replace(/['’`]/g, '')
      .replace(/[-_\/.,!?():[\]{}~～・☆★♪&+"“”<>|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenMatches(haystackNorm, tokenNorm) {
    if (!haystackNorm || !tokenNorm) return false;
    if (hasJapaneseChars(tokenNorm)) {
      if (tokenNorm.length >= 2) {
        return haystackNorm.indexOf(tokenNorm) !== -1;
      }
      return haystackNorm === tokenNorm;
    }

    const cleanHay = normalizeTokensText(haystackNorm);
    const cleanTok = normalizeTokensText(tokenNorm);
    if (!cleanHay || !cleanTok) {
      return haystackNorm === tokenNorm;
    }

    if (cleanHay === cleanTok) return true;

    const compactHay = cleanHay.replace(/\s+/g, '');
    const compactTok = cleanTok.replace(/\s+/g, '');
    if (compactTok.length >= 2 && compactHay === compactTok) {
      return true;
    }

    const boundaryRegex = new RegExp('(?:^|\\s)' + escapeRegExp(cleanTok) + '(?:$|\\s)');
    return boundaryRegex.test(cleanHay);
  }

  function addUniqueNorm(list, seen, raw) {
    const val = normalizeText(raw);
    if (val && !seen.has(val)) {
      seen.add(val);
      list.push(val);
    }
  }

  function expandArtistTokens(songMeta) {
    const list = [];
    const seen = new Set();
    const seeds = [];

    if (Array.isArray(songMeta.matchArtist)) {
      for (let i = 0; i < songMeta.matchArtist.length; i++) {
        seeds.push(songMeta.matchArtist[i]);
      }
    }
    if (songMeta.artist) {
      seeds.push(songMeta.artist);
    }

    for (let i = 0; i < seeds.length; i++) {
      const base = normalizeText(seeds[i]);
      if (!base) continue;
      addUniqueNorm(list, seen, base);

      const aliases = ARTIST_JP_ALIASES[base];
      if (aliases) {
        for (let j = 0; j < aliases.length; j++) {
          addUniqueNorm(list, seen, aliases[j]);
        }
      }

      const parts = base.split(/\s*(?:\/|&|,|×|\bfeat\.?\b|\bft\.?\b|\bwith\b)\s*/i);
      for (let p = 0; p < parts.length; p++) {
        const part = normalizeText(parts[p]);
        if (part.length >= 2) {
          addUniqueNorm(list, seen, part);
          const partAliases = ARTIST_JP_ALIASES[part];
          if (partAliases) {
            for (let k = 0; k < partAliases.length; k++) {
              addUniqueNorm(list, seen, partAliases[k]);
            }
          }
        }
      }
    }

    return list;
  }

  function expandTitleTokens(songMeta) {
    const list = [];
    const seen = new Set();

    if (Array.isArray(songMeta.matchTitle)) {
      for (let i = 0; i < songMeta.matchTitle.length; i++) {
        addUniqueNorm(list, seen, songMeta.matchTitle[i]);
        addUniqueNorm(list, seen, stripEditionSuffix(songMeta.matchTitle[i]));
      }
    }
    addUniqueNorm(list, seen, songMeta.songTitle);
    addUniqueNorm(list, seen, stripEditionSuffix(songMeta.songTitle));
    addUniqueNorm(list, seen, songMeta.songTitleJp);
    addUniqueNorm(list, seen, stripEditionSuffix(songMeta.songTitleJp));

    return list;
  }

  function getPrimaryJapaneseArtist(songMeta) {
    const artistNorm = normalizeText(songMeta && songMeta.artist);
    if (!artistNorm) return '';
    if (ARTIST_JP_ALIASES[artistNorm] && ARTIST_JP_ALIASES[artistNorm].length > 0) {
      return ARTIST_JP_ALIASES[artistNorm][0];
    }
    const parts = artistNorm.split(/\s*(?:\/|&|,|×|\bfeat\.?\b|\bft\.?\b|\bwith\b)\s*/i);
    for (let i = 0; i < parts.length; i++) {
      const part = normalizeText(parts[i]);
      if (part && ARTIST_JP_ALIASES[part] && ARTIST_JP_ALIASES[part].length > 0) {
        return ARTIST_JP_ALIASES[part][0];
      }
    }
    return '';
  }

  function scoreCandidate(candidate, songMeta) {
    if (!candidate || !candidate.previewUrl) return -Infinity;

    const trackNorm = normalizeText(candidate.trackName);
    const trackBaseNorm = normalizeText(stripEditionSuffix(candidate.trackName));
    const artistNorm = normalizeText(candidate.artistName);
    const combined = trackNorm + ' ' + artistNorm;

    const metaCombined = normalizeText(
      [songMeta.songTitle, songMeta.songTitleJp, songMeta.artist, songMeta.type].join(' ')
    );

    let penalty = 0;
    for (let i = 0; i < BAD_TERMS.length; i++) {
      const term = BAD_TERMS[i];
      if (combined.indexOf(term) !== -1 && metaCombined.indexOf(term) === -1) {
        penalty -= 100;
      }
    }

    const expectedArtists = expandArtistTokens(songMeta);
    let artistMatched = false;
    for (let i = 0; i < expectedArtists.length; i++) {
      if (tokenMatches(artistNorm, expectedArtists[i])) {
        artistMatched = true;
        break;
      }
    }

    const expectedTitles = expandTitleTokens(songMeta);
    let titleMatched = false;
    let exactTitle = false;
    let matchedJpTitleLen = 0;
    const trackBaseClean = normalizeTokensText(trackBaseNorm);
    const trackRawClean = normalizeTokensText(trackNorm);

    for (let i = 0; i < expectedTitles.length; i++) {
      const tok = expectedTitles[i];
      if (tokenMatches(trackNorm, tok) || tokenMatches(trackBaseNorm, tok)) {
        titleMatched = true;
        const tokClean = normalizeTokensText(tok);
        if (tokClean && (trackBaseClean === tokClean || trackRawClean === tokClean || trackBaseNorm === tok || trackNorm === tok)) {
          exactTitle = true;
        }
        if (hasJapaneseChars(tok)) {
          const jpLen = tok.replace(/\s+/g, '').length;
          if (jpLen > matchedJpTitleLen) {
            matchedJpTitleLen = jpLen;
          }
        }
      }
    }

    const isItunesJp = String(candidate.source || '').indexOf('iTunes JP') !== -1;
    const isFullLength =
      trackNorm.indexOf('tv size') === -1 &&
      trackNorm.indexOf('short ver') === -1 &&
      trackNorm.indexOf('tv edit') === -1 &&
      trackNorm.indexOf('movie edit') === -1;

    let score = penalty;

    if (artistMatched && titleMatched) {
      score += 100;
      if (exactTitle) score += 20;
      if (isItunesJp) score += 8;
      if (isFullLength) score += 6;
      if (matchedJpTitleLen >= 2) score += 5;
      return score;
    }

    if (!artistMatched && titleMatched) {
      if (isItunesJp && exactTitle && matchedJpTitleLen >= 4) {
        return penalty + 75 + (isFullLength ? 4 : 0);
      }
      return penalty - 30;
    }

    if (artistMatched && !titleMatched) {
      return penalty - 20;
    }

    return penalty - 150;
  }

  function normalizeItunesItems(items, sourceLabel) {
    if (!Array.isArray(items)) return [];
    return items
      .filter(function (item) {
        return item && item.previewUrl;
      })
      .map(function (item) {
        return {
          previewUrl: item.previewUrl,
          artworkUrl: upgradeItunesArtwork(item.artworkUrl100 || item.artworkUrl60 || ''),
          trackName: item.trackName || '',
          artistName: item.artistName || '',
          storeUrl: item.trackViewUrl || item.collectionViewUrl || '',
          source: sourceLabel
        };
      });
  }

  function normalizeDeezerItems(items) {
    if (!Array.isArray(items)) return [];
    return items
      .filter(function (item) {
        return item && item.preview;
      })
      .map(function (item) {
        return {
          previewUrl: item.preview,
          artworkUrl: (item.album && (item.album.cover_medium || item.album.cover_big || item.album.cover)) || '',
          trackName: item.title || '',
          artistName: (item.artist && item.artist.name) || '',
          storeUrl: item.link || '',
          source: 'Deezer'
        };
      });
  }

  function pickBestFromList(candidates, songMeta) {
    let best = null;
    let bestScore = -Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const s = scoreCandidate(candidates[i], songMeta);
      if (s > bestScore) {
        bestScore = s;
        best = candidates[i];
      }
    }
    return { candidate: best, score: bestScore };
  }

  async function queryProvider(provider, songMeta, queryOverride) {
    if (provider === 'itunes-lookup-th' || provider === 'itunes-lookup') {
      const trackId = String(queryOverride || (songMeta && songMeta.itunesTrackId) || '').trim();
      if (!trackId) return [];
      const isThLookup = provider === 'itunes-lookup-th';
      const url =
        'https://itunes.apple.com/lookup?id=' +
        encodeURIComponent(trackId) +
        (isThLookup ? '&country=TH' : '');
      const data = await enqueueRequest(function () {
        return jsonpRequest(url, 'callback', 8500);
      });
      return normalizeItunesItems(data && data.results, isThLookup ? 'iTunes TH' : 'iTunes Global');
    }

    const rawTerm = queryOverride || songMeta.searchQuery || (songMeta.artist + ' ' + songMeta.songTitle);
    const q = encodeURIComponent(String(rawTerm || '').trim());
    if (!q) return [];

    const itunesCountries = {
      'itunes-jp': { code: 'JP', label: 'iTunes JP' },
      'itunes-us': { code: 'US', label: 'iTunes US' },
      'itunes-th': { code: 'TH', label: 'iTunes TH' }
    };
    if (itunesCountries[provider]) {
      const cfg = itunesCountries[provider];
      const url =
        'https://itunes.apple.com/search?term=' +
        q +
        '&media=music&entity=song&limit=15&country=' +
        cfg.code;
      const data = await enqueueRequest(function () {
        return jsonpRequest(url, 'callback', 8500);
      });
      return normalizeItunesItems(data && data.results, cfg.label);
    }

    if (provider === 'deezer') {
      const url = 'https://api.deezer.com/search?q=' + q + '&limit=15&output=jsonp';
      const data = await enqueueRequest(function () {
        return jsonpRequest(url, 'callback', 8500);
      });
      return normalizeDeezerItems(data && data.data);
    }

    return [];
  }

  function buildSearchPlan(songMeta) {
    const plan = [];
    const seen = new Set();

    function addStep(provider, term) {
      const clean = String(term || '').replace(/\s+/g, ' ').trim();
      if (!clean) return;
      const key = provider + '|' + clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        plan.push({ provider: provider, term: clean });
      }
    }

    const titleEn = stripEditionSuffix(songMeta.songTitle || '');
    const titleJp = String(songMeta.songTitleJp || '').trim();
    const artistEn = String(songMeta.artist || '').trim();
    const artistJp = getPrimaryJapaneseArtist(songMeta);
    const defaultQuery = String(songMeta.searchQuery || (artistEn + ' ' + titleEn)).trim();
    const isThaiCatalog = String(songMeta.itunesCountry || '').toLowerCase() === 'th';

    if (isThaiCatalog) {
      addStep('itunes-th', defaultQuery);
      if (artistEn && titleEn) {
        addStep('itunes-th', artistEn + ' ' + titleEn);
      }
    }

    if (titleJp) {
      addStep('itunes-jp', titleJp + ' ' + (artistJp || artistEn));
    }

    addStep('itunes-jp', defaultQuery);

    if (titleJp) {
      addStep('itunes-jp', titleJp);
    }

    addStep('itunes-us', defaultQuery);
    if (isThaiCatalog && titleEn) {
      addStep('itunes-th', titleEn);
    }
    addStep('deezer', defaultQuery);

    return plan;
  }

  async function fetchSongPreview(songMeta) {
    if (!songMeta || !songMeta.id) {
      throw new Error('Invalid song metadata');
    }

    if (cache.has(songMeta.id)) {
      return cache.get(songMeta.id);
    }

    if (inFlight.has(songMeta.id)) {
      return inFlight.get(songMeta.id);
    }

    const promise = (async function () {
      let lastErr = null;

      if (songMeta.itunesTrackId) {
        const isThai = String(songMeta.itunesCountry || '').toLowerCase() === 'th';
        const lookupProviders = isThai
          ? ['itunes-lookup-th', 'itunes-lookup']
          : ['itunes-lookup', 'itunes-lookup-th'];
        for (let k = 0; k < lookupProviders.length; k++) {
          try {
            const exactMatches = await queryProvider(
              lookupProviders[k],
              songMeta,
              String(songMeta.itunesTrackId)
            );
            if (exactMatches.length > 0 && exactMatches[0].previewUrl) {
              cache.set(songMeta.id, exactMatches[0]);
              lastWorkingProvider = exactMatches[0].source;
              return exactMatches[0];
            }
          } catch (err) {
            lastErr = err;
          }
        }
      }

      const plan = buildSearchPlan(songMeta);
      let fallbackBest = null;
      let fallbackBestScore = -Infinity;

      for (let i = 0; i < plan.length; i++) {
        const step = plan[i];
        try {
          const candidates = await queryProvider(step.provider, songMeta, step.term);
          if (candidates.length > 0) {
            const evaluated = pickBestFromList(candidates, songMeta);
            if (evaluated.candidate && evaluated.score >= 95) {
              cache.set(songMeta.id, evaluated.candidate);
              lastWorkingProvider = evaluated.candidate.source;
              return evaluated.candidate;
            }
            if (evaluated.candidate && evaluated.score > fallbackBestScore) {
              fallbackBest = evaluated.candidate;
              fallbackBestScore = evaluated.score;
            }
          }
        } catch (err) {
          lastErr = err;
        }
      }

      if (fallbackBest && fallbackBest.previewUrl && fallbackBestScore >= 70) {
        cache.set(songMeta.id, fallbackBest);
        lastWorkingProvider = fallbackBest.source;
        return fallbackBest;
      }

      lastWorkingProvider = 'offline';
      throw lastErr || new Error('No verified 30s audio preview found for ' + songMeta.songTitle);
    })();

    inFlight.set(songMeta.id, promise);

    try {
      return await promise;
    } finally {
      inFlight.delete(songMeta.id);
    }
  }

  function prefetchSong(songMeta) {
    if (!songMeta || !songMeta.id || cache.has(songMeta.id) || inFlight.has(songMeta.id)) {
      return;
    }
    fetchSongPreview(songMeta).catch(function () {});
  }

  function getCachedPreview(songId) {
    return cache.get(songId) || null;
  }

  function getProviderStatus() {
    return lastWorkingProvider;
  }

  // ==================== ANIME POSTER ENGINE ====================
  const POSTER_STORAGE_KEY = 'aniquiz_anime_posters_v2';
  const posterCache = new Map();
  const posterInFlight = new Map();
  const preloadedUrls = new Set();
  let posterQueueTail = Promise.resolve();
  let lastPosterRequestAt = 0;
  let anilistBlockedUntil = 0;
  let persistTimerId = null;

  (function hydratePosterCache() {
    try {
      const raw = global.localStorage.getItem(POSTER_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.keys(parsed).forEach(function (k) {
          const item = parsed[k];
          if (item && item.url) {
            posterCache.set(k, { url: String(item.url), color: item.color ? String(item.color) : '' });
          }
        });
      }
    } catch (_err) {
      // ignore storage errors
    }
  })();

  function preloadImage(url) {
    if (!url || typeof url !== 'string' || typeof global.Image !== 'function') return;
    if (preloadedUrls.has(url)) return;
    if (preloadedUrls.size > 800) {
      preloadedUrls.clear();
    }
    preloadedUrls.add(url);
    try {
      const img = new global.Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.src = url;
    } catch (_err) {
      // ignore preload failures
    }
  }

  function persistPosterCache() {
    if (persistTimerId !== null) {
      global.clearTimeout(persistTimerId);
      persistTimerId = null;
    }
    try {
      const entries = Array.from(posterCache.entries());
      const trimmed = entries.length > 1500 ? entries.slice(entries.length - 1500) : entries;
      const obj = {};
      for (let i = 0; i < trimmed.length; i++) {
        obj[trimmed[i][0]] = trimmed[i][1];
      }
      global.localStorage.setItem(POSTER_STORAGE_KEY, JSON.stringify(obj));
    } catch (_err) {
      // ignore storage quota errors
    }
  }

  function schedulePersistPosterCache() {
    if (persistTimerId !== null) return;
    persistTimerId = global.setTimeout(persistPosterCache, 600);
  }

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', persistPosterCache);
  }

  function cleanAnimeTitleForSearch(animeEn) {
    return String(animeEn || '')
      .replace(/:\s*[^:]*\bArc\b/gi, '')
      .replace(/:\s*(?:The Final Season|The Final Chapters|The Final|Final Series|Second Season|Third Season|Fourth Season|To The Top|Hidden Inventory|Entertainment District|Swordsmith Village|Mugen Train|Hashira Training|Shibuya Incident|Battle Tendency|Stardust Crusaders|Diamond Is Unbreakable|Golden Wind|Stone Ocean|Thousand-Year Blood War|War of Underworld|Christmas Showdown|Ultra Romantic|-Ultra Romantic-|-Starting Life in Another World-|-My Ordinary Life-)\b/gi, '')
      .replace(/\b(?:2nd|3rd|4th|5th)\s+Season\b/gi, '')
      .replace(/\b(?:Season|Part|Cour)\s*\d+\b/gi, '')
      .replace(/\s*\(\d{4}\)/g, '')
      .replace(/\s*[∬]/g, '')
      .replace(/\s+(?:II|III|IV)\s*$/g, '')
      .replace(/\s+S\d+\s*$/i, '')
      .replace(/[:\-–]+\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function savePosterToCache(animeEn, posterObj) {
    const key = normalizeText(animeEn);
    if (!key || !posterObj || !posterObj.url) return;
    const entry = {
      url: String(posterObj.url),
      color: posterObj.color ? String(posterObj.color) : ''
    };
    posterCache.set(key, entry);

    const cleanedKey = normalizeText(cleanAnimeTitleForSearch(animeEn));
    if (cleanedKey && cleanedKey !== key && !posterCache.has(cleanedKey)) {
      posterCache.set(cleanedKey, entry);
    }

    schedulePersistPosterCache();
  }

  function getCachedAnimePoster(animeEn) {
    const key = normalizeText(animeEn);
    if (!key) return null;
    if (posterCache.has(key)) {
      return posterCache.get(key);
    }
    const cleanedKey = normalizeText(cleanAnimeTitleForSearch(animeEn));
    if (cleanedKey && cleanedKey !== key && posterCache.has(cleanedKey)) {
      return posterCache.get(cleanedKey);
    }
    return null;
  }

  function primePosterCache(animeEn, posterObj) {
    if (!animeEn || !posterObj || !posterObj.url) return;
    savePosterToCache(animeEn, posterObj);
    preloadImage(posterObj.url);
  }

  function enqueuePosterRequest(fn) {
    const run = posterQueueTail.then(function () {
      const now = Date.now();
      const waitMs = Math.max(0, 240 - (now - lastPosterRequestAt));
      return new Promise(function (resolve) {
        global.setTimeout(resolve, waitMs);
      }).then(function () {
        lastPosterRequestAt = Date.now();
        return fn();
      });
    });

    posterQueueTail = run.catch(function () {});
    return run;
  }

  async function fetchJsonWithTimeout(url, options, timeoutMs) {
    const limit = timeoutMs || 5000;
    const hasAbort = typeof global.AbortController === 'function';
    const controller = hasAbort ? new global.AbortController() : null;
    const timerId = controller
      ? global.setTimeout(function () {
          controller.abort();
        }, limit)
      : null;

    try {
      const fetchOpts = Object.assign(
        {
          mode: 'cors',
          credentials: 'omit'
        },
        options || {},
        controller ? { signal: controller.signal } : {}
      );
      const res = await global.fetch(url, fetchOpts);
      if (res.status === 429) {
        const err = new Error('HTTP 429 rate limited');
        err.status = 429;
        throw err;
      }
      if (!res.ok) {
        const err = new Error('HTTP ' + res.status);
        err.status = res.status;
        throw err;
      }
      return await res.json();
    } finally {
      if (timerId !== null) {
        global.clearTimeout(timerId);
      }
    }
  }

  function raceFirstHit(promises) {
    if (!Array.isArray(promises) || promises.length === 0) {
      return Promise.resolve(null);
    }
    return new Promise(function (resolve) {
      let pending = promises.length;
      let done = false;
      function finishOne(hit) {
        if (done) return;
        if (hit && hit.url) {
          done = true;
          resolve(hit);
          return;
        }
        pending -= 1;
        if (pending <= 0) {
          done = true;
          resolve(null);
        }
      }
      for (let i = 0; i < promises.length; i++) {
        Promise.resolve(promises[i]).then(finishOne, function () {
          finishOne(null);
        });
      }
    });
  }

  async function queryAniListChunk(queries, queryToNames, results) {
    const varDecls = [];
    const fields = [];
    const variables = {};

    for (let i = 0; i < queries.length; i++) {
      varDecls.push('$q' + i + ': String');
      fields.push(
        'a' +
          i +
          ': Page(page: 1, perPage: 1) { media(search: $q' +
          i +
          ', type: ANIME, sort: SEARCH_MATCH) { coverImage { large medium extraLarge color } } }'
      );
      variables['q' + i] = queries[i];
    }

    const query = 'query (' + varDecls.join(', ') + ') { ' + fields.join(' ') + ' }';

    try {
      const json = await fetchJsonWithTimeout(
        'https://graphql.anilist.co',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({ query: query, variables: variables })
        },
        4500
      );

      const data = json && json.data;
      if (data && typeof data === 'object') {
        for (let i = 0; i < queries.length; i++) {
          const pageObj = data['a' + i];
          const mediaList = pageObj && Array.isArray(pageObj.media) ? pageObj.media : [];
          const media = mediaList[0];
          const cover = media && media.coverImage;
          const url = cover && (cover.large || cover.medium || cover.extraLarge);
          if (url) {
            const posterObj = { url: url, color: cover.color || '' };
            const mappedNames = queryToNames.get(queries[i]) || [queries[i]];
            for (let j = 0; j < mappedNames.length; j++) {
              savePosterToCache(mappedNames[j], posterObj);
              results.set(mappedNames[j], posterObj);
            }
          }
        }
      }
    } catch (_err) {
      // Back off AniList for 45s on CORS/429/network failures (never triggered on empty Page results)
      anilistBlockedUntil = Date.now() + 45000;
    }
  }

  async function queryAniListBatch(names) {
    const results = new Map();
    if (!names.length || Date.now() < anilistBlockedUntil) {
      return results;
    }

    const queryToNames = new Map();
    const uniqueQueries = [];

    for (let i = 0; i < names.length; i++) {
      const origName = names[i];
      const qStr = cleanAnimeTitleForSearch(origName) || origName;
      if (!qStr) continue;
      if (!queryToNames.has(qStr)) {
        queryToNames.set(qStr, []);
        uniqueQueries.push(qStr);
      }
      queryToNames.get(qStr).push(origName);
    }

    const CHUNK_SIZE = 12;
    const chunks = [];
    for (let i = 0; i < uniqueQueries.length; i += CHUNK_SIZE) {
      chunks.push(uniqueQueries.slice(i, i + CHUNK_SIZE));
    }

    await Promise.all(
      chunks.map(function (chunk) {
        return queryAniListChunk(chunk, queryToNames, results);
      })
    );

    return results;
  }

  async function queryJikanSingle(searchTerm) {
    const url =
      'https://api.jikan.moe/v4/anime?q=' +
      encodeURIComponent(searchTerm) +
      '&limit=1&sfw=true';

    const json = await enqueuePosterRequest(function () {
      return fetchJsonWithTimeout(url, { method: 'GET' }, 3800);
    });

    const first = json && Array.isArray(json.data) && json.data[0];
    const imgs = first && first.images;
    const imgUrl =
      (imgs && imgs.webp && (imgs.webp.image_url || imgs.webp.large_image_url || imgs.webp.small_image_url)) ||
      (imgs && imgs.jpg && (imgs.jpg.image_url || imgs.jpg.large_image_url || imgs.jpg.small_image_url)) ||
      '';

    return imgUrl ? { url: imgUrl, color: '' } : null;
  }

  async function queryKitsuSingle(searchTerm) {
    const url =
      'https://kitsu.io/api/edge/anime?filter[text]=' +
      encodeURIComponent(searchTerm) +
      '&page[limit]=1';

    const json = await fetchJsonWithTimeout(url, { method: 'GET' }, 3800);
    const first = json && Array.isArray(json.data) && json.data[0];
    const posterImg = first && first.attributes && first.attributes.posterImage;
    const imgUrl =
      (posterImg && (posterImg.small || posterImg.medium || posterImg.tiny || posterImg.large)) || '';

    return imgUrl ? { url: imgUrl, color: '' } : null;
  }

  async function resolvePosterViaRestFallback(animeEn) {
    const key = normalizeText(animeEn);
    if (!key) return null;

    const cached = getCachedAnimePoster(animeEn);
    if (cached) return cached;

    if (posterInFlight.has(key)) {
      return posterInFlight.get(key);
    }

    const promise = (async function () {
      const cleaned = cleanAnimeTitleForSearch(animeEn);
      const primaryQuery = cleaned || animeEn;

      // Race Kitsu + Jikan in parallel on primary cleaned query
      let hit = await raceFirstHit([queryKitsuSingle(primaryQuery), queryJikanSingle(primaryQuery)]);

      // Fallback race with raw title only if cleaned query missed and differed
      if (!hit && animeEn !== primaryQuery) {
        hit = await raceFirstHit([queryKitsuSingle(animeEn), queryJikanSingle(animeEn)]);
      }

      if (hit && hit.url) {
        savePosterToCache(animeEn, hit);
        return hit;
      }

      return null;
    })();

    posterInFlight.set(key, promise);
    try {
      return await promise;
    } finally {
      posterInFlight.delete(key);
    }
  }

  async function fetchAnimePoster(animeEn) {
    if (!animeEn) return null;
    const cached = getCachedAnimePoster(animeEn);
    if (cached) return cached;

    const batch = await queryAniListBatch([animeEn]);
    if (batch.has(animeEn)) {
      return batch.get(animeEn);
    }

    return resolvePosterViaRestFallback(animeEn);
  }

  async function fetchAnimePosters(animeNames, onEachResolved) {
    if (!Array.isArray(animeNames) || animeNames.length === 0) return new Map();

    const uniqueNames = [];
    const seenKeys = new Set();
    const resultMap = new Map();

    for (let i = 0; i < animeNames.length; i++) {
      const name = String(animeNames[i] || '').trim();
      const key = normalizeText(name);
      if (!name || !key || seenKeys.has(key)) continue;
      seenKeys.add(key);

      const cached = getCachedAnimePoster(name);
      if (cached) {
        resultMap.set(name, cached);
        if (typeof onEachResolved === 'function') {
          onEachResolved(name, cached);
        }
      } else {
        uniqueNames.push(name);
      }
    }

    if (uniqueNames.length === 0) {
      return resultMap;
    }

    // Tier 1: Batched AniList GraphQL via Page(page: 1, perPage: 1) (immune to 404 batch-poisoning)
    const aniHits = await queryAniListBatch(uniqueNames);
    const remaining = [];
    for (let i = 0; i < uniqueNames.length; i++) {
      const name = uniqueNames[i];
      if (aniHits.has(name)) {
        const hit = aniHits.get(name);
        resultMap.set(name, hit);
        if (typeof onEachResolved === 'function') {
          onEachResolved(name, hit);
        }
      } else {
        remaining.push(name);
      }
    }

    // Tier 2 & 3: Parallel Kitsu/Jikan race for any remaining misses
    if (remaining.length > 0) {
      await Promise.all(
        remaining.map(async function (name) {
          const hit = await resolvePosterViaRestFallback(name);
          if (hit) {
            resultMap.set(name, hit);
            if (typeof onEachResolved === 'function') {
              onEachResolved(name, hit);
            }
          }
        })
      );
    }

    return resultMap;
  }

  function prefetchAnimePosters(animeNames) {
    if (!Array.isArray(animeNames) || animeNames.length === 0) return;

    const uncached = [];
    const seenKeys = new Set();

    for (let i = 0; i < animeNames.length; i++) {
      const name = String(animeNames[i] || '').trim();
      const key = normalizeText(name);
      if (!name || !key || seenKeys.has(key)) continue;
      seenKeys.add(key);

      const cached = getCachedAnimePoster(name);
      if (cached && cached.url) {
        preloadImage(cached.url);
      } else if (uncached.length < 12) {
        uncached.push(name);
      }
    }

    if (uncached.length === 0) return;

    fetchAnimePosters(uncached, function (_name, hit) {
      if (hit && hit.url) {
        preloadImage(hit.url);
      }
    }).catch(function () {});
  }

  AniQuiz.API = {
    jsonpRequest: jsonpRequest,
    scoreCandidate: scoreCandidate,
    fetchSongPreview: fetchSongPreview,
    prefetchSong: prefetchSong,
    getCachedPreview: getCachedPreview,
    getProviderStatus: getProviderStatus,
    getCachedAnimePoster: getCachedAnimePoster,
    fetchAnimePoster: fetchAnimePoster,
    fetchAnimePosters: fetchAnimePosters,
    preloadImage: preloadImage,
    primePosterCache: primePosterCache,
    prefetchAnimePosters: prefetchAnimePosters
  };
})(window);
