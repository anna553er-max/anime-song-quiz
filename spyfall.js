(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});
  const DATA = AniQuiz.SPYFALL_DATA || {
    PACKS: [],
    LOCATIONS: [],
    SERIES: [],
    CHARACTERS: [],
    PROMPT_CARDS: []
  };
  const SFX = AniQuiz.SFX || {
    playClick: function () {},
    playCorrect: function () {},
    playWrong: function () {},
    playTick: function () {},
    playRoundOver: function () {}
  };
  const API = AniQuiz.API;
  const Online = AniQuiz.Online;
  const doc = global.document;

  const STORAGE_KEYS = {
    PLAYER_NAME: 'anibeat_sf_name',
    PASS_NAMES: 'anibeat_sf_pass_names'
  };

  function el(id) {
    return doc.getElementById(id);
  }

  const dom = {
    btnModeSpyfall: el('btn-mode-spyfall'),
    screenSpyfall: el('screen-spyfall'),

    // Hub
    viewHub: el('sf-view-hub'),
    btnExitLobby: el('sf-btn-exit-lobby'),
    btnOpenPass: el('sf-btn-open-pass'),
    btnOpenOnline: el('sf-btn-open-online'),

    // Pass Setup
    viewPassSetup: el('sf-view-pass-setup'),
    btnPassBack: el('sf-btn-pass-back'),
    passVariantGroup: el('sf-pass-variant-group'),
    passPackWrap: el('sf-pass-pack-wrap'),
    passPackGroup: el('sf-pass-pack-group'),
    passSoundCatWrap: el('sf-pass-sound-cat-wrap'),
    passSoundCatGroup: el('sf-pass-sound-cat-group'),
    passSpyCountGroup: el('sf-pass-spy-count-group'),
    passDurationGroup: el('sf-pass-duration-group'),
    passUndercover: el('sf-pass-undercover'),
    passJester: el('sf-pass-jester'),
    passCountGroup: el('sf-pass-count-group'),
    passPlayerInputs: el('sf-pass-player-inputs'),
    passError: el('sf-pass-error'),
    btnPassStart: el('sf-btn-pass-start'),

    // Pass Deal
    viewPassDeal: el('sf-view-pass-deal'),
    dealProgress: el('sf-deal-progress'),
    dealPlayerName: el('sf-deal-player-name'),
    dealCard: el('sf-deal-card'),
    dealCover: el('sf-deal-cover'),
    dealCoverHint: el('sf-deal-cover-hint'),
    dealReveal: el('sf-deal-reveal'),
    dealRoleBadge: el('sf-deal-role-badge'),
    dealTitle: el('sf-deal-title'),
    dealSubtitle: el('sf-deal-subtitle'),
    dealRoleDesc: el('sf-deal-role-desc'),
    dealAudioBox: el('sf-deal-audio-box'),
    btnDealAudioPlay: el('sf-btn-deal-audio-play'),
    btnDealTitlePeek: el('sf-btn-deal-title-peek'),
    dealAudioProgress: el('sf-deal-audio-progress'),
    dealAudioTime: el('sf-deal-audio-time'),
    dealSongHint: el('sf-deal-song-hint'),
    btnDealToggle: el('sf-btn-deal-toggle'),
    btnDealNext: el('sf-btn-deal-next'),
    btnDealCancel: el('sf-btn-deal-cancel'),

    // Online Entry
    viewOnlineEntry: el('sf-view-online-entry'),
    btnOnlineEntryBack: el('sf-btn-online-entry-back'),
    inputOnlineName: el('sf-input-online-name'),
    btnOnlineCreate: el('sf-btn-online-create'),
    inputOnlineCode: el('sf-input-online-code'),
    btnOnlineJoin: el('sf-btn-online-join'),
    onlineEntryError: el('sf-online-entry-error'),

    // Online Lobby
    viewOnlineLobby: el('sf-view-online-lobby'),
    onlineRoomCode: el('sf-online-room-code'),
    onlineBrokerBadge: el('sf-online-broker-badge'),
    btnOnlineCopyCode: el('sf-btn-online-copy-code'),
    btnOnlineCopyLink: el('sf-btn-online-copy-link'),
    btnOnlineLeave: el('sf-btn-online-leave'),
    onlinePlayerCount: el('sf-online-player-count'),
    onlinePlayersList: el('sf-online-players-list'),
    onlineLobbyChat: el('sf-online-lobby-chat'),
    onlineLobbyEmojiBar: el('sf-online-lobby-emoji-bar'),
    inputOnlineLobbyChat: el('sf-input-online-lobby-chat'),
    btnOnlineLobbyChatSend: el('sf-btn-online-lobby-chat-send'),
    onlineSettingsPanel: el('sf-online-settings-panel'),
    onlineHostHint: el('sf-online-host-hint'),
    onlineVariantGroup: el('sf-online-variant-group'),
    onlinePackWrap: el('sf-online-pack-wrap'),
    onlinePackGroup: el('sf-online-pack-group'),
    onlineSoundCatWrap: el('sf-online-sound-cat-wrap'),
    onlineSoundCatGroup: el('sf-online-sound-cat-group'),
    onlineSpyCountGroup: el('sf-online-spy-count-group'),
    onlineDurationGroup: el('sf-online-duration-group'),
    onlineUndercover: el('sf-online-undercover'),
    onlineJester: el('sf-online-jester'),
    btnOnlineStart: el('sf-btn-online-start'),
    onlineGuestWait: el('sf-online-guest-wait'),

    // Loading
    viewLoading: el('sf-view-loading'),
    loadingText: el('sf-loading-text'),
    btnLoadingCancel: el('sf-btn-loading-cancel'),

    // Active Play
    viewPlay: el('sf-view-play'),
    playVariantBadge: el('sf-play-variant-badge'),
    playRulesBadges: el('sf-play-rules-badges'),
    timerDisplay: el('sf-timer-display'),
    btnTimerToggle: el('sf-btn-timer-toggle'),
    firstSpeakerText: el('sf-first-speaker-text'),
    playSecretPanel: el('sf-play-secret-panel'),
    btnMyRolePeek: el('sf-btn-my-role-peek'),
    passRepeekBox: el('sf-pass-repeek-box'),
    repeekSelect: el('sf-repeek-select'),
    btnPassRepeek: el('sf-btn-pass-repeek'),
    myRolePlaceholder: el('sf-my-role-placeholder'),
    myRoleContent: el('sf-my-role-content'),
    myRoleBadge: el('sf-my-role-badge'),
    myRoleTitle: el('sf-my-role-title'),
    myRoleSubtitle: el('sf-my-role-subtitle'),
    myRoleDesc: el('sf-my-role-desc'),
    playAudioBox: el('sf-play-audio-box'),
    btnPlayAudio: el('sf-btn-play-audio'),
    btnPlayTitlePeek: el('sf-btn-play-title-peek'),
    playAudioProgress: el('sf-play-audio-progress'),
    playAudioTime: el('sf-play-audio-time'),
    playSongHint: el('sf-play-song-hint'),
    btnStartVote: el('sf-btn-start-vote'),
    btnOpenSpyGuess: el('sf-btn-open-spy-guess'),
    btnEndRoundNow: el('sf-btn-end-round-now'),
    promptBox: el('sf-prompt-box'),
    btnSharePrompt: el('sf-btn-share-prompt'),
    btnNextPrompt: el('sf-btn-next-prompt'),
    promptText: el('sf-prompt-text'),
    scratchpadSection: el('sf-scratchpad-section'),
    scratchpadTitle: el('sf-scratchpad-title'),
    btnScratchpadReset: el('sf-btn-scratchpad-reset'),
    scratchpadGrid: el('sf-scratchpad-grid'),
    playChatSection: el('sf-play-chat-section'),
    playChatLog: el('sf-play-chat-log'),
    playEmojiBar: el('sf-play-emoji-bar'),
    inputPlayChat: el('sf-input-play-chat'),
    btnPlayChatSend: el('sf-btn-play-chat-send'),

    // Vote & Spy Guess
    viewVote: el('sf-view-vote'),
    votePanel: el('sf-vote-panel'),
    voteTitle: el('sf-vote-title'),
    voteSubtitle: el('sf-vote-subtitle'),
    voteProgress: el('sf-vote-progress'),
    voteSuspectsGrid: el('sf-vote-suspects-grid'),
    btnConfirmVote: el('sf-btn-confirm-vote'),
    btnHostFinalizeVote: el('sf-btn-host-finalize-vote'),
    btnCancelVote: el('sf-btn-cancel-vote'),
    spyGuessPanel: el('sf-spy-guess-panel'),
    spyGuessTitle: el('sf-spy-guess-title'),
    spyGuessSubtitle: el('sf-spy-guess-subtitle'),
    spyGuessGrid: el('sf-spy-guess-grid'),
    btnConfirmSpyGuess: el('sf-btn-confirm-spy-guess'),
    btnSkipSpyGuess: el('sf-btn-skip-spy-guess'),

    // Reveal
    viewReveal: el('sf-view-reveal'),
    revealBanner: el('sf-reveal-banner'),
    revealIcon: el('sf-reveal-icon'),
    revealHeadline: el('sf-reveal-headline'),
    revealReason: el('sf-reveal-reason'),
    revealSecretBox: el('sf-reveal-secret-box'),
    revealSecretMain: el('sf-reveal-secret-main'),
    revealSecretUndercover: el('sf-reveal-secret-undercover'),
    revealAudioBox: el('sf-reveal-audio-box'),
    btnRevealAudioPlay: el('sf-btn-reveal-audio-play'),
    revealPlayersList: el('sf-reveal-players-list'),
    revealGuestWait: el('sf-reveal-guest-wait'),
    btnPlayNextRound: el('sf-btn-play-next-round'),
    btnBackSetup: el('sf-btn-back-setup'),
    btnRevealHome: el('sf-btn-reveal-home')
  };

  // Dedicated audio element for Sound Spyfall (never set .crossOrigin!)
  const sfAudio = new global.Audio();
  sfAudio.preload = 'auto';

  const sf = {
    active: false,
    mode: 'pass', // 'pass' | 'online'
    subview: 'hub',
    roundGenToken: 0,
    audioTarget: null, // 'deal' | 'play' | 'reveal'
    dealTitleVisible: false,
    playTitleVisible: false,
    myRoleRevealed: false,
    selectedSuspectId: '',
    selectedGuessId: '',

    settings: {
      variant: 'locations', // 'locations' | 'character' | 'sound'
      pack: 'all',
      soundCategory: 'all',
      playerCount: 4,
      spyCount: 1,
      durationSec: 300,
      undercover: false,
      jester: false
    },

    passNamesDraft: readJsonStorage(STORAGE_KEYS.PASS_NAMES, [
      'ผู้เล่น 1',
      'ผู้เล่น 2',
      'ผู้เล่น 3',
      'ผู้เล่น 4',
      'ผู้เล่น 5',
      'ผู้เล่น 6',
      'ผู้เล่น 7',
      'ผู้เล่น 8',
      'ผู้เล่น 9',
      'ผู้เล่น 10'
    ]),

    players: [],

    online: {
      connected: false,
      isHost: false,
      roomCode: '',
      brokerName: '',
      myId: Online ? Online.getClientId() : '',
      hostId: '',
      inMatch: false,
      chat: [],
      pruneTimerId: null
    },

    deal: {
      index: 0,
      peeked: false,
      holding: false,
      toggleOpen: false
    },

    round: {
      roundNo: 0,
      variant: 'locations',
      settings: null,
      secretItem: null,
      undercoverItem: null,
      candidates: [],
      assignmentsById: {},
      firstSpeakerName: '',
      durationSec: 300,
      remainingSec: 300,
      timerPaused: false,
      timerId: null,
      syncTickCounter: 0,
      status: 'idle', // 'deal' | 'play' | 'vote' | 'spy_guess' | 'reveal'
      isTimeoutVote: false,
      votesByVoterId: {},
      hasVotedLocal: false,
      spyGuessTrigger: null,
      spyGuesserId: '',
      eliminatedSet: new Set(),
      promptDeck: [],
      promptIdx: 0,
      revealData: null
    }
  };

  function readStorage(key, fallback) {
    try {
      const v = global.localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      global.localStorage.setItem(key, String(val));
    } catch (_err) {
      // ignore storage errors
    }
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback.slice();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length >= 10 ? parsed : fallback.slice();
    } catch (_err) {
      return fallback.slice();
    }
  }

  function playSfx(name, arg) {
    if (SFX && typeof SFX[name] === 'function') {
      try {
        SFX[name](arg);
      } catch (_err) {
        // ignore audio errors
      }
    }
  }

  function toast(msg) {
    if (AniQuiz.App && typeof AniQuiz.App.showToast === 'function') {
      AniQuiz.App.showToast(msg);
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatMmSs(totalSec) {
    const s = Math.max(0, Math.floor(Number(totalSec || 0)));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function setPillGroupValue(groupEl, val, locked) {
    if (!groupEl) return;
    const buttons = groupEl.querySelectorAll('.pill-btn');
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', String(btn.dataset.value) === String(val));
      btn.disabled = Boolean(locked);
    });
  }

  function bindPillGroup(groupEl, onPick) {
    if (!groupEl) return;
    groupEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.pill-btn');
      if (!btn || btn.disabled) return;
      playSfx('playClick');
      const val = btn.dataset.value;
      setPillGroupValue(groupEl, val, false);
      onPick(val);
    });
  }

  function stopSfAudio() {
    try {
      sfAudio.pause();
      sfAudio.currentTime = 0;
      sfAudio.removeAttribute('src');
      sfAudio.load();
    } catch (_err) {
      // ignore
    }
    sf.audioTarget = null;
    if (dom.dealAudioProgress) dom.dealAudioProgress.style.width = '0%';
    if (dom.dealAudioTime) dom.dealAudioTime.textContent = '0:00 / 0:30';
    if (dom.playAudioProgress) dom.playAudioProgress.style.width = '0%';
    if (dom.playAudioTime) dom.playAudioTime.textContent = '0:00 / 0:30';
    updateAudioButtonsUi();
  }

  function clearRoundTimer() {
    if (sf.round.timerId !== null) {
      global.clearInterval(sf.round.timerId);
      sf.round.timerId = null;
    }
  }

  function updateAudioButtonsUi() {
    const playing = !sfAudio.paused && Boolean(sfAudio.getAttribute('src'));
    if (dom.btnDealAudioPlay) {
      dom.btnDealAudioPlay.textContent =
        playing && sf.audioTarget === 'deal' ? '⏸️ หยุดฟังชั่วคราว' : '▶ ฟังเพลงลับ (30 วิ)';
    }
    if (dom.btnPlayAudio) {
      dom.btnPlayAudio.textContent =
        playing && sf.audioTarget === 'play'
          ? '⏸️ หยุดฟังชั่วคราว'
          : '▶ ฟังเพลงของคุณ (ใส่หูฟังนะ!)';
    }
    if (dom.btnRevealAudioPlay) {
      dom.btnRevealAudioPlay.textContent =
        playing && sf.audioTarget === 'reveal' ? '⏸️ หยุดฟังชั่วคราว' : '▶ ฟังเพลงเฉลย (30 วิ)';
    }
  }

  function toggleAudioForTarget(target, previewUrl) {
    if (!previewUrl) {
      toast('ไม่พบลิงก์พรีวิวเพลงสำหรับบทบาทนี้');
      return;
    }
    playSfx('playClick');
    if (sf.audioTarget === target && !sfAudio.paused && sfAudio.getAttribute('src') === previewUrl) {
      sfAudio.pause();
      updateAudioButtonsUi();
      return;
    }
    sfAudio.pause();
    sf.audioTarget = target;
    if (AniQuiz.App && typeof AniQuiz.App.getVolume === 'function') {
      sfAudio.volume = AniQuiz.App.getVolume();
    }
    if (sfAudio.getAttribute('src') !== previewUrl) {
      sfAudio.src = previewUrl;
    }
    sfAudio.play().catch(function () {
      toast('เบราว์เซอร์บล็อกการเล่นเสียง ลองกดอีกครั้งนะ');
    });
    updateAudioButtonsUi();
  }

  sfAudio.addEventListener('timeupdate', function () {
    const cur = sfAudio.currentTime || 0;
    const dur = sfAudio.duration && isFinite(sfAudio.duration) ? sfAudio.duration : 30;
    const pct = Math.min(100, (cur / Math.max(1, dur)) * 100);
    const label = formatMmSs(cur) + ' / ' + formatMmSs(dur);
    if (sf.audioTarget === 'deal') {
      dom.dealAudioProgress.style.width = pct + '%';
      dom.dealAudioTime.textContent = label;
    } else if (sf.audioTarget === 'play') {
      dom.playAudioProgress.style.width = pct + '%';
      dom.playAudioTime.textContent = label;
    }
  });

  sfAudio.addEventListener('ended', function () {
    updateAudioButtonsUi();
  });

  sfAudio.addEventListener('pause', function () {
    updateAudioButtonsUi();
  });

  sfAudio.addEventListener('play', function () {
    updateAudioButtonsUi();
  });

  sfAudio.addEventListener('error', function () {
    if (!sfAudio.getAttribute('src')) return;
    updateAudioButtonsUi();
    toast('โหลดเสียงพรีวิวไม่สำเร็จ ลองกดฟังใหม่อีกครั้งนะ');
  });

  function showSubview(name) {
    sf.subview = name;
    stopSfAudio();
    if (dom.btnLoadingCancel) {
      dom.btnLoadingCancel.classList.toggle('hidden', sf.mode === 'online' && !sf.online.isHost);
    }
    const map = {
      hub: dom.viewHub,
      'pass-setup': dom.viewPassSetup,
      'pass-deal': dom.viewPassDeal,
      'online-entry': dom.viewOnlineEntry,
      'online-lobby': dom.viewOnlineLobby,
      loading: dom.viewLoading,
      play: dom.viewPlay,
      vote: dom.viewVote,
      reveal: dom.viewReveal
    };
    Object.keys(map).forEach(function (k) {
      if (map[k]) map[k].classList.toggle('hidden', k !== name);
    });
    if (sf.active && typeof global.scrollTo === 'function') {
      try {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (_err) {
        global.scrollTo(0, 0);
      }
    }
  }

  function updateSoundCategoryLabels() {
    const songs = AniQuiz.ANIME_SONGS || [];
    const counts = { all: songs.length, modern: 0, shonen: 0, classic: 0 };
    for (let i = 0; i < songs.length; i++) {
      const cat = songs[i].category;
      if (counts[cat] !== undefined) counts[cat] += 1;
    }
    const labelsPass = {
      all: 'ทุกหมวด (' + counts.all + ' เพลง)',
      modern: 'ยุคใหม่ 2019+ (' + counts.modern + ')',
      shonen: 'ตำนาน Shonen (' + counts.shonen + ')',
      classic: 'คลาสสิก & มูฟวี่ (' + counts.classic + ')'
    };
    const labelsOnline = {
      all: 'ทุกหมวด (' + counts.all + ')',
      modern: 'ยุคใหม่ (' + counts.modern + ')',
      shonen: 'Shonen (' + counts.shonen + ')',
      classic: 'คลาสสิก (' + counts.classic + ')'
    };
    [
      { group: dom.passSoundCatGroup, labels: labelsPass },
      { group: dom.onlineSoundCatGroup, labels: labelsOnline }
    ].forEach(function (entry) {
      if (!entry.group) return;
      entry.group.querySelectorAll('.pill-btn').forEach(function (btn) {
        const val = btn.dataset.value;
        if (entry.labels[val]) btn.textContent = entry.labels[val];
      });
    });
  }

  function syncSettingsVisibility(isOnline) {
    const locked = isOnline && !sf.online.isHost;
    const isSound = sf.settings.variant === 'sound';

    if (isOnline) {
      setPillGroupValue(dom.onlineVariantGroup, sf.settings.variant, locked);
      setPillGroupValue(dom.onlinePackGroup, sf.settings.pack, locked);
      setPillGroupValue(dom.onlineSoundCatGroup, sf.settings.soundCategory, locked);
      setPillGroupValue(dom.onlineSpyCountGroup, sf.settings.spyCount, locked);
      setPillGroupValue(dom.onlineDurationGroup, sf.settings.durationSec, locked);
      dom.onlinePackWrap.classList.toggle('hidden', isSound);
      dom.onlineSoundCatWrap.classList.toggle('hidden', !isSound);
      dom.onlineUndercover.checked = Boolean(sf.settings.undercover);
      dom.onlineUndercover.disabled = locked;
      dom.onlineJester.checked = Boolean(sf.settings.jester);
      dom.onlineJester.disabled = locked;
      dom.onlineHostHint.textContent = sf.online.isHost
        ? 'คุณเป็นหัวหน้าห้อง — ปรับกติกาได้ทุกอย่าง'
        : 'หัวหน้าห้องกำลังตั้งค่ากติกา...';
      dom.btnOnlineStart.classList.toggle('hidden', !sf.online.isHost);
      dom.onlineGuestWait.classList.toggle('hidden', sf.online.isHost);
    } else {
      const canTwoSpies = sf.settings.playerCount >= 5;
      const canJester = sf.settings.playerCount >= 4;
      if (!canTwoSpies && sf.settings.spyCount > 1) {
        sf.settings.spyCount = 1;
      }
      if (!canJester && sf.settings.jester) {
        sf.settings.jester = false;
      }
      setPillGroupValue(dom.passVariantGroup, sf.settings.variant, false);
      setPillGroupValue(dom.passPackGroup, sf.settings.pack, false);
      setPillGroupValue(dom.passSoundCatGroup, sf.settings.soundCategory, false);
      setPillGroupValue(dom.passSpyCountGroup, sf.settings.spyCount, false);
      const twoSpyBtn = dom.passSpyCountGroup
        ? dom.passSpyCountGroup.querySelector('[data-value="2"]')
        : null;
      if (twoSpyBtn) twoSpyBtn.disabled = !canTwoSpies;
      setPillGroupValue(dom.passDurationGroup, sf.settings.durationSec, false);
      setPillGroupValue(dom.passCountGroup, sf.settings.playerCount, false);
      dom.passPackWrap.classList.toggle('hidden', isSound);
      dom.passSoundCatWrap.classList.toggle('hidden', !isSound);
      dom.passUndercover.checked = Boolean(sf.settings.undercover);
      dom.passJester.checked = Boolean(sf.settings.jester);
      dom.passJester.disabled = !canJester;
    }
  }

  function renderPassPlayerInputs() {
    dom.passPlayerInputs.innerHTML = '';
    const count = sf.settings.playerCount;
    for (let i = 0; i < count; i++) {
      const wrap = doc.createElement('div');
      wrap.className = 'sf-player-input-item';

      const badge = doc.createElement('span');
      badge.className = 'sf-player-num mono-num';
      badge.textContent = '#' + (i + 1);

      const input = doc.createElement('input');
      input.type = 'text';
      input.maxLength = 16;
      input.value = sf.passNamesDraft[i] || 'ผู้เล่น ' + (i + 1);
      input.placeholder = 'ผู้เล่น ' + (i + 1);
      (function (idx) {
        input.addEventListener('input', function (e) {
          sf.passNamesDraft[idx] = e.target.value;
          writeStorage(STORAGE_KEYS.PASS_NAMES, JSON.stringify(sf.passNamesDraft));
        });
      })(i);

      wrap.appendChild(badge);
      wrap.appendChild(input);
      dom.passPlayerInputs.appendChild(wrap);
    }
  }

  // ==================== BUILD ROUND & ASSIGN ROLES ====================
  function getFilteredItems(variant, pack) {
    const list =
      variant === 'anime'
        ? DATA.SERIES || []
        : variant === 'character'
          ? DATA.CHARACTERS || []
          : DATA.LOCATIONS || [];
    if (!pack || pack === 'all') return list.slice();
    const filtered = list.filter(function (item) {
      return item.pack === pack;
    });
    return filtered.length >= 6 ? filtered : list.slice();
  }

  async function fetchWorkingSong(songsPool, excludeAnimeEn, genToken) {
    const shuffled = shuffleArray(songsPool);
    let tested = 0;
    for (let i = 0; i < shuffled.length && tested < 8; i++) {
      const candidate = shuffled[i];
      if (excludeAnimeEn && candidate.animeEn === excludeAnimeEn) continue;
      tested++;
      try {
        const preview = await API.fetchSongPreview(candidate);
        if (genToken !== sf.roundGenToken) return null;
        if (preview && preview.previewUrl) {
          return { song: candidate, preview: preview };
        }
      } catch (_err) {
        if (genToken !== sf.roundGenToken) return null;
      }
    }
    return null;
  }

  function buildSoundCandidates(soundCategory, secretSong, spySong) {
    const allSongs = AniQuiz.ANIME_SONGS || [];
    const pool =
      soundCategory && soundCategory !== 'all'
        ? allSongs.filter(function (s) {
            return s.category === soundCategory;
          })
        : allSongs;
    const byAnime = new Map();
    const pushAnime = function (s) {
      if (!s || !s.animeEn || byAnime.has(s.animeEn)) return;
      byAnime.set(s.animeEn, {
        id: s.animeEn,
        icon: '🎵',
        nameTh: s.animeTh || s.animeEn,
        nameEn: s.animeEn,
        anime: s.animeEn
      });
    };
    pushAnime(secretSong);
    if (spySong) pushAnime(spySong);
    const randomOrder = shuffleArray(pool);
    for (let i = 0; i < randomOrder.length && byAnime.size < 12; i++) {
      pushAnime(randomOrder[i]);
    }
    return shuffleArray(Array.from(byAnime.values()));
  }

  async function createRoundData(playersList, settingsCopy, genToken) {
    const variant = settingsCopy.variant || 'locations';
    const playersCount = playersList.length;

    let actualSpyCount = Number(settingsCopy.spyCount || 1);
    if (playersCount < 5) actualSpyCount = 1;
    if (actualSpyCount >= Math.ceil(playersCount / 2)) actualSpyCount = 1;

    const indices = [];
    for (let i = 0; i < playersCount; i++) indices.push(i);
    const shuffledIdx = shuffleArray(indices);
    const spyIndexSet = new Set(shuffledIdx.slice(0, actualSpyCount));

    let jesterIndex = -1;
    if (settingsCopy.jester && playersCount >= 4 && playersCount - actualSpyCount >= 2) {
      jesterIndex = shuffledIdx[actualSpyCount];
    }

    let secretItem = null;
    let undercoverItem = null;
    let candidates = [];

    if (variant === 'sound') {
      const allSongs = AniQuiz.ANIME_SONGS || [];
      const catPool =
        settingsCopy.soundCategory && settingsCopy.soundCategory !== 'all'
          ? allSongs.filter(function (s) {
              return s.category === settingsCopy.soundCategory;
            })
          : allSongs;

      const civPick = await fetchWorkingSong(catPool.length ? catPool : allSongs, '', genToken);
      if (genToken !== sf.roundGenToken) return null;
      if (!civPick) {
        throw new Error('โหลดพรีวิวเพลงไม่สำเร็จ กรุณาลองอีกครั้งหรือเปลี่ยนหมวดเพลง');
      }

      let spyPick = null;
      if (settingsCopy.undercover) {
        spyPick = await fetchWorkingSong(
          catPool.length ? catPool : allSongs,
          civPick.song.animeEn,
          genToken
        );
        if (genToken !== sf.roundGenToken) return null;
      }

      secretItem = {
        id: civPick.song.animeEn,
        icon: '🎧',
        nameTh: civPick.song.animeTh || civPick.song.animeEn,
        nameEn: civPick.song.animeEn,
        anime: civPick.song.animeEn,
        songTitle: civPick.song.title,
        artist: civPick.song.artist,
        previewUrl: civPick.preview.previewUrl,
        source: civPick.preview.source || 'API'
      };

      if (spyPick) {
        undercoverItem = {
          id: spyPick.song.animeEn,
          icon: '🎧',
          nameTh: spyPick.song.animeTh || spyPick.song.animeEn,
          nameEn: spyPick.song.animeEn,
          anime: spyPick.song.animeEn,
          songTitle: spyPick.song.title,
          artist: spyPick.song.artist,
          previewUrl: spyPick.preview.previewUrl,
          source: spyPick.preview.source || 'API'
        };
      }

      candidates = buildSoundCandidates(
        settingsCopy.soundCategory,
        civPick.song,
        spyPick ? spyPick.song : null
      );
    } else {
      const fullList =
        variant === 'anime'
          ? DATA.SERIES || []
          : variant === 'character'
            ? DATA.CHARACTERS || []
            : DATA.LOCATIONS || [];
      const pool = getFilteredItems(variant, settingsCopy.pack);
      const picked = pool[Math.floor(Math.random() * pool.length)];
      secretItem = picked;

      if (settingsCopy.undercover) {
        const paired = fullList.find(function (x) {
          return x.id === picked.undercoverId;
        });
        if (paired && paired.id !== picked.id) {
          undercoverItem = paired;
        } else {
          const fallbackPool = fullList.filter(function (x) {
            return x.id !== picked.id;
          });
          undercoverItem = fallbackPool[Math.floor(Math.random() * fallbackPool.length)] || null;
        }
      }

      const candMap = new Map();
      candMap.set(secretItem.id, secretItem);
      if (undercoverItem) candMap.set(undercoverItem.id, undercoverItem);
      const extraPool = shuffleArray(pool);
      for (let i = 0; i < extraPool.length && candMap.size < 16; i++) {
        candMap.set(extraPool[i].id, extraPool[i]);
      }
      candidates = shuffleArray(
        Array.from(candMap.values()).map(function (c) {
          return {
            id: c.id,
            icon: c.icon,
            nameTh: c.nameTh,
            nameEn: c.nameEn,
            anime: c.anime || c.genre || c.nameEn
          };
        })
      );
    }

    const rolesPool =
      variant === 'locations' && Array.isArray(secretItem.roles)
        ? shuffleArray(secretItem.roles)
        : [];
    const undercoverRolesPool =
      variant === 'locations' && undercoverItem && Array.isArray(undercoverItem.roles)
        ? shuffleArray(undercoverItem.roles)
        : [];

    let roleCursor = 0;
    let underCursor = 0;
    const assignmentsById = {};

    for (let i = 0; i < playersCount; i++) {
      const player = playersList[i];
      const isSpy = spyIndexSet.has(i);
      const isJester = i === jesterIndex;

      if (isSpy) {
        if (settingsCopy.undercover && undercoverItem) {
          const uRole =
            variant === 'locations'
              ? 'บทบาทของคุณ: ' +
                (undercoverRolesPool[underCursor++ % undercoverRolesPool.length] || 'สมาชิกประจำสถานที่')
              : variant === 'anime'
                ? 'คำใบ้แนวเรื่อง: ' + undercoverItem.vibe
                : variant === 'character'
                  ? 'จุดเด่น: ' + undercoverItem.vibe
                  : 'ฟังเพลงพรีวิว 30 วิ แล้วคุยเปรียบเทียบฟีลลิ่งกับเพื่อนให้เนียน!';

          assignmentsById[player.id] = {
            roleType: 'spy',
            isUndercover: true,
            displayBadge: variant === 'sound' ? '🎧 พรีวิวเพลงลับของคุณ' : '🛡️ ชาวบ้าน',
            title:
              variant === 'sound'
                ? '🎧 ฟังเพลง 30 วินาทีให้จบ!'
                : undercoverItem.icon + ' ' + undercoverItem.nameTh,
            subtitle:
              variant === 'sound'
                ? 'กดปุ่ม "ฟังเพลงลับ" แล้วจับพิรุธเพื่อน (กดดูชื่อเรื่องได้ถ้าไม่ชัวร์)'
                : variant === 'anime'
                  ? undercoverItem.nameEn + ' • ' + undercoverItem.genre
                  : undercoverItem.nameEn + ' • ' + undercoverItem.anime,
            roleDesc: uRole,
            itemId: undercoverItem.id,
            audio:
              variant === 'sound'
                ? {
                    previewUrl: undercoverItem.previewUrl,
                    animeEn: undercoverItem.nameEn,
                    animeTh: undercoverItem.nameTh,
                    songTitle: undercoverItem.songTitle,
                    artist: undercoverItem.artist,
                    source: undercoverItem.source
                  }
                : null
          };
        } else {
          assignmentsById[player.id] = {
            roleType: 'spy',
            isUndercover: false,
            displayBadge: '🕵️ คุณคือ SPY!',
            title:
              variant === 'locations'
                ? 'ไม่รู้สถานที่!'
                : variant === 'anime'
                  ? 'ไม่รู้ชื่อเรื่องอนิเมะ!'
                  : variant === 'character'
                    ? 'ไม่รู้ตัวละคร!'
                    : 'คุณไม่ได้ยินเสียงเพลง!',
            subtitle:
              variant === 'anime'
                ? 'ตั้งใจฟังคำถามและคำตอบของเพื่อนเพื่อเดาว่าพูดถึงเรื่องอะไร'
                : 'ตั้งใจฟังคำถามและคำตอบของเพื่อนเพื่อเดาความจริง',
            roleDesc:
              variant === 'sound'
                ? 'เนียนตอบเรื่องจังหวะและฟีลเพลงให้เหมือนคนอื่น แล้วเดาว่าเพื่อนกำลังฟังเพลงจากเรื่องอะไร!'
                : variant === 'anime'
                  ? 'ห้ามหลุดพิรุธ! ฟังแนวเรื่อง บรรยากาศ และพล็อตแล้วเดาชื่อเรื่องอนิเมะให้ถูก!'
                  : 'ห้ามหลุดพิรุธ! พยายามเก็บคำใบ้แล้วกดปุ่มขอทายคำตอบเมื่อมั่นใจ หรือรอดโหวตให้ได้!',
            itemId: '',
            audio: null
          };
        }
      } else if (isJester) {
        const jRole =
          variant === 'locations'
            ? 'บทบาทบังหน้า: ' + (rolesPool[roleCursor++ % rolesPool.length] || 'ผู้มาเยือน')
            : variant === 'anime'
              ? 'แนวเรื่อง: ' + secretItem.vibe
              : variant === 'character'
                ? 'คำใบ้: ' + secretItem.vibe
                : 'คุณฟังเพลงเดียวกับชาวบ้าน — แต่จงทำตัวแปลกๆ ให้เพื่อนโหวตคุณออก!';

        assignmentsById[player.id] = {
          roleType: 'jester',
          isUndercover: false,
          displayBadge: '🃏 คุณคือ JESTER (ตัวป่วน!)',
          title:
            variant === 'sound'
              ? '🃏 คุณฟังเพลงเดียวกับชาวบ้าน'
              : secretItem.icon + ' ' + secretItem.nameTh,
          subtitle:
            variant === 'sound'
              ? 'แกล้งตอบกำกวมให้เพื่อนเข้าใจผิดว่าคุณเป็น Spy!'
              : variant === 'anime'
                ? secretItem.nameEn + ' • ' + secretItem.genre
                : secretItem.nameEn + ' • ' + secretItem.anime,
          roleDesc: 'เป้าหมายของคุณ: ทำตัวมีพิรุธให้เพื่อนโหวตคุณออก (ถ้าโดนโหวตออก ชนะทันที!) • ' + jRole,
          itemId: secretItem.id,
          audio:
            variant === 'sound'
              ? {
                  previewUrl: secretItem.previewUrl,
                  animeEn: secretItem.nameEn,
                  animeTh: secretItem.nameTh,
                  songTitle: secretItem.songTitle,
                  artist: secretItem.artist,
                  source: secretItem.source
                }
              : null
        };
      } else {
        const cRole =
          variant === 'locations'
            ? 'บทบาทของคุณ: ' + (rolesPool[roleCursor++ % rolesPool.length] || 'ผู้เห็นเหตุการณ์')
            : variant === 'anime'
              ? 'คำใบ้แนวเรื่อง: ' + secretItem.vibe
              : variant === 'character'
                ? 'จุดเด่น: ' + secretItem.vibe
                : 'ฟังเพลงพรีวิว 30 วิ แล้วคุยเปรียบเทียบฟีลลิ่งเพื่อหาว่าใครไม่ได้ฟังเพลงเดียวกัน!';

        assignmentsById[player.id] = {
          roleType: 'civilian',
          isUndercover: false,
          displayBadge: variant === 'sound' ? '🎧 พรีวิวเพลงลับของคุณ' : '🛡️ ชาวบ้าน',
          title:
            variant === 'sound'
              ? '🎧 ฟังเพลง 30 วินาทีให้จบ!'
              : secretItem.icon + ' ' + secretItem.nameTh,
          subtitle:
            variant === 'sound'
              ? 'กดปุ่ม "ฟังเพลงลับ" แล้วจับพิรุธเพื่อน (กดดูชื่อเรื่องได้ถ้าไม่ชัวร์)'
              : variant === 'anime'
                ? secretItem.nameEn + ' • ' + secretItem.genre
                : secretItem.nameEn + ' • ' + secretItem.anime,
          roleDesc: cRole,
          itemId: secretItem.id,
          audio:
            variant === 'sound'
              ? {
                  previewUrl: secretItem.previewUrl,
                  animeEn: secretItem.nameEn,
                  animeTh: secretItem.nameTh,
                  songTitle: secretItem.songTitle,
                  artist: secretItem.artist,
                  source: secretItem.source
                }
              : null
        };
      }
    }

    const firstSpeaker = playersList[Math.floor(Math.random() * playersCount)];

    return {
      variant: variant,
      settings: settingsCopy,
      actualSpyCount: actualSpyCount,
      secretItem: secretItem,
      undercoverItem: undercoverItem,
      candidates: candidates,
      assignmentsById: assignmentsById,
      firstSpeakerName: firstSpeaker ? firstSpeaker.name : playersList[0].name
    };
  }

  // ==================== PROMPT CARDS & SCRATCHPAD ====================
  function buildPromptDeck(variant) {
    const cards = DATA.PROMPT_CARDS || [];
    const matching = cards.filter(function (c) {
      return c.mode === variant || c.mode === 'general';
    });
    return shuffleArray(matching.length ? matching : cards);
  }

  function renderCurrentPrompt() {
    if (!sf.round.promptDeck.length) {
      sf.round.promptDeck = buildPromptDeck(sf.round.variant);
      sf.round.promptIdx = 0;
    }
    const card = sf.round.promptDeck[sf.round.promptIdx % sf.round.promptDeck.length];
    dom.promptText.textContent = card ? card.text : 'ลองถามเพื่อนเกี่ยวกับบรรยากาศหรือลักษณะเด่น!';
  }

  function renderScratchpad() {
    dom.scratchpadGrid.innerHTML = '';
    const v = sf.round.variant;
    dom.scratchpadTitle.textContent =
      v === 'locations'
        ? '📝 กระดานตัดชื่อสถานที่ (คลิกเพื่อขีดฆ่า)'
        : v === 'character'
          ? '📝 กระดานตัดตัวละคร (คลิกเพื่อขีดฆ่า)'
          : '📝 กระดานตัดชื่อเรื่องอนิเมะ (คลิกเพื่อขีดฆ่า)';

    const cands = sf.round.candidates || [];
    cands.forEach(function (item) {
      const chip = doc.createElement('button');
      chip.type = 'button';
      chip.className = 'sf-scratch-chip';
      if (sf.round.eliminatedSet.has(item.id)) {
        chip.classList.add('is-eliminated');
      }
      chip.innerHTML =
        '<span class="sf-scratch-icon">' +
        escapeHtml(item.icon || '🏷️') +
        '</span><span class="sf-scratch-text"><strong>' +
        escapeHtml(item.nameTh || item.nameEn) +
        '</strong><small>' +
        escapeHtml(item.nameEn) +
        '</small></span>';
      chip.addEventListener('click', function () {
        playSfx('playClick');
        if (sf.round.eliminatedSet.has(item.id)) {
          sf.round.eliminatedSet.delete(item.id);
          chip.classList.remove('is-eliminated');
        } else {
          sf.round.eliminatedSet.add(item.id);
          chip.classList.add('is-eliminated');
        }
      });
      dom.scratchpadGrid.appendChild(chip);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== DEAL LOOP (PASS & PLAY) ====================
  function renderDealScreen() {
    const idx = sf.deal.index;
    const player = sf.players[idx];
    const assignment = player ? sf.round.assignmentsById[player.id] : null;
    if (!player || !assignment) return;

    sf.deal.holding = false;
    sf.deal.toggleOpen = false;
    sf.deal.peeked = false;
    sf.dealTitleVisible = false;
    stopSfAudio();

    dom.dealProgress.textContent = 'ผู้เล่นคนที่ ' + (idx + 1) + ' / ' + sf.players.length;
    dom.dealPlayerName.textContent = player.name;
    dom.dealCoverHint.textContent =
      sf.round.variant === 'sound'
        ? 'กดปุ่ม "เปิด/ซ่อนบทบาท" ด้านล่างเพื่อฟังเพลง 30 วิของคุณ'
        : 'กดค้างที่การ์ดนี้เพื่อแอบดูบทบาทลับ';

    applyAssignmentToElements(assignment, {
      badge: dom.dealRoleBadge,
      title: dom.dealTitle,
      subtitle: dom.dealSubtitle,
      desc: dom.dealRoleDesc,
      audioBox: dom.dealAudioBox,
      songHint: dom.dealSongHint,
      titlePeekBtn: dom.btnDealTitlePeek,
      audioPlayBtn: dom.btnDealAudioPlay,
      progressBar: dom.dealAudioProgress,
      timeLabel: dom.dealAudioTime
    });

    if (assignment.audio) {
      dom.btnDealAudioPlay.onclick = function (e) {
        e.stopPropagation();
        toggleAudioForTarget('deal', assignment.audio.previewUrl);
      };
      dom.btnDealTitlePeek.onclick = function (e) {
        e.stopPropagation();
        playSfx('playClick');
        sf.dealTitleVisible = !sf.dealTitleVisible;
        dom.dealSongHint.classList.toggle('hidden', !sf.dealTitleVisible);
        dom.btnDealTitlePeek.textContent = sf.dealTitleVisible ? '🙈 ซ่อนชื่อเรื่อง' : '👁️ ดูชื่อเรื่อง';
      };
    } else {
      dom.btnDealAudioPlay.onclick = null;
      dom.btnDealTitlePeek.onclick = null;
    }

    dom.btnDealNext.disabled = true;
    dom.btnDealNext.textContent =
      idx === sf.players.length - 1 ? 'จำครบทุกคนแล้ว เริ่มคุยกันเลย! 🚀' : 'จำได้แล้ว ส่งคนถัดไป →';

    updateDealCardVisibility();
    showSubview('pass-deal');
  }

  function applyAssignmentToElements(assignment, els) {
    els.badge.className = 'sf-role-badge';
    if (assignment.roleType === 'spy' && !assignment.isUndercover) {
      els.badge.classList.add('sf-role-spy');
    } else if (assignment.roleType === 'jester') {
      els.badge.classList.add('sf-role-jester');
    } else {
      els.badge.classList.add('sf-role-civilian');
    }
    els.badge.textContent = assignment.displayBadge;
    els.title.textContent = assignment.title;
    els.subtitle.textContent = assignment.subtitle;
    els.desc.textContent = assignment.roleDesc;

    if (assignment.audio && assignment.audio.previewUrl) {
      els.audioBox.classList.remove('hidden');
      els.progressBar.style.width = '0%';
      els.timeLabel.textContent = '0:00 / 0:30';
      els.songHint.textContent =
        '🎵 เรื่อง: ' +
        assignment.audio.animeEn +
        (assignment.audio.animeTh && assignment.audio.animeTh !== assignment.audio.animeEn
          ? ' (' + assignment.audio.animeTh + ')'
          : '') +
        ' • เพลง: ' +
        assignment.audio.songTitle +
        ' (' +
        assignment.audio.artist +
        ')';
      els.songHint.classList.add('hidden');
      els.titlePeekBtn.textContent = '👁️ ดูชื่อเรื่อง';
    } else {
      els.audioBox.classList.add('hidden');
      els.songHint.classList.add('hidden');
    }
  }

  function updateDealCardVisibility() {
    const visible = sf.deal.holding || sf.deal.toggleOpen;
    if (visible && !sf.deal.peeked) {
      sf.deal.peeked = true;
      dom.btnDealNext.disabled = false;
    }
    if (!visible && sf.audioTarget === 'deal') {
      stopSfAudio();
    }
    dom.dealCard.classList.toggle('is-peeking', visible);
    dom.dealCover.classList.toggle('hidden', visible);
    dom.dealReveal.classList.toggle('hidden', !visible);
    dom.btnDealToggle.textContent = visible ? '🙈 ซ่อนการ์ดบทบาท' : '👁️ กดเปิด/ซ่อนบทบาท';
  }

  // ==================== PLAY DISCUSSION SCREEN ====================
  function enterPlayView(skipTimerReset) {
    sf.round.status = 'play';
    sf.myRoleRevealed = false;
    sf.playTitleVisible = false;
    stopSfAudio();

    const variantLabels = {
      locations: '🏯 สถานที่ + บทบาท',
      anime: '🎬 ทายชื่อเรื่องอนิเมะ',
      character: '🦸 ตัวละครอนิเมะ',
      sound: '🎧 Sound Spyfall'
    };
    dom.playVariantBadge.textContent = variantLabels[sf.round.variant] || 'Spyfall';

    const flags = [];
    const spyCnt = sf.round.actualSpyCount || sf.round.settings.spyCount || 1;
    flags.push(spyCnt + ' Spy');
    if (sf.round.settings.undercover) flags.push('🎭 Undercover');
    if (sf.round.settings.jester) flags.push('🃏 Jester');
    dom.playRulesBadges.textContent = flags.join(' • ');

    dom.firstSpeakerText.textContent = sf.round.firstSpeakerName || '-';

    if (!skipTimerReset) {
      sf.round.remainingSec = Number(sf.round.settings.durationSec || 300);
      sf.round.timerPaused = false;
    }
    updateTimerDisplay();

    // Secret role panel differs between Pass & Play (re-peek selector) and Online Room (my role)
    const isOnline = sf.mode === 'online';
    const isUndercover = Boolean(sf.round.settings && sf.round.settings.undercover);
    dom.btnMyRolePeek.classList.toggle('hidden', !isOnline);
    dom.passRepeekBox.classList.toggle('hidden', isOnline);
    dom.btnSharePrompt.classList.toggle('hidden', !isOnline);
    dom.playChatSection.classList.toggle('hidden', !isOnline);

    if (!isOnline) {
      dom.repeekSelect.innerHTML = '';
      sf.players.forEach(function (p) {
        const opt = doc.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        dom.repeekSelect.appendChild(opt);
      });
      dom.btnOpenSpyGuess.classList.toggle('hidden', isUndercover);
      dom.btnEndRoundNow.classList.remove('hidden');
      dom.btnTimerToggle.classList.remove('hidden');
    } else {
      const myAssign = sf.round.assignmentsById[sf.online.myId];
      const canVoluntaryGuess =
        !isUndercover && Boolean(myAssign && myAssign.roleType === 'spy' && !myAssign.isUndercover);
      dom.btnOpenSpyGuess.classList.toggle('hidden', !canVoluntaryGuess);
      dom.btnEndRoundNow.classList.toggle('hidden', !sf.online.isHost);
      dom.btnTimerToggle.classList.toggle('hidden', !sf.online.isHost);
      renderPlayChat();
    }

    setMyRoleContentVisible(false);
    renderCurrentPrompt();
    renderScratchpad();
    showSubview('play');
    startPlayTimerIfOwned();
  }

  function setMyRoleContentVisible(visible, overridePlayerId) {
    sf.myRoleRevealed = Boolean(visible);
    if (dom.btnMyRolePeek) {
      dom.btnMyRolePeek.textContent = sf.myRoleRevealed
        ? '🙈 ซ่อนบทบาท'
        : sf.round.variant === 'sound'
          ? '🎧 เปิดดูการ์ดเพลง'
          : '👁️ เปิดดูบทบาทของฉัน';
    }
    if (dom.btnPassRepeek) {
      dom.btnPassRepeek.textContent = sf.myRoleRevealed ? '🙈 ซ่อนบทบาท' : '👁️ เปิดดูบทบาท';
    }

    if (!visible) {
      if (sf.audioTarget === 'play') stopSfAudio();
      dom.btnPlayAudio.onclick = null;
      dom.btnPlayTitlePeek.onclick = null;
      dom.myRolePlaceholder.classList.remove('hidden');
      dom.myRoleContent.classList.add('hidden');
      return;
    }

    const targetId = overridePlayerId || sf.online.myId;
    const assignment = sf.round.assignmentsById[targetId];
    if (!assignment) {
      dom.myRolePlaceholder.classList.remove('hidden');
      dom.myRoleContent.classList.add('hidden');
      return;
    }

    sf.playTitleVisible = false;
    applyAssignmentToElements(assignment, {
      badge: dom.myRoleBadge,
      title: dom.myRoleTitle,
      subtitle: dom.myRoleSubtitle,
      desc: dom.myRoleDesc,
      audioBox: dom.playAudioBox,
      songHint: dom.playSongHint,
      titlePeekBtn: dom.btnPlayTitlePeek,
      audioPlayBtn: dom.btnPlayAudio,
      progressBar: dom.playAudioProgress,
      timeLabel: dom.playAudioTime
    });

    if (assignment.audio) {
      dom.btnPlayAudio.onclick = function () {
        toggleAudioForTarget('play', assignment.audio.previewUrl);
      };
      dom.btnPlayTitlePeek.onclick = function () {
        playSfx('playClick');
        sf.playTitleVisible = !sf.playTitleVisible;
        dom.playSongHint.classList.toggle('hidden', !sf.playTitleVisible);
        dom.btnPlayTitlePeek.textContent = sf.playTitleVisible ? '🙈 ซ่อนชื่อเรื่อง' : '👁️ ดูชื่อเรื่อง';
      };
    } else {
      dom.btnPlayAudio.onclick = null;
      dom.btnPlayTitlePeek.onclick = null;
    }

    dom.myRolePlaceholder.classList.add('hidden');
    dom.myRoleContent.classList.remove('hidden');
  }

  function updateTimerDisplay() {
    const rem = Math.max(0, sf.round.remainingSec);
    dom.timerDisplay.textContent = formatMmSs(rem);
    dom.timerDisplay.classList.toggle('is-urgent', rem <= 60 && rem > 0);
    dom.btnTimerToggle.textContent = sf.round.timerPaused ? '▶ เดินเวลาต่อ' : '⏸️ พักเวลา';
  }

  function startPlayTimerIfOwned() {
    clearRoundTimer();
    const isAuthority = sf.mode === 'pass' || (sf.mode === 'online' && sf.online.isHost);

    sf.round.syncTickCounter = 0;
    sf.round.timerId = global.setInterval(function () {
      if (sf.round.status !== 'play' || sf.round.timerPaused) return;
      sf.round.remainingSec = Math.max(0, sf.round.remainingSec - 1);
      updateTimerDisplay();

      if (sf.round.remainingSec > 0 && sf.round.remainingSec <= 10) {
        playSfx('playTick', true);
      }

      if (sf.mode === 'online' && sf.online.isHost) {
        sf.round.syncTickCounter += 1;
        if (sf.round.syncTickCounter % 6 === 0 || sf.round.remainingSec <= 5) {
          Online.publish(
            {
              type: 'SF_TIMER_SYNC',
              remainingSec: sf.round.remainingSec,
              timerPaused: sf.round.timerPaused
            },
            0
          );
        }
      }

      if (isAuthority && sf.round.remainingSec <= 0) {
        clearRoundTimer();
        playSfx('playReveal');
        if (sf.mode === 'pass') {
          openVoteScreen(true);
        } else if (sf.online.isHost) {
          hostOpenVote(true);
        }
      }
    }, 1000);
  }

  // ==================== VOTING & SPY LAST-CHANCE GUESS ====================
  function openVoteScreen(isTimeout) {
    clearRoundTimer();
    sf.round.status = 'vote';
    sf.round.isTimeoutVote = Boolean(isTimeout);
    sf.selectedSuspectId = '';
    sf.round.hasVotedLocal = false;

    if (sf.mode === 'pass') {
      sf.round.votesByVoterId = {};
    }

    dom.votePanel.classList.remove('hidden');
    dom.spyGuessPanel.classList.add('hidden');
    dom.voteTitle.textContent = isTimeout
      ? '⏰ หมดเวลาแล้ว! โหวตชี้ตัว Spy รอบสุดท้าย!'
      : '🚨 เปิดโหวตชี้ตัว Spy ประจำวง!';
    dom.voteSubtitle.textContent =
      sf.mode === 'pass'
        ? 'ปรึกษากันแล้วเลือกผู้เล่นที่เสียงส่วนใหญ่โหวตให้ออกจากเกม'
        : 'เลือกผู้เล่นที่คุณสงสัยว่าเป็น Spy (ระบบนับเสียงจากทุกคนในห้อง)';

    dom.btnHostFinalizeVote.classList.toggle('hidden', !(sf.mode === 'online' && sf.online.isHost));
    dom.btnCancelVote.classList.toggle('hidden', Boolean(isTimeout) || (sf.mode === 'online' && !sf.online.isHost));
    dom.btnConfirmVote.disabled = true;

    renderVoteSuspects();
    showSubview('vote');
  }

  function renderVoteSuspects() {
    dom.voteSuspectsGrid.innerHTML = '';

    // Count votes if online
    const counts = {};
    const voterIds = Object.keys(sf.round.votesByVoterId || {});
    voterIds.forEach(function (vid) {
      const tid = sf.round.votesByVoterId[vid];
      counts[tid] = (counts[tid] || 0) + 1;
    });

    if (sf.mode === 'online') {
      dom.voteProgress.textContent =
        'ลงคะแนนแล้ว ' + voterIds.length + ' / ' + sf.players.length + ' คน';
    } else {
      dom.voteProgress.textContent = 'คลิกเลือก 1 คนที่โดนโหวตออก';
    }

    sf.players.forEach(function (p) {
      const card = doc.createElement('button');
      card.type = 'button';
      card.className = 'sf-suspect-card';
      if (sf.selectedSuspectId === p.id) {
        card.classList.add('is-selected');
      }
      if (sf.mode === 'online' && sf.round.hasVotedLocal) {
        card.disabled = true;
      }
      const voteBadge =
        sf.mode === 'online' && counts[p.id]
          ? '<span class="sf-vote-tally mono-num">' + counts[p.id] + ' โหวต</span>'
          : '';
      card.innerHTML =
        '<strong>' +
        escapeHtml(p.name) +
        (p.id === sf.online.myId && sf.mode === 'online' ? ' (คุณ)' : '') +
        '</strong>' +
        voteBadge;

      card.addEventListener('click', function () {
        if (sf.mode === 'online' && sf.round.hasVotedLocal) return;
        playSfx('playClick');
        sf.selectedSuspectId = p.id;
        dom.btnConfirmVote.disabled = false;
        renderVoteSuspects();
      });

      dom.voteSuspectsGrid.appendChild(card);
    });
  }

  function resolveVotedOutPlayer(votedOutId) {
    const accused = sf.players.find(function (p) {
      return p.id === votedOutId;
    });
    const assign = sf.round.assignmentsById[votedOutId];
    if (!accused || !assign) return;

    const settings = sf.round.settings;

    // 1) Jester voted out -> Jester Wins!
    if (assign.roleType === 'jester') {
      finishRoundAndComputeReveal('jester', '🃏 ตัวป่วน Jester ชนะเกม!!', accused.name + ' โดนหลอกโหวตออกสำเร็จ!', [accused.id]);
      return;
    }

    // 2) Civilian voted out -> Spy Wins!
    if (assign.roleType !== 'spy') {
      finishRoundAndComputeReveal(
        'spy',
        '🕵️ Spy เป็นฝ่ายชนะ!!',
        accused.name + ' เป็นชาวบ้านผู้บริสุทธิ์ — Spy เนียนรอดตัวไปได้สำเร็จ!',
        getSpyIds()
      );
      return;
    }

    // 3) Real Spy voted out!
    if (settings.undercover) {
      finishRoundAndComputeReveal(
        'civilian',
        '🛡️ ชาวบ้านชนะ!!',
        'จับตัว Spy (' + accused.name + ') ในโหมด Undercover ได้สำเร็จ!',
        getCivilianIds()
      );
      return;
    }

    // Classic Spy gets 1 last-chance guess!
    if (sf.mode === 'pass') {
      openSpyGuessScreen(accused.id, 'caught');
    } else if (sf.online.isHost) {
      sf.round.status = 'spy_guess';
      sf.round.spyGuesserId = accused.id;
      sf.round.spyGuessTrigger = 'caught';
      Online.publish(
        {
          type: 'SF_SPY_GUESS_PHASE',
          spyGuesserId: accused.id,
          spyGuesserName: accused.name,
          trigger: 'caught'
        },
        1
      );
      openSpyGuessScreen(accused.id, 'caught');
    }
  }

  function openSpyGuessScreen(guesserId, trigger) {
    clearRoundTimer();
    sf.round.status = 'spy_guess';
    sf.round.spyGuesserId = guesserId || '';
    sf.round.spyGuessTrigger = trigger;
    sf.selectedGuessId = '';

    const guesser = guesserId
      ? sf.players.find(function (p) {
          return p.id === guesserId;
        })
      : null;
    const guesserName = guesser ? guesser.name : 'Spy';

    dom.votePanel.classList.add('hidden');
    dom.spyGuessPanel.classList.remove('hidden');

    const isOnline = sf.mode === 'online';
    const isMyTurnToGuess = !isOnline || sf.online.myId === guesserId;

    if (trigger === 'caught') {
      dom.spyGuessTitle.textContent =
        '🎯 ' + guesserName + ' โดนจับได้ว่าเป็น Spy — ขอใช้โอกาสสุดท้ายทายคำตอบ!';
    } else if (!guesserId) {
      dom.spyGuessTitle.textContent = '🎯 Spy เปิดเผยตัวและขอทายคำตอบพลิกชนะ!';
    } else {
      dom.spyGuessTitle.textContent =
        '🎯 ' + guesserName + ' เปิดเผยตัวเป็น Spy และขอทายคำตอบพลิกชนะ!';
    }

    dom.spyGuessSubtitle.textContent = isMyTurnToGuess
      ? 'เลือก 1 คำตอบที่คิดว่าเป็นความจริงของชาวบ้าน — ถ้าถูก ทีม Spy ชนะทันที!'
      : 'กำลังรอ ' + guesserName + ' เลือกคำตอบพลิกเกม...';

    dom.btnConfirmSpyGuess.disabled = true;
    dom.btnConfirmSpyGuess.classList.toggle('hidden', !isMyTurnToGuess);
    dom.btnSkipSpyGuess.classList.toggle('hidden', !isMyTurnToGuess);

    renderSpyGuessGrid(isMyTurnToGuess);
    showSubview('vote');
  }

  function renderSpyGuessGrid(canInteract) {
    dom.spyGuessGrid.innerHTML = '';
    (sf.round.candidates || []).forEach(function (c) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'sf-suspect-card sf-guess-card';
      if (sf.selectedGuessId === c.id) {
        btn.classList.add('is-selected');
      }
      btn.disabled = !canInteract;
      btn.innerHTML =
        '<span class="sf-guess-icon">' +
        escapeHtml(c.icon || '🏷️') +
        '</span><div><strong>' +
        escapeHtml(c.nameTh || c.nameEn) +
        '</strong><small>' +
        escapeHtml(c.nameEn) +
        '</small></div>';

      btn.addEventListener('click', function () {
        if (!canInteract) return;
        playSfx('playClick');
        sf.selectedGuessId = c.id;
        dom.btnConfirmSpyGuess.disabled = false;
        renderSpyGuessGrid(canInteract);
      });
      dom.spyGuessGrid.appendChild(btn);
    });
  }

  function resolveSpyGuess(guessId) {
    const guessItem = (sf.round.candidates || []).find(function (c) {
      return c.id === guessId;
    });
    const guessedLabel = guessItem ? guessItem.nameTh || guessItem.nameEn : 'ไม่ทราบ';
    const isCorrect = Boolean(sf.round.secretItem && guessId === sf.round.secretItem.id);

    if (isCorrect) {
      finishRoundAndComputeReveal(
        'spy',
        '🕵️ Spy ทายถูก! พลิกกลับมาชนะอย่างสุดมันส์!',
        'Spy ทายว่า "' + guessedLabel + '" ได้ถูกต้องเป๊ะ!',
        getSpyIds()
      );
    } else {
      finishRoundAndComputeReveal(
        'civilian',
        '🛡️ ชาวบ้านชนะ!!',
        guessId
          ? 'Spy ทายพลาดไปเลือก "' + guessedLabel + '" — ความจริงไม่ใช่ข้อนี้!'
          : 'Spy ยอมแพ้และไม่ได้ทายคำตอบ!',
        getCivilianIds()
      );
    }
  }

  function getSpyIds() {
    return sf.players
      .filter(function (p) {
        const a = sf.round.assignmentsById[p.id];
        return a && a.roleType === 'spy';
      })
      .map(function (p) {
        return p.id;
      });
  }

  function getCivilianIds() {
    return sf.players
      .filter(function (p) {
        const a = sf.round.assignmentsById[p.id];
        return a && a.roleType === 'civilian';
      })
      .map(function (p) {
        return p.id;
      });
  }

  // ==================== REVEAL & SCOREBOARD ====================
  function finishRoundAndComputeReveal(winnerTeam, headline, reason, winnerIds) {
    clearRoundTimer();
    stopSfAudio();

    const winSet = new Set(winnerIds || []);
    sf.players.forEach(function (p) {
      if (winSet.has(p.id)) {
        p.wins = (p.wins || 0) + 1;
      }
    });

    const revealData = {
      winnerTeam: winnerTeam, // 'civilian' | 'spy' | 'jester' | 'draw'
      headline: headline,
      reason: reason,
      winnerIds: Array.from(winSet),
      secretItem: sf.round.secretItem,
      undercoverItem: sf.round.undercoverItem,
      rolesSummary: sf.players.map(function (p) {
        const a = sf.round.assignmentsById[p.id] || {};
        return {
          id: p.id,
          name: p.name,
          wins: p.wins || 0,
          roleType: a.roleType || 'civilian',
          isUndercover: Boolean(a.isUndercover),
          wonRound: winSet.has(p.id),
          roleDetail:
            a.roleType === 'spy'
              ? a.isUndercover
                ? '🕵️ Undercover Spy'
                : '🕵️ Spy'
              : a.roleType === 'jester'
                ? '🃏 Jester (ตัวป่วน)'
                : '🛡️ ชาวบ้าน'
        };
      })
    };

    if (sf.mode === 'online' && sf.online.isHost) {
      sf.online.inMatch = false;
      Online.publish({ type: 'SF_REVEAL', reveal: revealData, players: sf.players }, 1);
    }

    renderRevealScreen(revealData);
  }

  function renderRevealScreen(reveal) {
    clearRoundTimer();
    stopSfAudio();
    sf.round.status = 'reveal';
    sf.round.revealData = reveal;

    if (reveal.winnerTeam === 'civilian') playSfx('playCorrect', 2);
    else if (reveal.winnerTeam === 'spy' || reveal.winnerTeam === 'jester') playSfx('playFanfare');
    else playSfx('playReveal');

    dom.revealBanner.className = 'sf-reveal-banner';
    if (reveal.winnerTeam === 'civilian') {
      dom.revealBanner.classList.add('win-civilian');
      dom.revealIcon.textContent = '🛡️';
    } else if (reveal.winnerTeam === 'spy') {
      dom.revealBanner.classList.add('win-spy');
      dom.revealIcon.textContent = '🕵️';
    } else if (reveal.winnerTeam === 'jester') {
      dom.revealBanner.classList.add('win-jester');
      dom.revealIcon.textContent = '🃏';
    } else {
      dom.revealIcon.textContent = '🎭';
    }

    dom.revealHeadline.textContent = reveal.headline || 'จบรอบแล้ว!';
    dom.revealReason.textContent = reveal.reason || '';

    const sec = reveal.secretItem;
    if (sec) {
      const secExtra = sec.songTitle
        ? ' — ♪ ' + sec.songTitle + ' (' + sec.artist + ')'
        : sec.anime && sec.anime !== sec.nameEn
          ? ' • ' + sec.anime
          : sec.genre
            ? ' • ' + sec.genre
            : '';
      dom.revealSecretMain.textContent =
        (sec.icon ? sec.icon + ' ' : '') +
        (sec.nameTh || sec.nameEn) +
        (sec.nameEn && sec.nameEn !== sec.nameTh ? ' (' + sec.nameEn + ')' : '') +
        secExtra;
    } else {
      dom.revealSecretMain.textContent = '-';
    }

    if (reveal.undercoverItem) {
      const u = reveal.undercoverItem;
      const uExtra = u.songTitle
        ? ' — ♪ ' + u.songTitle
        : u.anime || u.genre
          ? ' (' + (u.anime || u.genre) + ')'
          : '';
      dom.revealSecretUndercover.classList.remove('hidden');
      dom.revealSecretUndercover.textContent =
        '🎭 คำ/เพลงของ Undercover Spy: ' + (u.nameTh || u.nameEn) + uExtra;
    } else {
      dom.revealSecretUndercover.classList.add('hidden');
    }

    if (sec && sec.previewUrl) {
      dom.revealAudioBox.classList.remove('hidden');
      dom.btnRevealAudioPlay.onclick = function () {
        toggleAudioForTarget('reveal', sec.previewUrl);
      };
    } else {
      dom.revealAudioBox.classList.add('hidden');
      dom.btnRevealAudioPlay.onclick = null;
    }

    dom.revealPlayersList.innerHTML = '';
    const sorted = (reveal.rolesSummary || []).slice().sort(function (a, b) {
      return (b.wins || 0) - (a.wins || 0);
    });
    sorted.forEach(function (row) {
      const item = doc.createElement('div');
      item.className = 'sf-reveal-player-row';
      if (row.roleType === 'spy') item.classList.add('is-spy-row');
      else if (row.roleType === 'jester') item.classList.add('is-jester-row');

      item.innerHTML =
        '<div class="sf-rev-left"><strong>' +
        escapeHtml(row.name) +
        '</strong><span class="sf-rev-role">' +
        escapeHtml(row.roleDetail) +
        '</span></div><div class="sf-rev-right">' +
        (row.wonRound ? '<span class="sf-rev-win-tag">+1 ชนะ</span>' : '') +
        '<span class="sf-rev-score mono-num">' +
        (row.wins || 0) +
        ' วิน</span></div>';
      dom.revealPlayersList.appendChild(item);
    });

    const isOnline = sf.mode === 'online';
    dom.btnPlayNextRound.classList.toggle('hidden', isOnline && !sf.online.isHost);
    dom.btnPlayNextRound.textContent = isOnline ? 'เริ่มรอบต่อไปเลย! ↻' : 'เล่นรอบต่อไปเลย! ↻';
    dom.btnBackSetup.textContent = isOnline ? 'กลับล็อบบี้ (ปรับกติกา)' : 'ปรับกติกา / สมาชิก';
    dom.btnBackSetup.classList.toggle('hidden', isOnline && !sf.online.isHost);
    if (dom.revealGuestWait) {
      dom.revealGuestWait.classList.toggle('hidden', !(isOnline && !sf.online.isHost));
    }

    showSubview('reveal');
  }

  // ==================== START PASS & PLAY ROUND ====================
  async function startPassAndPlayRound(keepExistingWins) {
    dom.passError.classList.add('hidden');
    const count = sf.settings.playerCount;
    const prevWins = new Map();
    if (keepExistingWins) {
      sf.players.forEach(function (p) {
        prevWins.set(p.id, p.wins || 0);
      });
    }

    const list = [];
    for (let i = 0; i < count; i++) {
      const id = 'pass_' + i;
      const rawName = String(sf.passNamesDraft[i] || '').trim();
      list.push({
        id: id,
        name: rawName || 'ผู้เล่น ' + (i + 1),
        wins: prevWins.get(id) || 0
      });
    }
    sf.players = list;
    sf.mode = 'pass';

    const genToken = ++sf.roundGenToken;
    const settingsCopy = Object.assign({}, sf.settings);

    if (settingsCopy.variant === 'sound') {
      dom.loadingText.textContent = settingsCopy.undercover
        ? 'กำลังสุ่มเพลงชาวบ้านและเพลงคู่เทียบ Undercover...'
        : 'กำลังสุ่มและโหลดพรีวิวเพลง 30 วินาทีจากคลังเพลง...';
      showSubview('loading');
    }

    try {
      const built = await createRoundData(list, settingsCopy, genToken);
      if (!built || genToken !== sf.roundGenToken) return;

      sf.round.roundNo += 1;
      sf.round.variant = built.variant;
      sf.round.settings = built.settings;
      sf.round.actualSpyCount = built.actualSpyCount;
      sf.round.secretItem = built.secretItem;
      sf.round.undercoverItem = built.undercoverItem;
      sf.round.candidates = built.candidates;
      sf.round.assignmentsById = built.assignmentsById;
      sf.round.firstSpeakerName = built.firstSpeakerName;
      sf.round.eliminatedSet = new Set();
      sf.round.promptDeck = buildPromptDeck(built.variant);
      sf.round.promptIdx = 0;
      sf.round.status = 'deal';

      sf.deal.index = 0;
      renderDealScreen();
    } catch (err) {
      dom.passError.textContent = err && err.message ? err.message : 'เริ่มเกมไม่สำเร็จ กรุณาลองใหม่';
      dom.passError.classList.remove('hidden');
      showSubview('pass-setup');
      playSfx('playWrong');
    }
  }

  // ==================== ONLINE SPYFALL ROOM ====================
  function getOnlineNameInput() {
    const val = String(dom.inputOnlineName.value || '').trim();
    if (val) {
      writeStorage(STORAGE_KEYS.PLAYER_NAME, val);
      return val;
    }
    return 'นักสืบอนิเมะ';
  }

  function broadcastRoomState() {
    if (!sf.online.connected || !sf.online.isHost) return;
    Online.publish(
      {
        type: 'ROOM_STATE',
        hostId: sf.online.myId,
        settings: sf.settings,
        players: sf.players,
        inMatch: sf.online.inMatch
      },
      1
    );
  }

  function addOnlineChatMessage(name, text, isSystem) {
    sf.online.chat.push({
      id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: String(name || 'ระบบ'),
      text: String(text || ''),
      isSystem: Boolean(isSystem)
    });
    if (sf.online.chat.length > 80) {
      sf.online.chat.shift();
    }
    renderOnlineLobbyChat();
    renderPlayChat();
  }

  function renderChatInto(container) {
    if (!container) return;
    container.innerHTML = '';
    sf.online.chat.forEach(function (msg) {
      const row = doc.createElement('div');
      row.className = 'chat-line' + (msg.isSystem ? ' chat-system' : '');
      if (msg.isSystem) {
        row.textContent = msg.text;
      } else {
        const strong = doc.createElement('strong');
        strong.textContent = msg.name + ': ';
        row.appendChild(strong);
        row.appendChild(doc.createTextNode(msg.text));
      }
      container.appendChild(row);
    });
    container.scrollTop = container.scrollHeight;
  }

  function renderOnlineLobbyChat() {
    renderChatInto(dom.onlineLobbyChat);
  }

  function renderPlayChat() {
    renderChatInto(dom.playChatLog);
  }

  function renderOnlinePlayers() {
    dom.onlinePlayerCount.textContent = String(sf.players.length);
    dom.onlinePlayersList.innerHTML = '';
    sf.players.forEach(function (p) {
      const row = doc.createElement('div');
      row.className = 'online-player-row';
      if (p.id === sf.online.myId) row.classList.add('is-me');

      const nameWrap = doc.createElement('div');
      nameWrap.className = 'online-player-name';
      nameWrap.innerHTML =
        (p.isHost ? '<span class="host-crown">👑</span>' : '<span class="player-dot"></span>') +
        '<strong>' +
        escapeHtml(p.name) +
        (p.id === sf.online.myId ? ' (คุณ)' : '') +
        '</strong>';

      const scoreEl = doc.createElement('span');
      scoreEl.className = 'online-player-wins mono-num';
      scoreEl.textContent = (p.wins || 0) + ' วิน';

      row.appendChild(nameWrap);
      row.appendChild(scoreEl);
      dom.onlinePlayersList.appendChild(row);
    });
  }

  function sendChatMessage(rawText) {
    if (!sf.online.connected) return;
    const text = String(rawText || '').trim();
    if (!text) return;
    const me = sf.players.find(function (p) {
      return p.id === sf.online.myId;
    });
    const senderName = me ? me.name : getOnlineNameInput();
    addOnlineChatMessage(senderName, text, false);
    Online.publish({ type: 'SF_CHAT', name: senderName, text: text }, 1);
  }

  function countValidVotes() {
    const validIds = new Set(
      sf.players.map(function (p) {
        return p.id;
      })
    );
    let count = 0;
    Object.keys(sf.round.votesByVoterId || {}).forEach(function (vid) {
      if (validIds.has(vid)) count += 1;
    });
    return count;
  }

  function handleOnlinePlayerRemoved(removedPlayer) {
    if (!removedPlayer) return;
    if (sf.round.votesByVoterId && sf.round.votesByVoterId[removedPlayer.id]) {
      delete sf.round.votesByVoterId[removedPlayer.id];
    }
    if (sf.round.status === 'vote') {
      renderVoteSuspects();
      if (sf.online.isHost && sf.players.length > 0 && countValidVotes() >= sf.players.length) {
        hostFinalizeVote();
      }
    } else if (
      sf.round.status === 'spy_guess' &&
      sf.online.isHost &&
      removedPlayer.id === sf.round.spyGuesserId
    ) {
      toast(removedPlayer.name + ' ออกจากห้องระหว่างทายคำตอบ');
      resolveSpyGuess('');
    }
  }

  function hostTriggerVoluntarySpyGuess(guesserId) {
    if (!sf.online.connected || !sf.online.isHost || sf.round.status !== 'play') return false;
    const assign = sf.round.assignmentsById[guesserId];
    if (!assign || assign.roleType !== 'spy' || assign.isUndercover) return false;
    clearRoundTimer();
    sf.round.status = 'spy_guess';
    sf.round.spyGuesserId = guesserId;
    sf.round.spyGuessTrigger = 'voluntary';
    const guesser = sf.players.find(function (p) {
      return p.id === guesserId;
    });
    Online.publish(
      {
        type: 'SF_SPY_GUESS_PHASE',
        spyGuesserId: guesserId,
        spyGuesserName: guesser ? guesser.name : 'Spy',
        trigger: 'voluntary'
      },
      1
    );
    openSpyGuessScreen(guesserId, 'voluntary');
    return true;
  }

  function startOnlineHostPrune() {
    stopOnlineHostPrune();
    if (!sf.online.isHost) return;
    sf.online.pruneTimerId = global.setInterval(function () {
      if (!sf.online.connected || !sf.online.isHost) return;
      const now = Date.now();
      const kept = [];
      const removed = [];
      sf.players.forEach(function (p) {
        if (p.id === sf.online.myId || now - (p.lastSeen || now) < 28000) {
          kept.push(p);
        } else {
          removed.push(p);
          addOnlineChatMessage('ระบบ', '🚪 ' + p.name + ' ขาดการเชื่อมต่อออกจากห้อง', true);
        }
      });
      if (removed.length > 0) {
        sf.players = kept;
        renderOnlinePlayers();
        broadcastRoomState();
        removed.forEach(handleOnlinePlayerRemoved);
      }
    }, 6000);
  }

  function stopOnlineHostPrune() {
    if (sf.online.pruneTimerId !== null) {
      global.clearInterval(sf.online.pruneTimerId);
      sf.online.pruneTimerId = null;
    }
  }

  function handleOnlineMessage(msg) {
    if (!msg || !msg.type || !sf.online.connected) return;

    const senderPlayer = sf.players.find(function (p) {
      return p.id === msg.senderId;
    });
    if (senderPlayer) {
      senderPlayer.lastSeen = Date.now();
    }

    if (sf.online.isHost) {
      if (msg.type === 'JOIN_REQ') {
        if (sf.online.inMatch) {
          Online.publish(
            { type: 'JOIN_REJECTED', targetId: msg.senderId, reason: 'วงกำลังเล่นรอบนี้อยู่ ลองเข้าใหม่หลังจบรอบ!' },
            1
          );
          return;
        }
        if (sf.players.length >= 10) {
          Online.publish(
            { type: 'JOIN_REJECTED', targetId: msg.senderId, reason: 'ห้องเต็มแล้ว (สูงสุด 10 คน)' },
            1
          );
          return;
        }
        const existing = sf.players.find(function (p) {
          return p.id === msg.senderId;
        });
        const cleanName = String(msg.name || 'ผู้เล่น').trim().slice(0, 16) || 'ผู้เล่น';
        if (!existing) {
          sf.players.push({
            id: msg.senderId,
            name: cleanName,
            isHost: false,
            wins: 0,
            lastSeen: Date.now()
          });
          addOnlineChatMessage('ระบบ', '🎉 ' + cleanName + ' เข้าร่วมวง Spyfall!', true);
        } else {
          existing.name = cleanName;
          existing.lastSeen = Date.now();
        }
        renderOnlinePlayers();
        broadcastRoomState();
        return;
      }

      if (msg.type === 'SF_OPEN_VOTE') {
        if (sf.round.status === 'play') {
          hostOpenVote(false);
        }
        return;
      }

      if (msg.type === 'SF_CAST_VOTE') {
        if (sf.round.status !== 'vote' || !msg.targetId) return;
        sf.round.votesByVoterId[msg.senderId] = msg.targetId;
        Online.publish({ type: 'SF_VOTE_UPDATE', votesByVoterId: sf.round.votesByVoterId }, 1);
        renderVoteSuspects();
        if (countValidVotes() >= sf.players.length) {
          hostFinalizeVote();
        }
        return;
      }

      if (msg.type === 'SF_VOLUNTARY_SPY_GUESS') {
        hostTriggerVoluntarySpyGuess(msg.senderId);
        return;
      }

      if (msg.type === 'SF_SPY_GUESS_SUBMIT') {
        if (sf.round.status !== 'spy_guess' || msg.senderId !== sf.round.spyGuesserId) return;
        resolveSpyGuess(msg.guessId || '');
        return;
      }
    }

    // Client + Shared Handlers
    if (msg.type === 'ROOM_STATE') {
      if (!sf.online.isHost) {
        sf.online.hostId = msg.hostId || '';
        if (msg.settings) {
          sf.settings = Object.assign({}, sf.settings, msg.settings);
        }
        if (Array.isArray(msg.players)) {
          sf.players = msg.players;
        }
        sf.online.inMatch = Boolean(msg.inMatch);
        renderOnlinePlayers();
        syncSettingsVisibility(true);
      }
      return;
    }

    if (msg.type === 'SF_CHAT') {
      addOnlineChatMessage(msg.name || 'เพื่อน', msg.text || '', false);
      return;
    }

    if (msg.type === 'SF_LOADING') {
      sf.online.inMatch = true;
      dom.loadingText.textContent = msg.message || 'หัวหน้าห้องกำลังเตรียมเพลงลับสำหรับทุกคน...';
      showSubview('loading');
      return;
    }

    if (msg.type === 'SF_ROUND_START') {
      sf.online.inMatch = true;
      sf.round.roundNo = Number(msg.roundNo || sf.round.roundNo + 1);
      sf.round.variant = msg.variant || 'locations';
      sf.round.settings = msg.settings || Object.assign({}, sf.settings);
      sf.round.actualSpyCount = msg.actualSpyCount || sf.round.settings.spyCount || 1;
      sf.round.candidates = msg.candidates || [];
      sf.round.assignmentsById = msg.assignmentsById || {};
      sf.round.firstSpeakerName = msg.firstSpeakerName || '';
      sf.round.eliminatedSet = new Set();
      sf.round.promptDeck = buildPromptDeck(sf.round.variant);
      sf.round.promptIdx = 0;
      sf.round.votesByVoterId = {};
      enterPlayView(false);
      return;
    }

    if (msg.type === 'SF_TIMER_SYNC') {
      if (!sf.online.isHost && sf.round.status === 'play') {
        sf.round.remainingSec = Number(msg.remainingSec || 0);
        sf.round.timerPaused = Boolean(msg.timerPaused);
        updateTimerDisplay();
      }
      return;
    }

    if (msg.type === 'SF_VOTE_OPENED') {
      sf.round.votesByVoterId = {};
      openVoteScreen(Boolean(msg.isTimeout));
      return;
    }

    if (msg.type === 'SF_VOTE_UPDATE') {
      if (sf.round.status === 'vote' && msg.votesByVoterId) {
        sf.round.votesByVoterId = msg.votesByVoterId;
        renderVoteSuspects();
      }
      return;
    }

    if (msg.type === 'SF_VOTE_CANCELLED') {
      if (msg.reason) toast(msg.reason);
      if (sf.round.status === 'vote') {
        enterPlayView(true);
      }
      return;
    }

    if (msg.type === 'SF_SPY_GUESS_PHASE') {
      openSpyGuessScreen(msg.spyGuesserId, msg.trigger || 'caught');
      return;
    }

    if (msg.type === 'SF_REVEAL') {
      sf.online.inMatch = false;
      if (Array.isArray(msg.players)) {
        sf.players = msg.players;
      }
      if (msg.reveal) {
        renderRevealScreen(msg.reveal);
      }
      return;
    }

    if (msg.type === 'SF_RETURN_LOBBY') {
      sf.roundGenToken += 1;
      clearRoundTimer();
      stopSfAudio();
      sf.online.inMatch = false;
      sf.round.status = 'idle';
      if (Array.isArray(msg.players)) sf.players = msg.players;
      if (msg.reason) toast(msg.reason);
      enterOnlineLobbyUi();
      return;
    }

    if (msg.type === 'LEAVE') {
      const idx = sf.players.findIndex(function (p) {
        return p.id === msg.senderId;
      });
      if (idx >= 0) {
        const left = sf.players[idx];
        sf.players.splice(idx, 1);
        addOnlineChatMessage('ระบบ', '🚪 ' + left.name + ' ออกจากห้อง', true);
        renderOnlinePlayers();
        if (sf.online.isHost) broadcastRoomState();
        handleOnlinePlayerRemoved(left);
      }
      return;
    }

    if (msg.type === 'HOST_LEFT') {
      toast('หัวหน้าห้องปิดห้อง Spyfall แล้ว');
      leaveOnlineRoom('hub');
    }
  }

  function handleOnlineStatus(status, brokerName) {
    if (!sf.online.connected) return;
    if (status === 'reconnecting') {
      dom.onlineBrokerBadge.textContent = 'กำลังเชื่อมต่อใหม่...';
    } else if (status === 'connected' || status === 'reconnected') {
      dom.onlineBrokerBadge.textContent = brokerName || 'เชื่อมต่อแล้ว';
    } else if (status === 'offline') {
      dom.onlineBrokerBadge.textContent = 'สัญญาณขาดหาย';
    }
  }

  function enterOnlineLobbyUi() {
    dom.onlineRoomCode.textContent = sf.online.roomCode || '------';
    dom.onlineBrokerBadge.textContent = sf.online.brokerName || 'เชื่อมต่อแล้ว';
    renderOnlinePlayers();
    syncSettingsVisibility(true);
    renderOnlineLobbyChat();
    showSubview('online-lobby');
  }

  async function handleOnlineCreate() {
    if (!Online) {
      dom.onlineEntryError.textContent = 'ไม่พบโมดูลออนไลน์';
      dom.onlineEntryError.classList.remove('hidden');
      return;
    }
    dom.onlineEntryError.classList.add('hidden');
    dom.btnOnlineCreate.disabled = true;
    dom.btnOnlineCreate.textContent = 'กำลังสร้างห้อง...';
    try {
      const name = getOnlineNameInput();
      const info = await Online.createRoom(name, {
        namespace: 'spyfall',
        onMessage: handleOnlineMessage,
        onStatus: handleOnlineStatus
      });
      sf.mode = 'online';
      sf.online.connected = true;
      sf.online.isHost = true;
      sf.online.roomCode = info.roomCode;
      sf.online.brokerName = info.brokerName;
      sf.online.myId = info.clientId;
      sf.online.hostId = info.clientId;
      sf.online.inMatch = false;
      sf.online.chat = [];
      sf.players = [{ id: info.clientId, name: name, isHost: true, wins: 0, lastSeen: Date.now() }];
      addOnlineChatMessage('ระบบ', '👑 สร้างห้อง Spyfall รหัส ' + info.roomCode + ' สำเร็จ! (รอ 3–10 คน)', true);
      startOnlineHostPrune();
      enterOnlineLobbyUi();
      playSfx('playCorrect', 1);
    } catch (err) {
      dom.onlineEntryError.textContent = err && err.message ? err.message : 'สร้างห้องไม่สำเร็จ';
      dom.onlineEntryError.classList.remove('hidden');
      playSfx('playWrong');
    } finally {
      dom.btnOnlineCreate.disabled = false;
      dom.btnOnlineCreate.textContent = 'สร้างห้องออนไลน์!';
    }
  }

  function extractRoomCode(raw) {
    if (!Online) return '';
    const text = String(raw || '').trim();
    const hashMatch = text.match(/spyfall=([A-Za-z0-9]+)/i);
    return Online.normalizeRoomCode(hashMatch ? hashMatch[1] : text);
  }

  async function handleOnlineJoin() {
    if (!Online) return;
    dom.onlineEntryError.classList.add('hidden');
    const code = extractRoomCode(dom.inputOnlineCode.value);
    if (!code) {
      dom.onlineEntryError.textContent = 'รหัสห้องไม่ถูกต้อง (ต้องมี 6 ตัว ขึ้นต้นด้วย E หรือ H)';
      dom.onlineEntryError.classList.remove('hidden');
      playSfx('playWrong');
      return;
    }
    dom.btnOnlineJoin.disabled = true;
    dom.btnOnlineJoin.textContent = 'กำลังเข้า...';
    // Must mark connected BEFORE joinRoom so earlyQueue ROOM_STATE replay is never dropped
    sf.mode = 'online';
    sf.online.connected = true;
    sf.online.isHost = false;
    sf.online.myId = Online.getClientId();
    sf.online.inMatch = false;
    sf.online.chat = [];
    sf.players = [];

    try {
      const name = getOnlineNameInput();
      const info = await Online.joinRoom(code, name, {
        namespace: 'spyfall',
        onMessage: handleOnlineMessage,
        onStatus: handleOnlineStatus
      });
      sf.online.roomCode = info.roomCode;
      sf.online.brokerName = info.brokerName;
      sf.online.myId = info.clientId;
      addOnlineChatMessage('ระบบ', '✨ เข้าห้อง Spyfall ' + info.roomCode + ' แล้ว!', true);
      enterOnlineLobbyUi();
      playSfx('playCorrect', 1);
    } catch (err) {
      sf.online.connected = false;
      dom.onlineEntryError.textContent = err && err.message ? err.message : 'ไม่พบห้อง Spyfall นี้';
      dom.onlineEntryError.classList.remove('hidden');
      playSfx('playWrong');
    } finally {
      dom.btnOnlineJoin.disabled = false;
      dom.btnOnlineJoin.textContent = 'เข้าห้อง';
    }
  }

  function leaveOnlineRoom(targetSubview) {
    stopOnlineHostPrune();
    clearRoundTimer();
    stopSfAudio();
    if (Online && sf.online.connected) {
      Online.disconnect(true);
    }
    sf.online.connected = false;
    sf.online.isHost = false;
    sf.online.roomCode = '';
    sf.online.inMatch = false;
    sf.players = [];
    sf.round.status = 'idle';
    if (targetSubview) {
      showSubview(targetSubview);
    }
  }

  async function hostStartOnlineRound() {
    if (!sf.online.connected || !sf.online.isHost) return;
    if (sf.players.length < 3) {
      toast('ต้องมีผู้เล่นในห้องอย่างน้อย 3 คนจึงจะเริ่มเล่น Spyfall ได้!');
      playSfx('playWrong');
      return;
    }
    playSfx('playClick');
    sf.online.inMatch = true;
    const genToken = ++sf.roundGenToken;
    const settingsCopy = Object.assign({}, sf.settings);

    if (settingsCopy.variant === 'sound') {
      const msg = 'กำลังสุ่มพรีวิวเพลง 30 วินาทีและแจกบทบาทให้ทุกคนในห้อง...';
      dom.loadingText.textContent = msg;
      showSubview('loading');
      Online.publish({ type: 'SF_LOADING', message: msg }, 1);
    }

    try {
      const built = await createRoundData(sf.players, settingsCopy, genToken);
      if (!built || genToken !== sf.roundGenToken || !sf.online.connected) return;

      sf.round.roundNo += 1;
      sf.round.variant = built.variant;
      sf.round.settings = built.settings;
      sf.round.actualSpyCount = built.actualSpyCount;
      sf.round.secretItem = built.secretItem;
      sf.round.undercoverItem = built.undercoverItem;
      sf.round.candidates = built.candidates;
      sf.round.assignmentsById = built.assignmentsById;
      sf.round.firstSpeakerName = built.firstSpeakerName;
      sf.round.eliminatedSet = new Set();
      sf.round.promptDeck = buildPromptDeck(built.variant);
      sf.round.promptIdx = 0;
      sf.round.votesByVoterId = {};

      // Do not publish secretItem/undercoverItem in SF_ROUND_START so clients cannot peek in payload!
      Online.publish(
        {
          type: 'SF_ROUND_START',
          roundNo: sf.round.roundNo,
          variant: built.variant,
          settings: built.settings,
          actualSpyCount: built.actualSpyCount,
          candidates: built.candidates,
          assignmentsById: built.assignmentsById,
          firstSpeakerName: built.firstSpeakerName
        },
        1
      );

      enterPlayView(false);
    } catch (err) {
      sf.online.inMatch = false;
      const errMsg = err && err.message ? err.message : 'เริ่มรอบไม่สำเร็จ';
      toast(errMsg);
      playSfx('playWrong');
      Online.publish({ type: 'SF_RETURN_LOBBY', players: sf.players, reason: errMsg }, 1);
      enterOnlineLobbyUi();
    }
  }

  function hostOpenVote(isTimeout) {
    if (!sf.online.connected || !sf.online.isHost) return;
    clearRoundTimer();
    sf.round.votesByVoterId = {};
    Online.publish({ type: 'SF_VOTE_OPENED', isTimeout: Boolean(isTimeout) }, 1);
    openVoteScreen(Boolean(isTimeout));
  }

  function hostFinalizeVote() {
    if (!sf.online.connected || !sf.online.isHost) return;
    const tally = {};
    Object.keys(sf.round.votesByVoterId || {}).forEach(function (vid) {
      const tid = sf.round.votesByVoterId[vid];
      tally[tid] = (tally[tid] || 0) + 1;
    });

    const entries = Object.keys(tally);
    if (!entries.length) {
      toast('ยังไม่มีใครโหวตเลย!');
      return;
    }

    let maxVotes = 0;
    let topIds = [];
    entries.forEach(function (id) {
      const v = tally[id];
      if (v > maxVotes) {
        maxVotes = v;
        topIds = [id];
      } else if (v === maxVotes) {
        topIds.push(id);
      }
    });

    if (topIds.length > 1) {
      if (sf.round.isTimeoutVote) {
        finishRoundAndComputeReveal(
          'spy',
          '🕵️ คะแนนโหวตเสมอกันตอนหมดเวลา — Spy รอด!!',
          'ชาวบ้านตกลงกันไม่ได้ว่าใครคือ Spy เลยปล่อยคนร้ายลอยนวล!',
          getSpyIds()
        );
      } else {
        Online.publish(
          { type: 'SF_VOTE_CANCELLED', reason: 'คะแนนโหวตเสมอกัน! คุยจับพิรุธกันต่ออีกหน่อย' },
          1
        );
        toast('คะแนนโหวตเสมอกัน! กลับไปคุยกันต่อ');
        enterPlayView(true);
      }
      return;
    }

    resolveVotedOutPlayer(topIds[0]);
  }

  // ==================== PUBLIC CONTROLLER HOOKS ====================
  function openHub() {
    if (AniQuiz.App && typeof AniQuiz.App.stopQuizAudio === 'function') {
      AniQuiz.App.stopQuizAudio();
    }
    sf.active = true;
    showSubview('hub');
    if (AniQuiz.App && typeof AniQuiz.App.showScreen === 'function') {
      AniQuiz.App.showScreen('spyfall');
    }
  }

  function openOnlineWithCode(code) {
    openHub();
    dom.inputOnlineName.value = readStorage(STORAGE_KEYS.PLAYER_NAME, '');
    dom.inputOnlineCode.value = code || '';
    dom.onlineEntryError.classList.add('hidden');
    showSubview('online-entry');
  }

  function exitToSongQuizLobby() {
    sf.roundGenToken += 1;
    clearRoundTimer();
    stopSfAudio();
    if (sf.mode === 'online' && sf.online.connected) {
      leaveOnlineRoom(null);
    }
    sf.active = false;
    sf.round.status = 'idle';
    if (AniQuiz.App) {
      if (typeof AniQuiz.App.refreshLobbyStats === 'function') {
        AniQuiz.App.refreshLobbyStats();
      }
      if (typeof AniQuiz.App.showScreen === 'function') {
        AniQuiz.App.showScreen('lobby');
      }
    }
  }

  function handleHomeClick() {
    if (
      sf.round.status === 'deal' ||
      sf.round.status === 'play' ||
      sf.round.status === 'vote' ||
      sf.round.status === 'spy_guess'
    ) {
      if (!global.confirm('ออกจากวง Anime Spyfall ที่กำลังเล่นอยู่กลับหน้าหลักใช่ไหม?')) {
        return;
      }
    }
    exitToSongQuizLobby();
  }

  function setVolume(vol) {
    const v = Math.max(0, Math.min(1, Number(vol || 0.75)));
    sfAudio.volume = v;
  }

  // ==================== EVENT WIRING ====================
  function bindHoldEvents(targetEl, onStartHold, onEndHold) {
    if (!targetEl) return;
    targetEl.addEventListener('contextmenu', function (e) {
      e.preventDefault();
    });
    targetEl.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button') && targetEl === dom.dealCard) return;
      if (e.pointerId !== undefined && typeof targetEl.setPointerCapture === 'function') {
        try {
          targetEl.setPointerCapture(e.pointerId);
        } catch (_err) {
          // ignore pointer capture issues
        }
      }
      onStartHold();
    });
    ['pointerup', 'pointercancel'].forEach(function (evName) {
      targetEl.addEventListener(evName, function (e) {
        if (e.pointerId !== undefined && typeof targetEl.releasePointerCapture === 'function') {
          try {
            if (targetEl.hasPointerCapture && targetEl.hasPointerCapture(e.pointerId)) {
              targetEl.releasePointerCapture(e.pointerId);
            }
          } catch (_err) {
            // ignore
          }
        }
        onEndHold();
      });
    });
  }

  function init() {
    updateSoundCategoryLabels();
    renderPassPlayerInputs();

    if (AniQuiz.App && typeof AniQuiz.App.getVolume === 'function') {
      sfAudio.volume = AniQuiz.App.getVolume();
    }

    if (dom.btnModeSpyfall) {
      dom.btnModeSpyfall.addEventListener('click', function () {
        playSfx('playClick');
        openHub();
      });
    }

    dom.btnExitLobby.addEventListener('click', function () {
      playSfx('playClick');
      exitToSongQuizLobby();
    });

    dom.btnOpenPass.addEventListener('click', function () {
      playSfx('playClick');
      sf.mode = 'pass';
      syncSettingsVisibility(false);
      renderPassPlayerInputs();
      showSubview('pass-setup');
    });

    dom.btnOpenOnline.addEventListener('click', function () {
      playSfx('playClick');
      sf.mode = 'online';
      dom.inputOnlineName.value = readStorage(STORAGE_KEYS.PLAYER_NAME, '');
      dom.onlineEntryError.classList.add('hidden');
      showSubview('online-entry');
    });

    // Pass Setup Controls
    dom.btnPassBack.addEventListener('click', function () {
      playSfx('playClick');
      showSubview('hub');
    });
    bindPillGroup(dom.passVariantGroup, function (v) {
      sf.settings.variant = v;
      syncSettingsVisibility(false);
    });
    bindPillGroup(dom.passPackGroup, function (v) {
      sf.settings.pack = v;
    });
    bindPillGroup(dom.passSoundCatGroup, function (v) {
      sf.settings.soundCategory = v;
    });
    bindPillGroup(dom.passSpyCountGroup, function (v) {
      sf.settings.spyCount = Number(v);
    });
    bindPillGroup(dom.passDurationGroup, function (v) {
      sf.settings.durationSec = Number(v);
    });
    bindPillGroup(dom.passCountGroup, function (v) {
      sf.settings.playerCount = Number(v);
      renderPassPlayerInputs();
      syncSettingsVisibility(false);
    });
    dom.passUndercover.addEventListener('change', function (e) {
      playSfx('playClick');
      sf.settings.undercover = Boolean(e.target.checked);
    });
    dom.passJester.addEventListener('change', function (e) {
      playSfx('playClick');
      sf.settings.jester = Boolean(e.target.checked);
    });
    dom.btnPassStart.addEventListener('click', function () {
      playSfx('playClick');
      sf.round.roundNo = 0;
      startPassAndPlayRound(false);
    });

    // Pass Deal Hold-to-Peek + Toggle
    bindHoldEvents(
      dom.dealCard,
      function () {
        if (sf.round.variant === 'sound') return;
        sf.deal.holding = true;
        updateDealCardVisibility();
      },
      function () {
        if (sf.round.variant === 'sound') return;
        sf.deal.holding = false;
        updateDealCardVisibility();
      }
    );
    dom.dealCard.addEventListener('click', function (e) {
      if (sf.round.variant !== 'sound' || e.target.closest('button')) return;
      playSfx('playClick');
      sf.deal.toggleOpen = !sf.deal.toggleOpen;
      updateDealCardVisibility();
    });
    dom.btnDealToggle.addEventListener('click', function () {
      playSfx('playClick');
      sf.deal.toggleOpen = !sf.deal.toggleOpen;
      updateDealCardVisibility();
    });
    dom.btnDealNext.addEventListener('click', function () {
      playSfx('playClick');
      stopSfAudio();
      if (sf.deal.index < sf.players.length - 1) {
        sf.deal.index += 1;
        renderDealScreen();
      } else {
        enterPlayView(false);
      }
    });
    dom.btnDealCancel.addEventListener('click', function () {
      playSfx('playClick');
      stopSfAudio();
      sf.round.status = 'idle';
      showSubview('pass-setup');
    });

    // Online Entry & Lobby
    dom.btnOnlineEntryBack.addEventListener('click', function () {
      playSfx('playClick');
      showSubview('hub');
    });
    dom.btnOnlineCreate.addEventListener('click', handleOnlineCreate);
    dom.btnOnlineJoin.addEventListener('click', handleOnlineJoin);
    dom.inputOnlineCode.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleOnlineJoin();
      }
    });
    dom.btnOnlineLeave.addEventListener('click', function () {
      playSfx('playClick');
      leaveOnlineRoom('hub');
    });
    dom.btnOnlineCopyCode.addEventListener('click', function () {
      if (AniQuiz.App) {
        AniQuiz.App.copyTextToClipboard(
          sf.online.roomCode,
          'คัดลอกรหัสห้อง Spyfall ' + sf.online.roomCode + ' แล้ว!'
        );
      }
    });
    dom.btnOnlineCopyLink.addEventListener('click', function () {
      const base = global.location.href.split('#')[0];
      const url = base + '#spyfall=' + encodeURIComponent(sf.online.roomCode);
      if (AniQuiz.App) {
        AniQuiz.App.copyTextToClipboard(url, 'คัดลอกลิงก์ชวนเข้าห้อง Spyfall แล้ว!');
      }
    });

    bindPillGroup(dom.onlineVariantGroup, function (v) {
      if (!sf.online.isHost) return;
      sf.settings.variant = v;
      syncSettingsVisibility(true);
      broadcastRoomState();
    });
    bindPillGroup(dom.onlinePackGroup, function (v) {
      if (!sf.online.isHost) return;
      sf.settings.pack = v;
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineSoundCatGroup, function (v) {
      if (!sf.online.isHost) return;
      sf.settings.soundCategory = v;
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineSpyCountGroup, function (v) {
      if (!sf.online.isHost) return;
      sf.settings.spyCount = Number(v);
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineDurationGroup, function (v) {
      if (!sf.online.isHost) return;
      sf.settings.durationSec = Number(v);
      broadcastRoomState();
    });
    dom.onlineUndercover.addEventListener('change', function (e) {
      if (!sf.online.isHost) return;
      playSfx('playClick');
      sf.settings.undercover = Boolean(e.target.checked);
      broadcastRoomState();
    });
    dom.onlineJester.addEventListener('change', function (e) {
      if (!sf.online.isHost) return;
      playSfx('playClick');
      sf.settings.jester = Boolean(e.target.checked);
      broadcastRoomState();
    });

    dom.onlineLobbyEmojiBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.emoji-btn');
      if (!btn) return;
      playSfx('playClick');
      sendChatMessage(btn.dataset.emoji);
    });
    dom.btnOnlineLobbyChatSend.addEventListener('click', function () {
      sendChatMessage(dom.inputOnlineLobbyChat.value);
      dom.inputOnlineLobbyChat.value = '';
    });
    dom.inputOnlineLobbyChat.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage(dom.inputOnlineLobbyChat.value);
        dom.inputOnlineLobbyChat.value = '';
      }
    });
    dom.btnOnlineStart.addEventListener('click', hostStartOnlineRound);

    // Loading Cancel
    dom.btnLoadingCancel.addEventListener('click', function () {
      playSfx('playClick');
      sf.roundGenToken += 1;
      if (sf.mode === 'online') {
        if (!sf.online.isHost) return;
        sf.online.inMatch = false;
        Online.publish({ type: 'SF_RETURN_LOBBY', players: sf.players, reason: 'หัวหน้าห้องยกเลิกการโหลดเพลง' }, 1);
        enterOnlineLobbyUi();
      } else {
        showSubview('pass-setup');
      }
    });

    // Active Play Controls (Tap-to-Toggle so mobile/desktop both work reliably)
    dom.btnMyRolePeek.addEventListener('click', function () {
      playSfx('playClick');
      setMyRoleContentVisible(!sf.myRoleRevealed, sf.online.myId);
    });

    dom.btnPassRepeek.addEventListener('click', function () {
      playSfx('playClick');
      setMyRoleContentVisible(!sf.myRoleRevealed, dom.repeekSelect.value);
    });
    dom.repeekSelect.addEventListener('change', function () {
      setMyRoleContentVisible(false);
    });

    dom.btnTimerToggle.addEventListener('click', function () {
      if (sf.mode === 'online' && !sf.online.isHost) return;
      playSfx('playClick');
      sf.round.timerPaused = !sf.round.timerPaused;
      updateTimerDisplay();
      if (sf.mode === 'online' && sf.online.isHost) {
        Online.publish(
          {
            type: 'SF_TIMER_SYNC',
            remainingSec: sf.round.remainingSec,
            timerPaused: sf.round.timerPaused
          },
          1
        );
      }
    });

    dom.btnNextPrompt.addEventListener('click', function () {
      playSfx('playClick');
      sf.round.promptIdx += 1;
      renderCurrentPrompt();
    });

    dom.btnSharePrompt.addEventListener('click', function () {
      playSfx('playClick');
      const card = sf.round.promptDeck[sf.round.promptIdx % sf.round.promptDeck.length];
      if (card) sendChatMessage('🃏 คำถามชวนคุย: ' + card.text);
    });

    dom.btnScratchpadReset.addEventListener('click', function () {
      playSfx('playClick');
      sf.round.eliminatedSet.clear();
      renderScratchpad();
    });

    dom.playEmojiBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.emoji-btn');
      if (!btn) return;
      playSfx('playClick');
      sendChatMessage(btn.dataset.emoji);
    });
    dom.btnPlayChatSend.addEventListener('click', function () {
      sendChatMessage(dom.inputPlayChat.value);
      dom.inputPlayChat.value = '';
    });
    dom.inputPlayChat.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage(dom.inputPlayChat.value);
        dom.inputPlayChat.value = '';
      }
    });

    dom.btnStartVote.addEventListener('click', function () {
      playSfx('playClick');
      if (sf.mode === 'pass') {
        openVoteScreen(false);
      } else if (sf.online.isHost) {
        hostOpenVote(false);
      } else {
        Online.publish({ type: 'SF_OPEN_VOTE' }, 1);
        toast('ส่งคำขอเปิดโหวตแล้ว!');
      }
    });

    dom.btnOpenSpyGuess.addEventListener('click', function () {
      playSfx('playClick');
      if (sf.round.settings && sf.round.settings.undercover) return;
      if (!global.confirm('Spy ตัวจริงกำลังจะแสดงตัวและขอทายคำตอบพลิกชนะใช่ไหม? (ถ้าทายผิดชาวบ้านชนะทันที!)')) {
        return;
      }
      if (sf.mode === 'pass') {
        openSpyGuessScreen('', 'voluntary');
      } else if (sf.online.isHost) {
        hostTriggerVoluntarySpyGuess(sf.online.myId);
      } else {
        Online.publish({ type: 'SF_VOLUNTARY_SPY_GUESS' }, 1);
      }
    });

    dom.btnEndRoundNow.addEventListener('click', function () {
      if (sf.mode === 'online' && !sf.online.isHost) return;
      if (!global.confirm('ต้องการจบรอบและเฉลยความจริงเลยใช่ไหม?')) return;
      finishRoundAndComputeReveal('draw', '🎭 จบรอบและเฉลยบทบาททั้งหมด!', 'เฉลยก่อนเวลาหมดตามคำขอของผู้เล่น', []);
    });

    // Vote & Spy Guess Controls
    dom.btnConfirmVote.addEventListener('click', function () {
      if (!sf.selectedSuspectId) return;
      playSfx('playClick');
      if (sf.mode === 'pass') {
        resolveVotedOutPlayer(sf.selectedSuspectId);
      } else if (!sf.round.hasVotedLocal) {
        sf.round.hasVotedLocal = true;
        dom.btnConfirmVote.disabled = true;
        if (sf.online.isHost) {
          sf.round.votesByVoterId[sf.online.myId] = sf.selectedSuspectId;
          Online.publish({ type: 'SF_VOTE_UPDATE', votesByVoterId: sf.round.votesByVoterId }, 1);
          renderVoteSuspects();
          if (countValidVotes() >= sf.players.length) {
            hostFinalizeVote();
          }
        } else {
          Online.publish({ type: 'SF_CAST_VOTE', targetId: sf.selectedSuspectId }, 1);
          renderVoteSuspects();
          toast('ส่งผลโหวตแล้ว รอเพื่อนโหวตครบ...');
        }
      }
    });

    dom.btnHostFinalizeVote.addEventListener('click', function () {
      playSfx('playClick');
      hostFinalizeVote();
    });

    dom.btnCancelVote.addEventListener('click', function () {
      playSfx('playClick');
      if (sf.mode === 'pass') {
        enterPlayView(true);
      } else if (sf.online.isHost) {
        Online.publish({ type: 'SF_VOTE_CANCELLED', reason: 'หัวหน้าห้องกลับไปคุยกันต่อ' }, 1);
        enterPlayView(true);
      }
    });

    dom.btnConfirmSpyGuess.addEventListener('click', function () {
      if (!sf.selectedGuessId) return;
      playSfx('playClick');
      if (sf.mode === 'pass' || sf.online.isHost) {
        resolveSpyGuess(sf.selectedGuessId);
      } else {
        Online.publish({ type: 'SF_SPY_GUESS_SUBMIT', guessId: sf.selectedGuessId }, 1);
        dom.btnConfirmSpyGuess.disabled = true;
      }
    });

    dom.btnSkipSpyGuess.addEventListener('click', function () {
      playSfx('playClick');
      if (sf.mode === 'pass' || sf.online.isHost) {
        resolveSpyGuess('');
      } else {
        Online.publish({ type: 'SF_SPY_GUESS_SUBMIT', guessId: '' }, 1);
      }
    });

    // Reveal Actions
    dom.btnPlayNextRound.addEventListener('click', function () {
      playSfx('playClick');
      if (sf.mode === 'online') {
        if (!sf.online.isHost) return;
        if (sf.players.length >= 3) {
          hostStartOnlineRound();
        } else {
          Online.publish({ type: 'SF_RETURN_LOBBY', players: sf.players, reason: 'ผู้เล่นไม่ครบ 3 คน กรุณารอเพื่อนก่อนนะ' }, 1);
          broadcastRoomState();
          enterOnlineLobbyUi();
        }
      } else {
        startPassAndPlayRound(true);
      }
    });

    dom.btnBackSetup.addEventListener('click', function () {
      playSfx('playClick');
      if (sf.mode === 'online') {
        if (!sf.online.isHost) return;
        Online.publish({ type: 'SF_RETURN_LOBBY', players: sf.players }, 1);
        broadcastRoomState();
        enterOnlineLobbyUi();
      } else {
        syncSettingsVisibility(false);
        showSubview('pass-setup');
      }
    });

    dom.btnRevealHome.addEventListener('click', function () {
      playSfx('playClick');
      exitToSongQuizLobby();
    });

    // Support direct invite link #spyfall=ROOMCODE
    const hash = String(global.location.hash || '');
    const sfMatch = hash.match(/spyfall=([A-Za-z0-9]+)/);
    if (sfMatch && sfMatch[1] && Online) {
      const code = Online.normalizeRoomCode(sfMatch[1]);
      if (code) {
        openOnlineWithCode(code);
      }
    }
  }

  AniQuiz.Spyfall = {
    isActive: function () {
      return Boolean(sf.active);
    },
    handleHomeClick: handleHomeClick,
    setVolume: setVolume,
    openHub: openHub,
    openOnlineWithCode: openOnlineWithCode
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
