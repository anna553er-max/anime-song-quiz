(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});
  const doc = global.document;

  const SONGS = Array.isArray(AniQuiz.VTUBER_TH_SONGS) ? AniQuiz.VTUBER_TH_SONGS : [];
  const AGENCIES = Array.isArray(AniQuiz.VTUBER_TH_AGENCIES) ? AniQuiz.VTUBER_TH_AGENCIES : [];

  const PLAYER_COLORS = [
    '#38f2ff',
    '#ff4d94',
    '#ffd166',
    '#38e59a',
    '#b388ff',
    '#ff9f43',
    '#4cd137',
    '#00d2d3'
  ];

  const BUZZER_SLOTS = [
    { key: 'Q', code: 'KeyQ', color: '#38f2ff', defaultName: 'Player 1' },
    { key: 'P', code: 'KeyP', color: '#ff4d94', defaultName: 'Player 2' },
    { key: 'Z', code: 'KeyZ', color: '#ffd166', defaultName: 'Player 3' },
    { key: 'M', code: 'KeyM', color: '#38e59a', defaultName: 'Player 4' }
  ];

  const STORAGE_KEYS = {
    BEST_SCORE: 'aniquiz_vtuber_best_score',
    PLAYER_NAME: 'aniquiz_player_name'
  };

  const el = function (id) {
    return doc.getElementById(id);
  };

  const dom = {
    screen: el('screen-vtuber'),
    btnModeVtuber: el('btn-mode-vtuber'),
    lobbyTotalCount: el('vt-lobby-total-count'),

    // Hub
    viewHub: el('vt-view-hub'),
    hubTotalSummary: el('vt-hub-total-summary'),
    hubAgencyPills: el('vt-hub-agency-pills'),
    btnHubSolo: el('vt-btn-hub-solo'),
    btnHubBuzzer: el('vt-btn-hub-buzzer'),
    btnHubOnline: el('vt-btn-hub-online'),
    hubRoomCode: el('vt-hub-room-code'),
    btnHubJoinRoom: el('vt-btn-hub-join-room'),
    btnHubHome: el('vt-btn-hub-home'),

    // Setup
    viewSetup: el('vt-view-setup'),
    setupModeBadge: el('vt-setup-mode-badge'),
    setupTitle: el('vt-setup-title'),
    setupSubtitle: el('vt-setup-subtitle'),
    setupBuzzerWrap: el('vt-setup-buzzer-wrap'),
    setupPlayerCountGroup: el('vt-setup-player-count-group'),
    buzzerPlayersInputs: el('vt-buzzer-players-inputs'),
    setupAgencyGroup: el('vt-setup-agency-group'),
    countAll: el('vt-count-all'),
    countArp: el('vt-count-arp'),
    countPolygon: el('vt-count-polygon'),
    countPixela: el('vt-count-pixela'),
    setupQuiztypeGroup: el('vt-setup-quiztype-group'),
    setupRoundsGroup: el('vt-setup-rounds-group'),
    setupTimeGroup: el('vt-setup-time-group'),
    setupAnswerGroup: el('vt-setup-answer-group'),
    btnSetupBack: el('vt-btn-setup-back'),
    btnStartGame: el('vt-btn-start-game'),

    // Online entry
    viewOnlineEntry: el('vt-view-online-entry'),
    inputOnlineName: el('vt-input-online-name'),
    btnOnlineCreate: el('vt-btn-online-create'),
    inputOnlineRoomCode: el('vt-input-online-room-code'),
    btnOnlineJoin: el('vt-btn-online-join'),
    onlineConnectStatus: el('vt-online-connect-status'),
    btnOnlineEntryBack: el('vt-btn-online-entry-back'),

    // Online lobby
    viewOnlineLobby: el('vt-view-online-lobby'),
    onlineRoomCodeDisplay: el('vt-online-room-code-display'),
    onlineBrokerBadge: el('vt-online-broker-badge'),
    btnOnlineCopyCode: el('vt-btn-online-copy-code'),
    btnOnlineCopyLink: el('vt-btn-online-copy-link'),
    onlinePlayerCount: el('vt-online-player-count'),
    onlinePlayersList: el('vt-online-players-list'),
    onlineSettingsPanel: el('vt-online-settings-panel'),
    onlineAgencyGroup: el('vt-online-agency-group'),
    onlineQuiztypeGroup: el('vt-online-quiztype-group'),
    onlineRoundsGroup: el('vt-online-rounds-group'),
    onlineTimeGroup: el('vt-online-time-group'),
    onlineAnswerGroup: el('vt-online-answer-group'),
    onlineChatLog: el('vt-online-chat-log'),
    onlineEmojiBar: el('vt-online-emoji-bar'),
    inputOnlineChat: el('vt-input-online-chat'),
    btnOnlineChatSend: el('vt-btn-online-chat-send'),
    btnOnlineLeave: el('vt-btn-online-leave'),
    onlineWaitHostLabel: el('vt-online-wait-host-label'),
    btnOnlineStart: el('vt-btn-online-start'),

    // Game stage
    viewGame: el('vt-view-game'),
    hudRound: el('vt-hud-round'),
    hudModeBadge: el('vt-hud-mode-badge'),
    hudQuiztypeBadge: el('vt-hud-quiztype-badge'),
    hudSoloStats: el('vt-hud-solo-stats'),
    hudScore: el('vt-hud-score'),
    hudComboBadge: el('vt-hud-combo-badge'),
    hudTimerValue: el('vt-hud-timer-value'),
    hudTimerBar: el('vt-hud-timer-bar'),
    hudBuzzerScoreboard: el('vt-hud-buzzer-scoreboard'),
    onlineScoreboard: el('vt-online-scoreboard'),
    vinylDisc: el('vt-vinyl-disc'),
    discArt: el('vt-disc-art'),
    discMystery: el('vt-disc-mystery'),
    audioSourceBadge: el('vt-audio-source-badge'),
    questionPrompt: el('vt-question-prompt'),
    btnReplay: el('vt-btn-replay'),
    btnSkipRound: el('vt-btn-skip-round'),
    eqBars: el('vt-eq-bars'),
    audioCurrent: el('vt-audio-current'),
    audioProgressFill: el('vt-audio-progress-fill'),
    audioDuration: el('vt-audio-duration'),
    stageOverlay: el('vt-stage-overlay'),
    overlaySpinner: el('vt-overlay-spinner'),
    overlayText: el('vt-overlay-text'),
    overlayActions: el('vt-overlay-actions'),
    btnOverlayPlay: el('vt-btn-overlay-play'),
    btnOverlayRetry: el('vt-btn-overlay-retry'),
    buzzerZone: el('vt-buzzer-zone'),
    buzzActiveBanner: el('vt-buzz-active-banner'),
    activeBuzzerName: el('vt-active-buzzer-name'),
    buzzTimerValue: el('vt-buzz-timer-value'),
    buzzerButtonsGrid: el('vt-buzzer-buttons-grid'),
    choicesGrid: el('vt-choices-grid'),
    typingArea: el('vt-typing-area'),
    typingInput: el('vt-typing-input'),
    btnTypingSubmit: el('vt-btn-typing-submit'),
    autocompleteList: el('vt-autocomplete-list'),
    onlineWaitingBanner: el('vt-online-waiting-banner'),
    revealPanel: el('vt-reveal-panel'),
    revealVerdict: el('vt-reveal-verdict'),
    revealPoints: el('vt-reveal-points'),
    revealCover: el('vt-reveal-cover'),
    revealSongTitle: el('vt-reveal-song-title'),
    revealVtuber: el('vt-reveal-vtuber'),
    revealAgency: el('vt-reveal-agency'),
    revealYear: el('vt-reveal-year'),
    revealSource: el('vt-reveal-source'),
    revealOnlineAnswers: el('vt-reveal-online-answers'),
    revealOnlineAnswersList: el('vt-reveal-online-answers-list'),
    btnAppleMusic: el('vt-btn-apple-music'),
    btnNextRound: el('vt-btn-next-round'),

    // Results
    viewResults: el('vt-view-results'),
    resultsBadge: el('vt-results-badge'),
    resultsTitle: el('vt-results-title'),
    resultsSubtitle: el('vt-results-subtitle'),
    resultsSoloView: el('vt-results-solo-view'),
    resultRankGrade: el('vt-result-rank-grade'),
    resultFinalScore: el('vt-result-final-score'),
    resultNewRecord: el('vt-result-new-record'),
    resultAccuracy: el('vt-result-accuracy'),
    resultMaxCombo: el('vt-result-max-combo'),
    resultCorrectCount: el('vt-result-correct-count'),
    resultsPodiumView: el('vt-results-podium-view'),
    podiumList: el('vt-podium-list'),
    btnPlayAgain: el('vt-btn-play-again'),
    btnChangeMode: el('vt-btn-change-mode'),
    btnResultsHome: el('vt-btn-results-home')
  };

  const songById = new Map();
  SONGS.forEach(function (s) {
    songById.set(s.id, s);
  });

  const audio = new Audio();
  audio.preload = 'auto';

  const state = {
    view: 'hub',
    mode: 'solo', // 'solo' | 'buzzer' | 'online'
    phase: 'idle', // 'idle' | 'loading' | 'guessing' | 'buzzed' | 'revealed' | 'ended'
    volume: 0.7,
    settings: {
      agency: 'all',
      quizType: 'song', // 'song' | 'vtuber'
      rounds: 10,
      timeLimit: 20,
      answerMode: 'choice', // 'choice' | 'typing'
      playerCount: 2
    },
    playerNamesDraft: ['โอชิ 1', 'โอชิ 2', 'โอชิ 3', 'โอชิ 4'],
    players: [],
    buzzedPlayerIdx: -1,
    score: 0,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    matchSongs: [],
    reserveSongs: [],
    roundHistory: [],
    currentRoundIdx: 0,
    roundSong: null,
    roundPreview: null,
    roundChoices: [],
    roundLoadToken: 0,
    roundStartedAt: 0,
    timeLeft: 20,
    buzzTimeLeft: 7,
    roundTimerId: null,
    buzzTimerId: null,
    audioProgressId: null,
    acItems: [],
    acActiveIdx: -1,
    online: {
      active: false,
      isHost: false,
      roomCode: '',
      brokerName: '',
      clientId: '',
      playerName: 'ผู้เล่น',
      players: [],
      chat: [],
      matchActive: false,
      matchPlaylist: [],
      roundAnswers: new Map(),
      hasAnsweredCurrent: false,
      selectedChoiceId: '',
      pruneTimerId: null
    }
  };

  // ==================== SAFE CORE UTILITIES ====================
  function getApp() {
    return AniQuiz.App || {};
  }

  function getAPI() {
    return AniQuiz.API || null;
  }

  function getOnline() {
    return AniQuiz.Online || null;
  }

  function playSfx(methodName, arg) {
    const SFX = AniQuiz.SFX;
    if (SFX && typeof SFX[methodName] === 'function') {
      try {
        SFX[methodName](arg);
      } catch (_) {}
    }
  }

  function showToast(msg) {
    const app = getApp();
    if (typeof app.showToast === 'function') {
      app.showToast(msg);
    }
  }

  function stopMainQuizAudio() {
    const app = getApp();
    if (typeof app.stopQuizAudio === 'function') {
      app.stopQuizAudio();
    }
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readBestScore() {
    try {
      return Math.max(0, Number(global.localStorage.getItem(STORAGE_KEYS.BEST_SCORE) || 0));
    } catch (_) {
      return 0;
    }
  }

  function writeBestScore(val) {
    try {
      global.localStorage.setItem(STORAGE_KEYS.BEST_SCORE, String(val));
    } catch (_) {}
  }

  function readSavedName() {
    try {
      const val = String(global.localStorage.getItem(STORAGE_KEYS.PLAYER_NAME) || '').trim();
      return val || 'ผู้เล่น';
    } catch (_) {
      return 'ผู้เล่น';
    }
  }

  function savePlayerName(name) {
    try {
      if (name) global.localStorage.setItem(STORAGE_KEYS.PLAYER_NAME, name);
    } catch (_) {}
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

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return m + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFKC')
      .replace(/\s*\(feat\.[^)]*\)/gi, ' ')
      .replace(/['"`’‘“”!?.,:;~☆★♡♪♫()[\]{}\-_/\\&]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeBaseTitle(str) {
    const stripped = String(str || '')
      .replace(/\s*\([^)]*\)/g, ' ')
      .replace(/\s*\[[^\]]*\]/g, ' ');
    return normalizeText(stripped);
  }

  function isActive() {
    return Boolean(dom.screen && dom.screen.classList.contains('active'));
  }

  function setVolume(vol) {
    const numeric = Number(vol);
    if (!Number.isFinite(numeric)) return;
    state.volume = Math.max(0, Math.min(1, numeric));
    audio.volume = state.phase === 'buzzed' ? state.volume * 0.2 : state.volume;
  }

  function updateFeverGlow() {
    const active = isActive() && state.view === 'game' && state.mode === 'solo' && state.combo >= 4;
    if (doc.body) {
      doc.body.classList.toggle('fever-mode', active);
    }
  }

  // ==================== AUDIO ENGINE ====================
  function clearAllTimers() {
    if (state.roundTimerId !== null) {
      global.clearInterval(state.roundTimerId);
      state.roundTimerId = null;
    }
    if (state.buzzTimerId !== null) {
      global.clearInterval(state.buzzTimerId);
      state.buzzTimerId = null;
    }
    if (state.audioProgressId !== null) {
      global.clearInterval(state.audioProgressId);
      state.audioProgressId = null;
    }
  }

  function stopAudio() {
    clearAllTimers();
    audio.pause();
    audio.removeAttribute('src');
    try {
      audio.load();
    } catch (_) {}
    if (dom.vinylDisc) dom.vinylDisc.classList.remove('is-spinning');
    if (dom.eqBars) dom.eqBars.classList.add('eq-paused');
    if (dom.audioCurrent) dom.audioCurrent.textContent = '0:00';
    if (dom.audioDuration) dom.audioDuration.textContent = '0:30';
    if (dom.audioProgressFill) dom.audioProgressFill.style.width = '0%';
  }

  function startAudioProgressLoop() {
    if (state.audioProgressId !== null) {
      global.clearInterval(state.audioProgressId);
    }
    state.audioProgressId = global.setInterval(function () {
      if (!audio.src || audio.paused) return;
      const cur = audio.currentTime || 0;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
      if (dom.audioCurrent) dom.audioCurrent.textContent = formatSec(cur);
      if (dom.audioDuration) dom.audioDuration.textContent = formatSec(dur);
      if (dom.audioProgressFill) {
        const pct = Math.max(0, Math.min(100, (cur / dur) * 100));
        dom.audioProgressFill.style.width = pct.toFixed(1) + '%';
      }
    }, 120);
  }

  function playPreviewUrl(url) {
    if (!url) return Promise.reject(new Error('Empty preview URL'));
    const app = getApp();
    if (typeof app.getVolume === 'function') {
      const appVol = Number(app.getVolume());
      if (Number.isFinite(appVol)) state.volume = appVol;
    }
    audio.pause();
    audio.src = url;
    audio.currentTime = 0;
    audio.volume = state.phase === 'buzzed' ? state.volume * 0.2 : state.volume;
    const playPromise = audio.play();
    if (!playPromise || typeof playPromise.then !== 'function') {
      if (dom.vinylDisc) dom.vinylDisc.classList.add('is-spinning');
      if (dom.eqBars) dom.eqBars.classList.remove('eq-paused');
      startAudioProgressLoop();
      return Promise.resolve();
    }
    return playPromise.then(function () {
      if (dom.vinylDisc) dom.vinylDisc.classList.add('is-spinning');
      if (dom.eqBars) dom.eqBars.classList.remove('eq-paused');
      startAudioProgressLoop();
    });
  }

  function replayCurrentAudio() {
    if (!state.roundPreview || !state.roundPreview.previewUrl) return;
    hideStageOverlay();
    playPreviewUrl(state.roundPreview.previewUrl).catch(function () {
      showManualPlayOverlay();
    });
  }

  function showLoadingOverlay(msg) {
    if (!dom.stageOverlay) return;
    dom.stageOverlay.classList.remove('hidden');
    dom.overlaySpinner.classList.remove('hidden');
    dom.overlayActions.classList.add('hidden');
    dom.overlayText.textContent = msg || 'กำลังโหลดเสียงเพลง VTuber ไทยจาก Apple Music TH...';
  }

  function showManualPlayOverlay() {
    if (!dom.stageOverlay) return;
    dom.stageOverlay.classList.remove('hidden');
    dom.overlaySpinner.classList.add('hidden');
    dom.overlayActions.classList.remove('hidden');
    dom.btnOverlayRetry.classList.add('hidden');
    dom.overlayText.textContent = 'เบราว์เซอร์บล็อกการเล่นเสียงอัตโนมัติ กดปุ่มด้านล่างเพื่อฟังเพลงได้เลย!';
  }

  function showErrorOverlay(msg) {
    if (!dom.stageOverlay) return;
    dom.stageOverlay.classList.remove('hidden');
    dom.overlaySpinner.classList.add('hidden');
    dom.overlayActions.classList.remove('hidden');
    dom.btnOverlayRetry.classList.remove('hidden');
    dom.overlayText.textContent = msg || 'โหลดพรีวิวเพลงไม่สำเร็จ กดลองหาเพลงใหม่ได้เลย';
  }

  function hideStageOverlay() {
    if (dom.stageOverlay) dom.stageOverlay.classList.add('hidden');
  }

  // ==================== VIEW & SETUP CONTROLS ====================
  function showView(viewName) {
    state.view = viewName;
    const views = {
      hub: dom.viewHub,
      setup: dom.viewSetup,
      onlineEntry: dom.viewOnlineEntry,
      onlineLobby: dom.viewOnlineLobby,
      game: dom.viewGame,
      results: dom.viewResults
    };
    Object.keys(views).forEach(function (k) {
      if (views[k]) views[k].classList.toggle('hidden', k !== viewName);
    });
    updateFeverGlow();
  }

  function openHub() {
    stopMainQuizAudio();
    stopAudio();
    state.phase = 'idle';
    if (typeof getApp().showScreen === 'function') {
      getApp().showScreen('vtuber');
    }
    showView('hub');
  }

  function handleHomeClick() {
    if (state.online.active) {
      const ok = global.confirm('คุณอยู่ในห้องออนไลน์ VTuber หากกลับหน้าหลักจะออกจากห้องทันที ยืนยันไหม?');
      if (!ok) return;
      leaveOnlineRoom(false);
    } else if (state.view === 'game' && state.phase !== 'ended') {
      const ok = global.confirm('ต้องการออกจากรอบทายเพลง VTuber ปัจจุบันกลับหน้าหลักหรือไม่?');
      if (!ok) return;
    }
    stopAudio();
    state.phase = 'idle';
    if (doc.body) doc.body.classList.remove('fever-mode');
    if (typeof getApp().showScreen === 'function') {
      getApp().showScreen('lobby');
    }
  }

  function setPillGroupValue(groupEl, value, locked) {
    if (!groupEl) return;
    const strVal = String(value);
    groupEl.querySelectorAll('.pill-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.value === strVal);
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

  function renderBuzzerPlayerInputs() {
    if (!dom.buzzerPlayersInputs) return;
    dom.buzzerPlayersInputs.innerHTML = '';
    for (let i = 0; i < state.settings.playerCount; i++) {
      const slot = BUZZER_SLOTS[i];
      const item = doc.createElement('div');
      item.className = 'buzzer-input-item';

      const badge = doc.createElement('span');
      badge.className = 'player-key-badge';
      badge.style.background = slot.color;
      badge.textContent = slot.key;

      const input = doc.createElement('input');
      input.type = 'text';
      input.maxLength = 16;
      input.value = state.playerNamesDraft[i] || slot.defaultName;
      input.placeholder = slot.defaultName;
      input.addEventListener('input', function (e) {
        state.playerNamesDraft[i] = e.target.value;
      });

      item.appendChild(badge);
      item.appendChild(input);
      dom.buzzerPlayersInputs.appendChild(item);
    }
  }

  function openSetup(mode) {
    state.mode = mode;
    const isBuzzer = mode === 'buzzer';
    dom.setupBuzzerWrap.classList.toggle('hidden', !isBuzzer);

    if (isBuzzer) {
      dom.setupModeBadge.textContent = 'Buzzer Battle (2–4 คน)';
      dom.setupTitle.textContent = 'ศึกแย่งกดทายเพลง VTuber ไทย';
      dom.setupSubtitle.textContent = 'กดปุ่ม Q / P / Z / M หรือแตะปุ่มบนหน้าจอเพื่อชิงสิทธิ์ตอบ!';
      renderBuzzerPlayerInputs();
    } else {
      dom.setupModeBadge.textContent = 'Solo Challenge';
      dom.setupTitle.textContent = 'ทายเพลง VTuber ไทย (เล่นคนเดียว)';
      dom.setupSubtitle.textContent = 'ฟังพรีวิวแท้ Apple Music TH สะสมคอมโบและทำสถิติโอชิตัวจริง!';
    }

    setPillGroupValue(dom.setupPlayerCountGroup, state.settings.playerCount, false);
    setPillGroupValue(dom.setupAgencyGroup, state.settings.agency, false);
    setPillGroupValue(dom.setupQuiztypeGroup, state.settings.quizType, false);
    setPillGroupValue(dom.setupRoundsGroup, state.settings.rounds, false);
    setPillGroupValue(dom.setupTimeGroup, state.settings.timeLimit, false);
    setPillGroupValue(dom.setupAnswerGroup, state.settings.answerMode, false);

    if (typeof getApp().showScreen === 'function') {
      getApp().showScreen('vtuber');
    }
    showView('setup');
  }

  // ==================== SONG SELECTION & QUIZ ENGINE ====================
  function getPoolForAgency(agency) {
    if (!agency || agency === 'all') return SONGS.slice();
    const filtered = SONGS.filter(function (s) {
      return s.agency === agency;
    });
    return filtered.length >= 4 ? filtered : SONGS.slice();
  }

  function buildChoicesForSong(correctSong, pool) {
    const isVtuberMode = state.settings.quizType === 'vtuber';
    const picked = [correctSong];
    const usedIds = new Set([correctSong.id]);
    const usedLabels = new Set([
      normalizeText(isVtuberMode ? correctSong.vtuber : correctSong.songTitle)
    ]);

    function tryAddFrom(sourceList) {
      const shuffled = shuffleArray(sourceList);
      for (let i = 0; i < shuffled.length && picked.length < 4; i++) {
        const cand = shuffled[i];
        if (!cand || usedIds.has(cand.id)) continue;
        const labelKey = normalizeText(isVtuberMode ? cand.vtuber : cand.songTitle);
        if (!labelKey || usedLabels.has(labelKey)) continue;
        usedIds.add(cand.id);
        usedLabels.add(labelKey);
        picked.push(cand);
      }
    }

    tryAddFrom(pool);
    if (picked.length < 4) {
      tryAddFrom(SONGS);
    }

    return shuffleArray(picked);
  }

  function startMatchFromSetup() {
    if (SONGS.length < 4) {
      showToast('ยังไม่มีข้อมูลเพลง VTuber ไทยในระบบ');
      return;
    }

    const pool = getPoolForAgency(state.settings.agency);
    const shuffled = shuffleArray(pool);
    const actualRounds = Math.max(1, Math.min(state.settings.rounds, shuffled.length));

    state.matchSongs = shuffled.slice(0, actualRounds);
    state.reserveSongs = shuffled.slice(actualRounds);
    state.roundHistory = [];
    state.currentRoundIdx = 0;
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.correctCount = 0;

    if (state.mode === 'buzzer') {
      state.players = [];
      for (let i = 0; i < state.settings.playerCount; i++) {
        const slot = BUZZER_SLOTS[i];
        const rawName = (state.playerNamesDraft[i] || '').trim() || slot.defaultName;
        state.players.push({
          idx: i,
          key: slot.key,
          code: slot.code,
          color: slot.color,
          name: rawName,
          score: 0,
          streak: 0,
          lockedOut: false
        });
      }
    } else {
      state.players = [];
    }

    showView('game');
    startRound(0);
  }

  function updateHudHeader() {
    const total = state.online.active ? state.settings.rounds : state.matchSongs.length;
    dom.hudRound.textContent = 'ข้อ ' + (state.currentRoundIdx + 1) + ' / ' + Math.max(1, total);

    const modeLabels = { solo: 'Solo VTuber', buzzer: 'Buzzer Party', online: 'Online VTuber' };
    dom.hudModeBadge.textContent = modeLabels[state.mode] || 'VTuber';
    dom.hudQuiztypeBadge.textContent =
      state.settings.quizType === 'vtuber' ? 'ทาย VTuber / ยูนิต' : 'ทายชื่อเพลง';

    const showSolo = state.mode === 'solo';
    dom.hudSoloStats.classList.toggle('hidden', !showSolo);
    if (showSolo) {
      dom.hudScore.textContent = state.score.toLocaleString();
      if (state.combo >= 2) {
        dom.hudComboBadge.textContent = state.combo + 'x COMBO';
        dom.hudComboBadge.classList.remove('hidden');
      } else {
        dom.hudComboBadge.classList.add('hidden');
      }
    }

    dom.questionPrompt.textContent =
      state.settings.quizType === 'vtuber'
        ? '🎤 ฟังเพลงแล้วทายว่า VTuber / ยูนิตไหนเป็นคนร้อง!'
        : '🎵 ฟังเพลงแล้วทายชื่อเพลง VTuber ไทย!';

    updateTimerDisplay(state.timeLeft, state.settings.timeLimit);
    updateFeverGlow();
  }

  function updateTimerDisplay(leftSec, maxSec) {
    const safeMax = Math.max(1, Number(maxSec) || 20);
    const clamped = Math.max(0, Number(leftSec) || 0);
    dom.hudTimerValue.textContent = clamped + 's';
    dom.hudTimerBar.style.width = ((clamped / safeMax) * 100).toFixed(1) + '%';
    dom.hudTimerBar.classList.toggle('is-danger', clamped <= 5);
  }

  function renderBuzzerUi() {
    const isBuzzer = state.mode === 'buzzer';
    dom.hudBuzzerScoreboard.classList.toggle('hidden', !isBuzzer);
    dom.buzzerZone.classList.toggle('hidden', !isBuzzer);
    if (!isBuzzer) return;

    dom.hudBuzzerScoreboard.innerHTML = '';
    dom.buzzerButtonsGrid.innerHTML = '';

    state.players.forEach(function (p, idx) {
      const card = doc.createElement('div');
      card.className = 'score-pill-card';
      if (state.buzzedPlayerIdx === idx) card.classList.add('is-buzzed');
      if (p.lockedOut) card.classList.add('is-locked');
      card.innerHTML =
        '<span class="score-pill-name">' +
        '<span class="color-dot" style="background:' + p.color + '"></span>' +
        '<span>' + escapeHtml(p.name) + '</span>' +
        '</span>' +
        '<strong class="mono-num">' + p.score.toLocaleString() + '</strong>';
      dom.hudBuzzerScoreboard.appendChild(card);

      const bz = doc.createElement('button');
      bz.type = 'button';
      bz.className = 'buzzer-btn';
      bz.style.borderColor = p.color;
      bz.disabled = state.phase !== 'guessing' || p.lockedOut;
      bz.innerHTML =
        '<span class="bz-key" style="background:' + p.color + '">ปุ่ม ' + p.key + '</span>' +
        '<span class="bz-name">' + escapeHtml(p.name) + '</span>' +
        '<small>' + (p.lockedOut ? 'ถูกล็อกรอบนี้' : 'แตะ / กดคีย์') + '</small>';
      bz.addEventListener('click', function () {
        triggerBuzz(idx);
      });
      dom.buzzerButtonsGrid.appendChild(bz);
    });

    const isBuzzed = state.phase === 'buzzed' && state.buzzedPlayerIdx >= 0;
    dom.buzzActiveBanner.classList.toggle('hidden', !isBuzzed);
    if (isBuzzed) {
      dom.activeBuzzerName.textContent = state.players[state.buzzedPlayerIdx].name;
      dom.buzzTimerValue.textContent = state.buzzTimeLeft + 's';
    }
  }

  function renderChoices(choices) {
    dom.choicesGrid.innerHTML = '';
    const isVtuberMode = state.settings.quizType === 'vtuber';
    const disabledByBuzzer = state.mode === 'buzzer' && state.phase !== 'buzzed';

    choices.forEach(function (song, idx) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.songId = song.id;
      btn.disabled = state.phase === 'loading' || state.phase === 'revealed' || disabledByBuzzer;

      const posterWrap = doc.createElement('div');
      posterWrap.className = 'choice-poster vt-choice-cover is-loading';

      const keyTag = doc.createElement('span');
      keyTag.className = 'choice-key';
      keyTag.textContent = String(idx + 1);
      posterWrap.appendChild(keyTag);

      const fallbackIcon = doc.createElement('span');
      fallbackIcon.className = 'choice-poster-fallback';
      fallbackIcon.textContent = isVtuberMode ? '🎤' : '🎵';
      posterWrap.appendChild(fallbackIcon);

      if (song.artworkUrl) {
        const img = doc.createElement('img');
        img.className = 'choice-poster-img';
        img.alt = isVtuberMode ? song.vtuber : song.songTitle;
        img.loading = 'eager';
        img.onload = function () {
          posterWrap.classList.remove('is-loading');
          img.classList.add('is-loaded');
        };
        img.onerror = function () {
          posterWrap.classList.remove('is-loading');
          img.remove();
        };
        img.src = song.artworkUrl;
        posterWrap.appendChild(img);
      } else {
        posterWrap.classList.remove('is-loading');
      }

      const textCol = doc.createElement('div');
      textCol.className = 'choice-text';

      const mainEl = doc.createElement('span');
      mainEl.className = 'choice-anime';
      mainEl.textContent = isVtuberMode ? song.vtuber : song.songTitle;

      const subEl = doc.createElement('span');
      subEl.className = 'choice-sub';
      subEl.textContent = isVtuberMode
        ? song.agencyLabel + ' • ปี ' + song.year
        : song.agencyLabel + ' • ' + song.vtuber;

      textCol.appendChild(mainEl);
      textCol.appendChild(subEl);

      btn.appendChild(posterWrap);
      btn.appendChild(textCol);

      btn.addEventListener('click', function () {
        handleChoiceSubmit(song, btn);
      });

      dom.choicesGrid.appendChild(btn);
    });
  }

  function setAnswerControlsEnabled(enabled) {
    const isChoice = state.settings.answerMode === 'choice';
    dom.choicesGrid.classList.toggle('hidden', !isChoice);
    dom.typingArea.classList.toggle('hidden', isChoice);

    if (isChoice) {
      dom.choicesGrid.querySelectorAll('.choice-btn').forEach(function (btn) {
        btn.disabled = !enabled || btn.classList.contains('is-eliminated');
      });
    } else {
      dom.typingInput.disabled = !enabled;
      dom.btnTypingSubmit.disabled = !enabled;
      if (enabled) {
        dom.typingInput.focus();
      } else {
        hideAutocomplete();
      }
    }
  }

  function startRound(idx) {
    const song = state.matchSongs[idx];
    if (!song) {
      finishMatch();
      return;
    }

    state.currentRoundIdx = idx;
    state.roundSong = song;
    state.roundPreview = null;
    state.roundChoices = [];
    state.phase = 'loading';
    state.timeLeft = state.settings.timeLimit;
    state.buzzTimeLeft = 7;
    state.buzzedPlayerIdx = -1;
    state.online.hasAnsweredCurrent = false;
    state.online.selectedChoiceId = '';

    if (state.mode === 'buzzer') {
      state.players.forEach(function (p) {
        p.lockedOut = false;
      });
    }

    stopAudio();
    dom.discArt.classList.add('hidden');
    dom.discMystery.classList.remove('hidden');
    dom.revealPanel.classList.add('hidden');
    dom.revealOnlineAnswers.classList.add('hidden');
    dom.onlineWaitingBanner.classList.add('hidden');
    dom.typingInput.value = '';
    hideAutocomplete();
    dom.audioSourceBadge.textContent = 'Apple Music TH';

    const pool = getPoolForAgency(state.settings.agency);
    state.roundChoices = buildChoicesForSong(song, pool);
    renderChoices(state.roundChoices);
    renderBuzzerUi();
    updateHudHeader();
    setAnswerControlsEnabled(false);

    if (state.online.active) {
      dom.onlineScoreboard.classList.remove('hidden');
      renderOnlineScoreboard();
      dom.btnSkipRound.classList.add('hidden');
    } else {
      dom.onlineScoreboard.classList.add('hidden');
      dom.btnSkipRound.classList.remove('hidden');
    }

    loadRoundAudioWithFallback(song, idx, 0);
  }

  function loadRoundAudioWithFallback(song, roundIdx, attemptCount) {
    const token = ++state.roundLoadToken;
    const API = getAPI();
    if (!API || typeof API.fetchSongPreview !== 'function') {
      showErrorOverlay('ไม่พบโมดูลเล่นเสียง API');
      return;
    }

    showLoadingOverlay('กำลังดึงพรีวิวแท้ Apple Music TH (' + song.agencyLabel + ')...');

    API.fetchSongPreview(song)
      .then(function (preview) {
        if (token !== state.roundLoadToken || state.currentRoundIdx !== roundIdx) return;
        state.roundPreview = preview;
        dom.audioSourceBadge.textContent = preview.source || 'iTunes TH';

        if (!song.artworkUrl && preview.artworkUrl) {
          song.artworkUrl = preview.artworkUrl;
        }

        beginRoundGuessingPhase();

        playPreviewUrl(preview.previewUrl)
          .then(function () {
            if (token !== state.roundLoadToken) return;
            hideStageOverlay();
          })
          .catch(function () {
            if (token !== state.roundLoadToken) return;
            showManualPlayOverlay();
          });

        // Pre-fetch next round quietly
        if (!state.online.active && state.matchSongs[roundIdx + 1]) {
          API.fetchSongPreview(state.matchSongs[roundIdx + 1]).catch(function () {});
        }
      })
      .catch(function () {
        if (token !== state.roundLoadToken || state.currentRoundIdx !== roundIdx) return;
        if (!state.online.active && attemptCount < 8 && state.reserveSongs.length > 0) {
          const replacement = state.reserveSongs.shift();
          state.matchSongs[roundIdx] = replacement;
          state.roundSong = replacement;
          const pool = getPoolForAgency(state.settings.agency);
          state.roundChoices = buildChoicesForSong(replacement, pool);
          renderChoices(state.roundChoices);
          loadRoundAudioWithFallback(replacement, roundIdx, attemptCount + 1);
          return;
        }
        if (attemptCount < 2) {
          loadRoundAudioWithFallback(song, roundIdx, attemptCount + 1);
          return;
        }
        showErrorOverlay('ไม่สามารถโหลดเสียงเพลง "' + song.songTitle + '" ได้ ลองกดหาเพลงใหม่เลย');
      });
  }

  function beginRoundGuessingPhase() {
    state.phase = 'guessing';
    state.roundStartedAt = Date.now();
    state.timeLeft = state.settings.timeLimit;
    updateTimerDisplay(state.timeLeft, state.settings.timeLimit);

    if (state.mode === 'buzzer') {
      renderBuzzerUi();
      setAnswerControlsEnabled(false);
    } else {
      setAnswerControlsEnabled(true);
    }

    if (state.roundTimerId !== null) {
      global.clearInterval(state.roundTimerId);
    }

    state.roundTimerId = global.setInterval(function () {
      if (state.phase === 'buzzed') return;
      if (state.phase !== 'guessing') return;

      state.timeLeft -= 1;
      updateTimerDisplay(state.timeLeft, state.settings.timeLimit);
      if (state.timeLeft > 0 && state.timeLeft <= 5) {
        playSfx('playTick', true);
      }

      if (state.timeLeft <= 0) {
        global.clearInterval(state.roundTimerId);
        state.roundTimerId = null;
        if (state.online.active) {
          if (state.online.isHost) {
            hostRevealOnlineRound();
          }
        } else {
          handleSoloOrBuzzerTimeout();
        }
      }
    }, 1000);
  }

  // ==================== BUZZER LOGIC ====================
  function triggerBuzz(playerIdx) {
    if (state.mode !== 'buzzer' || state.phase !== 'guessing') return;
    const p = state.players[playerIdx];
    if (!p || p.lockedOut) return;

    playSfx('playBuzzer', playerIdx);
    state.phase = 'buzzed';
    state.buzzedPlayerIdx = playerIdx;
    state.buzzTimeLeft = 7;
    audio.volume = state.volume * 0.2;

    renderBuzzerUi();
    setAnswerControlsEnabled(true);

    if (state.buzzTimerId !== null) {
      global.clearInterval(state.buzzTimerId);
    }

    state.buzzTimerId = global.setInterval(function () {
      if (state.phase !== 'buzzed') return;
      state.buzzTimeLeft -= 1;
      dom.buzzTimerValue.textContent = state.buzzTimeLeft + 's';
      if (state.buzzTimeLeft > 0 && state.buzzTimeLeft <= 3) {
        playSfx('playTick', true);
      }
      if (state.buzzTimeLeft <= 0) {
        global.clearInterval(state.buzzTimerId);
        state.buzzTimerId = null;
        handleBuzzerWrongOrTimeout('หมดเวลาตอบของ ' + p.name + '!');
      }
    }, 1000);
  }

  function handleBuzzerWrongOrTimeout(reasonMsg, clickedBtn) {
    const p = state.players[state.buzzedPlayerIdx];
    playSfx('playWrong');
    if (clickedBtn) {
      clickedBtn.classList.add('is-wrong', 'is-eliminated');
      clickedBtn.disabled = true;
    }
    if (p) {
      p.lockedOut = true;
      p.streak = 0;
    }
    showToast(reasonMsg);

    const anyRemaining = state.players.some(function (pl) {
      return !pl.lockedOut;
    });

    if (!anyRemaining) {
      revealRound({
        correct: false,
        points: 0,
        verdictText: 'ไม่มีใครตอบถูกเลย!'
      });
      return;
    }

    state.phase = 'guessing';
    state.buzzedPlayerIdx = -1;
    audio.volume = state.volume;
    renderBuzzerUi();
    setAnswerControlsEnabled(false);
  }

  // ==================== ANSWER EVALUATION & REVEAL ====================
  function checkTypingCorrect(rawInput, song) {
    const userNorm = normalizeText(rawInput);
    const userBase = normalizeBaseTitle(rawInput);
    if (!userNorm) return false;

    if (state.settings.quizType === 'vtuber') {
      const vtNorm = normalizeText(song.vtuber);
      const artNorm = normalizeText(song.artist);
      if (userNorm === vtNorm || userNorm === artNorm) return true;
      const parts = String(song.vtuber || '').split(/[,&]+/);
      return parts.some(function (part) {
        const pNorm = normalizeText(part);
        return pNorm.length >= 3 && pNorm === userNorm;
      });
    }

    const titleNorm = normalizeText(song.songTitle);
    const titleBase = normalizeBaseTitle(song.songTitle);
    return (
      userNorm === titleNorm ||
      userBase === titleBase ||
      (titleBase.length >= 3 && userNorm === titleBase)
    );
  }

  function calcRoundPoints(streak, elapsedSec, maxSec) {
    const ratio = Math.max(0, 1 - elapsedSec / Math.max(1, maxSec));
    const speedBonus = Math.round(ratio * 100);
    const comboBonus = Math.min(50, Math.max(0, streak - 1) * 10);
    return 100 + speedBonus + comboBonus;
  }

  function handleChoiceSubmit(pickedSong, btnEl) {
    if (state.online.active) {
      submitOnlineAnswer({
        choiceId: pickedSong.id,
        answerText:
          state.settings.quizType === 'vtuber'
            ? pickedSong.vtuber
            : pickedSong.songTitle
      }, btnEl);
      return;
    }

    if (state.mode === 'solo' && state.phase !== 'guessing') return;
    if (state.mode === 'buzzer' && state.phase !== 'buzzed') return;

    const isVtuberMode = state.settings.quizType === 'vtuber';
    const isCorrect =
      pickedSong.id === state.roundSong.id ||
      normalizeText(isVtuberMode ? pickedSong.vtuber : pickedSong.songTitle) ===
        normalizeText(isVtuberMode ? state.roundSong.vtuber : state.roundSong.songTitle);

    if (state.mode === 'buzzer') {
      if (state.buzzTimerId !== null) {
        global.clearInterval(state.buzzTimerId);
        state.buzzTimerId = null;
      }
      const buzzedPlayer = state.players[state.buzzedPlayerIdx];
      if (isCorrect && buzzedPlayer) {
        buzzedPlayer.streak += 1;
        const pts = calcRoundPoints(
          buzzedPlayer.streak,
          state.settings.timeLimit - state.timeLeft,
          state.settings.timeLimit
        );
        buzzedPlayer.score += pts;
        playSfx('playCorrect', buzzedPlayer.streak);
        btnEl.classList.add('is-correct');
        revealRound({
          correct: true,
          points: pts,
          verdictText: buzzedPlayer.name + ' ตอบถูก! (+' + pts + ' แต้ม)'
        });
      } else {
        handleBuzzerWrongOrTimeout((buzzedPlayer ? buzzedPlayer.name : 'ผู้เล่น') + ' ตอบผิด!', btnEl);
      }
      return;
    }

    // Solo mode
    if (isCorrect) {
      state.combo += 1;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      state.correctCount += 1;
      const pts = calcRoundPoints(
        state.combo,
        state.settings.timeLimit - state.timeLeft,
        state.settings.timeLimit
      );
      state.score += pts;
      playSfx('playCorrect', state.combo);
      btnEl.classList.add('is-correct');
      revealRound({
        correct: true,
        points: pts,
        verdictText: state.combo >= 2 ? 'ถูกต้อง! (' + state.combo + 'x Combo!)' : '✓ ถูกต้อง!'
      });
    } else {
      state.combo = 0;
      playSfx('playWrong');
      btnEl.classList.add('is-wrong');
      revealRound({
        correct: false,
        points: 0,
        verdictText: '✗ เสียดาย ผิดนิดเดียว!'
      });
    }
  }

  function submitTypingAnswer() {
    const raw = String(dom.typingInput.value || '').trim();
    if (!raw) return;

    if (state.online.active) {
      submitOnlineAnswer({ choiceId: '', answerText: raw }, null);
      return;
    }

    if (state.mode === 'solo' && state.phase !== 'guessing') return;
    if (state.mode === 'buzzer' && state.phase !== 'buzzed') return;

    const isCorrect = checkTypingCorrect(raw, state.roundSong);
    if (state.mode === 'buzzer') {
      if (state.buzzTimerId !== null) {
        global.clearInterval(state.buzzTimerId);
        state.buzzTimerId = null;
      }
      const buzzedPlayer = state.players[state.buzzedPlayerIdx];
      if (isCorrect && buzzedPlayer) {
        buzzedPlayer.streak += 1;
        const pts = calcRoundPoints(
          buzzedPlayer.streak,
          state.settings.timeLimit - state.timeLeft,
          state.settings.timeLimit
        );
        buzzedPlayer.score += pts;
        playSfx('playCorrect', buzzedPlayer.streak);
        revealRound({
          correct: true,
          points: pts,
          verdictText: buzzedPlayer.name + ' พิมพ์ถูก! (+' + pts + ' แต้ม)'
        });
      } else {
        handleBuzzerWrongOrTimeout((buzzedPlayer ? buzzedPlayer.name : 'ผู้เล่น') + ' พิมพ์ผิด!');
      }
      return;
    }

    if (isCorrect) {
      state.combo += 1;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      state.correctCount += 1;
      const pts = calcRoundPoints(
        state.combo,
        state.settings.timeLimit - state.timeLeft,
        state.settings.timeLimit
      );
      state.score += pts;
      playSfx('playCorrect', state.combo);
      revealRound({
        correct: true,
        points: pts,
        verdictText: state.combo >= 2 ? 'ถูกต้อง! (' + state.combo + 'x Combo!)' : '✓ ถูกต้อง!'
      });
    } else {
      state.combo = 0;
      playSfx('playWrong');
      revealRound({
        correct: false,
        points: 0,
        verdictText: '✗ ไม่ตรง ลองฟังใหม่รอบหน้านะ'
      });
    }
  }

  function handleSoloOrBuzzerTimeout() {
    playSfx('playWrong');
    if (state.mode === 'solo') state.combo = 0;
    revealRound({
      correct: false,
      points: 0,
      verdictText: '⏱ หมดเวลา!'
    });
  }

  function skipCurrentRound() {
    if (state.online.active || state.phase === 'revealed' || state.phase === 'ended') return;
    clearAllTimers();
    playSfx('playClick');
    if (state.mode === 'solo') state.combo = 0;
    revealRound({
      correct: false,
      points: 0,
      verdictText: 'ข้ามข้อนี้ →'
    });
  }

  function highlightCorrectChoice() {
    if (!state.roundSong) return;
    const targetId = state.roundSong.id;
    const isVtuber = state.settings.quizType === 'vtuber';
    const targetNorm = normalizeText(isVtuber ? state.roundSong.vtuber : state.roundSong.songTitle);

    dom.choicesGrid.querySelectorAll('.choice-btn').forEach(function (btn) {
      const id = btn.dataset.songId;
      const cand = songById.get(id);
      const candNorm = cand
        ? normalizeText(isVtuber ? cand.vtuber : cand.songTitle)
        : '';
      if (id === targetId || (targetNorm && candNorm === targetNorm)) {
        btn.classList.add('is-correct');
      }
    });
  }

  function revealRound(info) {
    clearAllTimers();
    state.phase = 'revealed';
    audio.volume = state.volume;
    setAnswerControlsEnabled(false);
    hideAutocomplete();
    hideStageOverlay();
    dom.buzzActiveBanner.classList.add('hidden');

    if (state.mode === 'buzzer') {
      renderBuzzerUi();
    }

    highlightCorrectChoice();

    const song = state.roundSong;
    const coverUrl = song.artworkUrl || (state.roundPreview && state.roundPreview.artworkUrl) || '';

    if (coverUrl) {
      dom.discArt.src = coverUrl;
      dom.discArt.classList.remove('hidden');
      dom.discMystery.classList.add('hidden');
      dom.revealCover.src = coverUrl;
      dom.revealCover.classList.remove('hidden');
    } else {
      dom.revealCover.classList.add('hidden');
    }

    dom.revealVerdict.textContent = info.verdictText || 'เฉลยคำตอบ';
    dom.revealVerdict.className = 'reveal-verdict ' + (info.correct ? 'is-win' : 'is-lose');
    dom.revealPoints.textContent = (info.points > 0 ? '+' : '') + Number(info.points || 0).toLocaleString() + ' pts';

    dom.revealSongTitle.textContent = song.songTitle;
    dom.revealVtuber.textContent = '🎤 ' + song.vtuber + (song.artist && song.artist !== song.vtuber ? ' (' + song.artist + ')' : '');
    dom.revealAgency.textContent = song.agencyLabel || 'Thai VTuber';
    dom.revealYear.textContent = 'ปี ' + song.year;
    dom.revealSource.textContent = (state.roundPreview && state.roundPreview.source) || 'iTunes TH';

    const storeHref =
      (state.roundPreview && state.roundPreview.storeUrl) ||
      'https://music.apple.com/th/search?term=' + encodeURIComponent(song.vtuber + ' ' + song.songTitle);
    dom.btnAppleMusic.href = storeHref;

    state.roundHistory.push({
      songId: song.id,
      correct: Boolean(info.correct),
      points: Number(info.points || 0)
    });

    if (state.online.active) {
      renderRevealOnlineAnswers(info.onlineAnswers || []);
      renderOnlineScoreboard();
      dom.btnNextRound.classList.toggle('hidden', !state.online.isHost);
      const isLast = state.currentRoundIdx + 1 >= state.settings.rounds;
      dom.btnNextRound.textContent = isLast ? 'ดูสรุปผล 🏆' : 'ข้อถัดไป (Enter) →';
    } else {
      dom.revealOnlineAnswers.classList.add('hidden');
      dom.btnNextRound.classList.remove('hidden');
      const isLast = state.currentRoundIdx + 1 >= state.matchSongs.length;
      dom.btnNextRound.textContent = isLast ? 'ดูสรุปผล 🏆' : 'ข้อถัดไป (Enter) →';
    }

    updateHudHeader();
    dom.revealPanel.classList.remove('hidden');
  }

  function advanceToNextRound() {
    if (state.phase !== 'revealed') return;
    playSfx('playClick');

    if (state.online.active) {
      if (!state.online.isHost) return;
      const nextIdx = state.currentRoundIdx + 1;
      if (nextIdx >= state.settings.rounds) {
        hostFinishOnlineMatch();
      } else {
        hostStartOnlineRound(nextIdx);
      }
      return;
    }

    const nextIdx = state.currentRoundIdx + 1;
    if (nextIdx >= state.matchSongs.length) {
      finishMatch();
    } else {
      startRound(nextIdx);
    }
  }

  function getSoloRank(score, rounds) {
    const maxTheoretical = Math.max(1, rounds * 200);
    const ratio = score / maxTheoretical;
    if (ratio >= 0.85) return 'SSS';
    if (ratio >= 0.72) return 'S';
    if (ratio >= 0.55) return 'A';
    if (ratio >= 0.35) return 'B';
    return 'C';
  }

  function finishMatch() {
    stopAudio();
    state.phase = 'ended';
    updateFeverGlow();
    playSfx('playFanfare');

    showView('results');
    dom.resultsSoloView.classList.add('hidden');
    dom.resultsPodiumView.classList.add('hidden');

    if (state.mode === 'solo') {
      const total = Math.max(1, state.roundHistory.length);
      const acc = Math.round((state.correctCount / total) * 100);
      const grade = getSoloRank(state.score, total);
      const prevBest = readBestScore();
      const isNew = state.score > 0 && state.score > prevBest;
      if (isNew) writeBestScore(state.score);

      dom.resultsBadge.textContent = 'Solo VTuber Results';
      dom.resultsTitle.textContent = '🎉 จบรอบทายเพลง VTuber ไทยแล้ว!';
      dom.resultsSubtitle.textContent = 'ระดับสายโอชิของคุณคือ Rank ' + grade;
      dom.resultRankGrade.textContent = grade;
      dom.resultFinalScore.textContent = state.score.toLocaleString();
      dom.resultNewRecord.classList.toggle('hidden', !isNew);
      dom.resultAccuracy.textContent = acc + '%';
      dom.resultMaxCombo.textContent = state.maxCombo + 'x';
      dom.resultCorrectCount.textContent = state.correctCount + ' / ' + total;
      dom.resultsSoloView.classList.remove('hidden');
      dom.btnPlayAgain.textContent = 'เล่นอีกรอบ ↻';
      dom.btnPlayAgain.classList.remove('hidden');
    } else {
      const list = (state.online.active ? state.online.players : state.players)
        .slice()
        .sort(function (a, b) {
          return b.score - a.score;
        });
      const champ = list[0];
      dom.resultsBadge.textContent = state.online.active ? 'Online VTuber Podium' : 'Buzzer Party Podium';
      dom.resultsTitle.textContent = champ ? '🏆 ผู้ชนะคือ ' + champ.name + '!' : 'จบเกมแล้ว!';
      dom.resultsSubtitle.textContent = 'จัดอันดับสุดยอดแฟนพันธุ์แท้ VTuber ไทย';
      dom.podiumList.innerHTML = '';

      const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣'];
      list.forEach(function (p, idx) {
        const row = doc.createElement('div');
        row.className = 'podium-row' + (idx === 0 ? ' rank-1' : '');
        row.innerHTML =
          '<div class="score-pill-name">' +
          '<span>' + (medals[idx] || idx + 1) + '</span>' +
          '<span class="color-dot" style="background:' + (p.color || '#38f2ff') + '"></span>' +
          '<strong>' + escapeHtml(p.name) + '</strong>' +
          '</div>' +
          '<strong class="mono-num">' + Number(p.score || 0).toLocaleString() + ' แต้ม</strong>';
        dom.podiumList.appendChild(row);
      });
      dom.resultsPodiumView.classList.remove('hidden');

      if (state.online.active) {
        dom.btnPlayAgain.textContent = 'กลับห้องออนไลน์ไปเล่นต่อ ↻';
        dom.btnPlayAgain.classList.toggle('hidden', !state.online.isHost);
      } else {
        dom.btnPlayAgain.textContent = 'เล่นอีกรอบ ↻';
        dom.btnPlayAgain.classList.remove('hidden');
      }
    }
  }

  // ==================== AUTOCOMPLETE ====================
  function getAutocompleteOptions(query) {
    const q = normalizeText(query);
    if (!q) return [];

    const isVtuberMode = state.settings.quizType === 'vtuber';
    const seen = new Set();
    const out = [];

    for (let i = 0; i < SONGS.length; i++) {
      const s = SONGS[i];
      const primary = isVtuberMode ? s.vtuber : s.songTitle;
      const secondary = isVtuberMode ? s.agencyLabel : s.vtuber;
      const hay = normalizeText(primary + ' ' + s.artist + ' ' + secondary);
      if (hay.indexOf(q) === -1) continue;
      const key = normalizeText(primary);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ label: primary, meta: secondary });
      if (out.length >= 8) break;
    }
    return out;
  }

  function renderAutocomplete() {
    if (!dom.autocompleteList || state.settings.answerMode !== 'typing') return;
    const val = dom.typingInput.value;
    const items = getAutocompleteOptions(val);
    state.acItems = items;
    state.acActiveIdx = -1;

    if (items.length === 0 || state.phase === 'revealed' || dom.typingInput.disabled) {
      hideAutocomplete();
      return;
    }

    dom.autocompleteList.innerHTML = '';
    items.forEach(function (item, idx) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'ac-item';
      btn.innerHTML =
        '<span>' + escapeHtml(item.label) + '</span>' +
        '<small>' + escapeHtml(item.meta) + '</small>';
      btn.addEventListener('mousedown', function (e) {
        e.preventDefault();
        dom.typingInput.value = item.label;
        hideAutocomplete();
        submitTypingAnswer();
      });
      btn.addEventListener('mouseenter', function () {
        state.acActiveIdx = idx;
        highlightAutocompleteRow();
      });
      dom.autocompleteList.appendChild(btn);
    });
    dom.autocompleteList.classList.remove('hidden');
  }

  function highlightAutocompleteRow() {
    dom.autocompleteList.querySelectorAll('.ac-item').forEach(function (elRow, idx) {
      elRow.classList.toggle('active', idx === state.acActiveIdx);
    });
  }

  function hideAutocomplete() {
    if (dom.autocompleteList) {
      dom.autocompleteList.classList.add('hidden');
      dom.autocompleteList.innerHTML = '';
    }
    state.acItems = [];
    state.acActiveIdx = -1;
  }

  // ==================== ONLINE ROOM ENGINE ====================
  function updateOnlineStatus(msg, isError) {
    if (!dom.onlineConnectStatus) return;
    if (!msg) {
      dom.onlineConnectStatus.classList.add('hidden');
      return;
    }
    dom.onlineConnectStatus.textContent = msg;
    dom.onlineConnectStatus.classList.remove('hidden');
    dom.onlineConnectStatus.style.color = isError ? '#ff5c7a' : '#38f2ff';
  }

  function openOnlineEntry(prefillCode) {
    dom.inputOnlineName.value = readSavedName();
    dom.inputOnlineRoomCode.value = prefillCode || '';
    updateOnlineStatus('');
    if (typeof getApp().showScreen === 'function') {
      getApp().showScreen('vtuber');
    }
    showView('onlineEntry');
  }

  function openOnlineWithCode(code) {
    const Online = getOnline();
    if (!Online) return;
    const normalized = Online.normalizeRoomCode(code);
    if (!normalized) return;
    openOnlineEntry(normalized);
  }

  function appendOnlineChat(sender, text, color, isSystem) {
    state.online.chat.push({
      sender: sender,
      text: text,
      color: color || '#38f2ff',
      isSystem: Boolean(isSystem)
    });
    if (state.online.chat.length > 60) state.online.chat.shift();
    renderOnlineChatLog();
  }

  function renderOnlineChatLog() {
    if (!dom.onlineChatLog) return;
    dom.onlineChatLog.innerHTML = '';
    state.online.chat.forEach(function (m) {
      const row = doc.createElement('div');
      row.className = 'chat-line' + (m.isSystem ? ' chat-system' : '');
      if (m.isSystem) {
        row.textContent = m.text;
      } else {
        row.innerHTML =
          '<strong style="color:' + (m.color || '#38f2ff') + '">' + escapeHtml(m.sender) + ':</strong> ' +
          '<span>' + escapeHtml(m.text) + '</span>';
      }
      dom.onlineChatLog.appendChild(row);
    });
    dom.onlineChatLog.scrollTop = dom.onlineChatLog.scrollHeight;
  }

  function renderOnlinePlayersList() {
    const players = state.online.players || [];
    dom.onlinePlayerCount.textContent = players.length + '/8';
    dom.onlinePlayersList.innerHTML = '';

    players.forEach(function (p) {
      const row = doc.createElement('div');
      row.className = 'online-player-row' + (p.id === state.online.clientId ? ' is-me' : '');
      row.innerHTML =
        '<span class="score-pill-name">' +
        '<span class="color-dot" style="background:' + (p.color || '#38f2ff') + '"></span>' +
        '<span>' + escapeHtml(p.name) + (p.id === state.online.clientId ? ' (คุณ)' : '') + '</span>' +
        '</span>' +
        (p.isHost ? '<span class="host-crown">👑 หัวหน้าห้อง</span>' : '<span class="hud-small">พร้อม</span>');
      dom.onlinePlayersList.appendChild(row);
    });
  }

  function syncOnlineSettingsUi() {
    const locked = !state.online.isHost;
    setPillGroupValue(dom.onlineAgencyGroup, state.settings.agency, locked);
    setPillGroupValue(dom.onlineQuiztypeGroup, state.settings.quizType, locked);
    setPillGroupValue(dom.onlineRoundsGroup, state.settings.rounds, locked);
    setPillGroupValue(dom.onlineTimeGroup, state.settings.timeLimit, locked);
    setPillGroupValue(dom.onlineAnswerGroup, state.settings.answerMode, locked);
  }

  function renderOnlineScoreboard() {
    const players = (state.online.players || []).slice().sort(function (a, b) {
      return b.score - a.score;
    });
    dom.onlineScoreboard.innerHTML = '';

    players.forEach(function (p) {
      const card = doc.createElement('div');
      card.className = 'online-score-card' + (p.id === state.online.clientId ? ' is-me' : '');

      let statusLabel = 'กำลังฟัง...';
      let statusCls = 'st-thinking';
      if (state.phase === 'revealed') {
        if (p.lastDelta > 0) {
          statusLabel = '+' + p.lastDelta.toLocaleString();
          statusCls = 'st-win';
        } else {
          statusLabel = 'พลาด';
          statusCls = 'st-lose';
        }
      } else if (p.answeredRound === state.currentRoundIdx) {
        statusLabel = 'ตอบแล้ว ✓';
        statusCls = 'st-locked';
      }

      card.innerHTML =
        '<div class="score-pill-name">' +
        '<span class="color-dot" style="background:' + (p.color || '#38f2ff') + '"></span>' +
        '<span>' + escapeHtml(p.name) + '</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
        '<span class="online-score-status ' + statusCls + '">' + statusLabel + '</span>' +
        '<strong class="mono-num">' + Number(p.score || 0).toLocaleString() + '</strong>' +
        '</div>';
      dom.onlineScoreboard.appendChild(card);
    });
  }

  function enterOnlineLobbyUi() {
    dom.onlineRoomCodeDisplay.textContent = state.online.roomCode;
    dom.onlineBrokerBadge.textContent = state.online.brokerName || 'WSS Online';
    dom.btnOnlineStart.classList.toggle('hidden', !state.online.isHost);
    dom.onlineWaitHostLabel.classList.toggle('hidden', state.online.isHost);
    renderOnlinePlayersList();
    syncOnlineSettingsUi();
    showView('onlineLobby');
  }

  function findOnlineMe() {
    return (
      state.online.players.find(function (p) {
        return p.id === state.online.clientId;
      }) || {
        id: state.online.clientId,
        name: state.online.playerName,
        color: PLAYER_COLORS[0],
        score: 0,
        streak: 0,
        correctCount: 0,
        lastDelta: 0
      }
    );
  }

  function broadcastRoomState() {
    const Online = getOnline();
    if (!state.online.isHost || !state.online.active || !Online) return;
    Online.publish(
      {
        type: 'ROOM_STATE',
        players: state.online.players.map(function (p) {
          return {
            id: p.id,
            name: p.name,
            color: p.color,
            isHost: p.isHost,
            score: p.score,
            streak: p.streak,
            correctCount: p.correctCount,
            answeredRound: p.answeredRound,
            lastDelta: p.lastDelta
          };
        }),
        settings: {
          agency: state.settings.agency,
          quizType: state.settings.quizType,
          rounds: state.settings.rounds,
          timeLimit: state.settings.timeLimit,
          answerMode: state.settings.answerMode
        }
      },
      1
    );
  }

  function startHostPruneLoop() {
    if (state.online.pruneTimerId !== null) {
      global.clearInterval(state.online.pruneTimerId);
    }
    state.online.pruneTimerId = global.setInterval(function () {
      if (!state.online.active || !state.online.isHost) return;
      const now = Date.now();
      const before = state.online.players.length;
      state.online.players = state.online.players.filter(function (p) {
        return p.isHost || now - (p.lastSeen || now) <= 18000;
      });
      if (state.online.players.length !== before) {
        renderOnlinePlayersList();
        if (state.view === 'game') renderOnlineScoreboard();
        broadcastRoomState();
        if (state.online.matchActive && state.phase === 'guessing') {
          checkAllOnlineAnswered();
        }
      }
    }, 5000);
  }

  async function handleCreateOnlineRoom() {
    const Online = getOnline();
    if (!Online) {
      showToast('ยังไม่ได้โหลดระบบห้องออนไลน์');
      return;
    }

    const name = String(dom.inputOnlineName.value || '').trim() || 'ผู้เล่น';
    savePlayerName(name);
    state.online.playerName = name;
    state.online.clientId = Online.getClientId();
    state.online.chat = [];

    dom.btnOnlineCreate.disabled = true;
    dom.btnOnlineJoin.disabled = true;
    updateOnlineStatus('กำลังสร้างห้องออนไลน์ VTuber ผ่าน Cloud MQTT...');

    try {
      const info = await Online.createRoom(name, {
        namespace: 'vtuber',
        onMessage: handleOnlineMessage,
        onStatus: function (st) {
          if (st === 'lost' && state.online.active) {
            showToast('การเชื่อมต่อหลุดชั่วคราว กำลังเชื่อมใหม่...');
          }
        }
      });

      state.online.active = true;
      state.online.isHost = true;
      state.online.roomCode = info.roomCode;
      state.online.brokerName = info.brokerName;
      state.online.matchActive = false;
      state.online.players = [
        {
          id: state.online.clientId,
          name: name,
          color: PLAYER_COLORS[0],
          isHost: true,
          score: 0,
          streak: 0,
          correctCount: 0,
          answeredRound: -1,
          lastDelta: 0,
          lastSeen: Date.now()
        }
      ];

      startHostPruneLoop();
      broadcastRoomState();
      appendOnlineChat('', 'สร้างห้อง VTuber สำเร็จ! ส่งรหัส ' + info.roomCode + ' ให้เพื่อนได้เลย', '#38e59a', true);
      updateOnlineStatus('');
      enterOnlineLobbyUi();
    } catch (err) {
      updateOnlineStatus('สร้างห้องไม่สำเร็จ: ' + (err && err.message ? err.message : 'เครือข่ายมีปัญหา'), true);
    } finally {
      dom.btnOnlineCreate.disabled = false;
      dom.btnOnlineJoin.disabled = false;
    }
  }

  async function handleJoinOnlineRoom() {
    const Online = getOnline();
    if (!Online) return;
    const name = String(dom.inputOnlineName.value || '').trim() || 'ผู้เล่น';
    const code = Online.normalizeRoomCode(dom.inputOnlineRoomCode.value);
    if (!code) {
      showToast('รหัสห้องต้องมี 6 ตัวอักษร (ขึ้นต้นด้วย E หรือ H)');
      return;
    }

    savePlayerName(name);
    state.online.playerName = name;
    state.online.clientId = Online.getClientId();

    // Initialize BEFORE joinRoom so buffered ROOM_STATE messages aren't wiped after resolve
    state.online.active = true;
    state.online.isHost = false;
    state.online.roomCode = code;
    state.online.matchActive = false;
    state.online.players = [];
    state.online.chat = [];

    dom.btnOnlineCreate.disabled = true;
    dom.btnOnlineJoin.disabled = true;
    updateOnlineStatus('กำลังค้นหาและเชื่อมต่อห้อง VTuber ' + code + '...');

    try {
      const info = await Online.joinRoom(code, name, {
        namespace: 'vtuber',
        onMessage: handleOnlineMessage,
        onStatus: function (st) {
          if (st === 'lost' && state.online.active) {
            showToast('กำลังเชื่อมต่อห้องใหม่อัตโนมัติ...');
          }
        }
      });

      state.online.brokerName = info.brokerName;
      appendOnlineChat('', 'เข้าห้อง ' + code + ' เรียบร้อยแล้ว!', '#38e59a', true);
      updateOnlineStatus('');
      enterOnlineLobbyUi();
    } catch (err) {
      state.online.active = false;
      state.online.roomCode = '';
      updateOnlineStatus(err && err.message ? err.message : 'ไม่พบห้องนี้หรือห้องปิดไปแล้ว', true);
    } finally {
      dom.btnOnlineCreate.disabled = false;
      dom.btnOnlineJoin.disabled = false;
    }
  }

  function handleOnlineMessage(msg) {
    if (!msg || typeof msg !== 'object' || !state.online.active) return;
    const fromClientId = msg.senderId || msg.clientId || '';

    switch (msg.type) {
      case 'JOIN_REQ':
      case 'JOIN':
        onPlayerJoin(fromClientId, msg.name);
        break;
      case 'LEAVE':
      case 'PLAYER_LEAVE':
        onPlayerLeave(fromClientId);
        break;
      case 'HOST_LEFT':
        if (!state.online.isHost) {
          showToast('หัวหน้าห้องปิดห้องแล้ว');
          leaveOnlineRoom(false);
        }
        break;
      case 'PING':
        onPlayerPing(fromClientId);
        break;
      case 'ROOM_STATE':
        if (!state.online.isHost) {
          applyRoomStateFromHost(msg);
        }
        break;
      case 'CHAT':
        if (msg.text) {
          appendOnlineChat(msg.name || 'ผู้เล่น', msg.text, msg.color || '#38f2ff', false);
        }
        break;
      case 'ROUND_START':
        if (!state.online.isHost) {
          applyOnlineRoundStart(msg);
        }
        break;
      case 'PLAYER_ANSWER':
        if (state.online.isHost) {
          handleHostReceiveAnswer(msg, fromClientId);
        }
        break;
      case 'ROUND_REVEAL':
        if (!state.online.isHost) {
          applyOnlineRoundReveal(msg);
        }
        break;
      case 'MATCH_END':
        if (!state.online.isHost) {
          applyOnlineMatchEnd(msg);
        }
        break;
      case 'RETURN_LOBBY':
        stopAudio();
        state.online.matchActive = false;
        state.phase = 'idle';
        enterOnlineLobbyUi();
        break;
      default:
        break;
    }
  }

  function onPlayerJoin(clientId, name) {
    const Online = getOnline();
    if (!state.online.isHost || !clientId) return;
    let existing = state.online.players.find(function (p) {
      return p.id === clientId;
    });
    if (existing) {
      existing.name = String(name || existing.name).slice(0, 20);
      existing.lastSeen = Date.now();
    } else {
      if (state.online.matchActive) {
        if (Online) {
          Online.publish(
            {
              type: 'JOIN_REJECTED',
              targetId: clientId,
              reason: 'ห้องนี้กำลังเล่นอยู่ รอจบรอบก่อนนะ'
            },
            1
          );
        }
        return;
      }
      if (state.online.players.length >= 8) {
        if (Online) {
          Online.publish(
            {
              type: 'JOIN_REJECTED',
              targetId: clientId,
              reason: 'ห้องเต็มแล้ว (8/8 คน)'
            },
            1
          );
        }
        return;
      }
      const color = PLAYER_COLORS[state.online.players.length % PLAYER_COLORS.length];
      existing = {
        id: clientId,
        name: String(name || 'ผู้เล่น').slice(0, 20),
        color: color,
        isHost: false,
        score: 0,
        streak: 0,
        correctCount: 0,
        answeredRound: -1,
        lastDelta: 0,
        lastSeen: Date.now()
      };
      state.online.players.push(existing);
      appendOnlineChat('', existing.name + ' เข้าห้องมาแล้ว!', '#38f2ff', true);
    }

    renderOnlinePlayersList();
    if (state.view === 'game') renderOnlineScoreboard();
    broadcastRoomState();
  }

  function onPlayerLeave(clientId) {
    if (!state.online.isHost || !clientId || clientId === state.online.clientId) return;
    const leaving = state.online.players.find(function (p) {
      return p.id === clientId;
    });
    state.online.players = state.online.players.filter(function (p) {
      return p.id !== clientId;
    });
    if (leaving) {
      appendOnlineChat('', leaving.name + ' ออกจากห้องแล้ว', '#ffd166', true);
    }
    renderOnlinePlayersList();
    if (state.view === 'game') renderOnlineScoreboard();
    broadcastRoomState();
    if (state.online.matchActive && state.phase === 'guessing') {
      checkAllOnlineAnswered();
    }
  }

  function onPlayerPing(clientId) {
    if (!state.online.isHost || !clientId) return;
    const p = state.online.players.find(function (item) {
      return item.id === clientId;
    });
    if (p) p.lastSeen = Date.now();
  }

  function applyRoomStateFromHost(payload) {
    if (Array.isArray(payload.players)) {
      state.online.players = payload.players;
      renderOnlinePlayersList();
      if (state.view === 'game') renderOnlineScoreboard();
    }
    if (payload.settings) {
      state.settings.agency = payload.settings.agency || 'all';
      state.settings.quizType = payload.settings.quizType === 'vtuber' ? 'vtuber' : 'song';
      state.settings.rounds = Number(payload.settings.rounds || 10);
      state.settings.timeLimit = Number(payload.settings.timeLimit || 20);
      state.settings.answerMode = payload.settings.answerMode === 'typing' ? 'typing' : 'choice';
      syncOnlineSettingsUi();
    }
  }

  function leaveOnlineRoom(confirmNeeded) {
    if (confirmNeeded) {
      const ok = global.confirm('ต้องการออกจากห้องออนไลน์ VTuber หรือไม่?');
      if (!ok) return;
    }
    if (state.online.pruneTimerId !== null) {
      global.clearInterval(state.online.pruneTimerId);
      state.online.pruneTimerId = null;
    }
    const Online = getOnline();
    if (Online) Online.disconnect(true);
    state.online.active = false;
    state.online.isHost = false;
    state.online.matchActive = false;
    state.online.roomCode = '';
    state.online.players = [];
    stopAudio();
    openHub();
  }

  function sendChatPayload(text) {
    const Online = getOnline();
    if (!Online || !state.online.active || !text) return;
    const me = findOnlineMe();
    appendOnlineChat(me.name, text, me.color, false);
    Online.publish({ type: 'CHAT', name: me.name, color: me.color, text: text }, 0);
  }

  function sendOnlineChat() {
    const txt = String(dom.inputOnlineChat.value || '').trim();
    if (!txt) return;
    dom.inputOnlineChat.value = '';
    sendChatPayload(txt);
  }

  function sendQuickEmoji(emoji) {
    sendChatPayload(emoji);
  }

  function hostStartOnlineMatch() {
    const Online = getOnline();
    if (!state.online.isHost || !Online) return;

    const pool = getPoolForAgency(state.settings.agency);
    const picked = shuffleArray(pool);
    const actualRounds = Math.max(1, Math.min(state.settings.rounds, picked.length));
    state.settings.rounds = actualRounds;

    state.online.players.forEach(function (p) {
      p.score = 0;
      p.streak = 0;
      p.correctCount = 0;
      p.answeredRound = -1;
      p.lastDelta = 0;
    });

    state.online.matchActive = true;
    state.online.matchPlaylist = picked.slice(0, actualRounds).map(function (song) {
      const choices = buildChoicesForSong(song, pool);
      return {
        songId: song.id,
        choiceIds: choices.map(function (c) {
          return c.id;
        })
      };
    });
    state.roundHistory = [];
    state.mode = 'online';

    broadcastRoomState();
    hostStartOnlineRound(0);
  }

  function hostStartOnlineRound(roundIdx) {
    const Online = getOnline();
    if (!state.online.isHost || !Online) return;
    const item = state.online.matchPlaylist[roundIdx];
    if (!item) {
      hostFinishOnlineMatch();
      return;
    }

    state.online.roundAnswers = new Map();
    state.online.players.forEach(function (p) {
      p.answeredRound = -1;
      p.lastDelta = 0;
    });
    broadcastRoomState();

    const payload = {
      type: 'ROUND_START',
      roundIdx: roundIdx,
      songId: item.songId,
      choiceIds: item.choiceIds,
      settings: {
        agency: state.settings.agency,
        quizType: state.settings.quizType,
        rounds: state.settings.rounds,
        timeLimit: state.settings.timeLimit,
        answerMode: state.settings.answerMode
      }
    };
    Online.publish(payload, 1);
    applyOnlineRoundStart(payload);
  }

  function applyOnlineRoundStart(payload) {
    if (payload.settings) {
      state.settings.agency = payload.settings.agency || state.settings.agency;
      state.settings.quizType = payload.settings.quizType === 'vtuber' ? 'vtuber' : 'song';
      state.settings.rounds = Number(payload.settings.rounds || state.settings.rounds);
      state.settings.timeLimit = Number(payload.settings.timeLimit || state.settings.timeLimit);
      state.settings.answerMode = payload.settings.answerMode === 'typing' ? 'typing' : 'choice';
    }

    const song = songById.get(payload.songId);
    if (!song) return;

    state.mode = 'online';
    state.online.matchActive = true;
    state.currentRoundIdx = Number(payload.roundIdx || 0);
    state.roundSong = song;
    state.roundPreview = null;
    state.roundChoices = (payload.choiceIds || [])
      .map(function (id) {
        return songById.get(id);
      })
      .filter(Boolean);

    if (state.roundChoices.length < 4) {
      state.roundChoices = buildChoicesForSong(song, getPoolForAgency(state.settings.agency));
    }

    state.phase = 'loading';
    state.timeLeft = state.settings.timeLimit;
    state.online.hasAnsweredCurrent = false;
    state.online.selectedChoiceId = '';

    stopAudio();
    dom.discArt.classList.add('hidden');
    dom.discMystery.classList.remove('hidden');
    dom.revealPanel.classList.add('hidden');
    dom.revealOnlineAnswers.classList.add('hidden');
    dom.onlineWaitingBanner.classList.add('hidden');
    dom.typingInput.value = '';
    hideAutocomplete();
    dom.buzzerZone.classList.add('hidden');
    dom.hudBuzzerScoreboard.classList.add('hidden');
    dom.btnSkipRound.classList.add('hidden');
    dom.onlineScoreboard.classList.remove('hidden');

    showView('game');
    renderChoices(state.roundChoices);
    renderOnlineScoreboard();
    updateHudHeader();
    setAnswerControlsEnabled(false);

    loadRoundAudioWithFallback(song, state.currentRoundIdx, 0);
  }

  function submitOnlineAnswer(answerData, clickedBtn) {
    const Online = getOnline();
    if (!Online || !state.online.active || state.phase !== 'guessing' || state.online.hasAnsweredCurrent) {
      return;
    }

    state.online.hasAnsweredCurrent = true;
    state.online.selectedChoiceId = answerData.choiceId || '';
    const elapsedSec = Math.max(0.2, Math.min(state.settings.timeLimit, (Date.now() - state.roundStartedAt) / 1000));

    if (state.settings.answerMode === 'choice') {
      dom.choicesGrid.querySelectorAll('.choice-btn').forEach(function (btn) {
        btn.disabled = true;
        if (clickedBtn && btn === clickedBtn) {
          btn.classList.add('is-online-selected');
          btn.classList.remove('is-online-unselected');
        } else {
          btn.classList.add('is-online-unselected');
          btn.classList.remove('is-online-selected');
        }
      });
    } else {
      dom.typingInput.disabled = true;
      dom.btnTypingSubmit.disabled = true;
      hideAutocomplete();
    }

    dom.onlineWaitingBanner.classList.remove('hidden');
    playSfx('playClick');

    const me = findOnlineMe();
    me.answeredRound = state.currentRoundIdx;
    renderOnlineScoreboard();

    const payload = {
      type: 'PLAYER_ANSWER',
      roundIdx: state.currentRoundIdx,
      clientId: state.online.clientId,
      choiceId: answerData.choiceId || '',
      answerText: answerData.answerText || '',
      timeTakenSec: Number(elapsedSec.toFixed(2))
    };

    Online.publish(payload, 1);
    if (state.online.isHost) {
      handleHostReceiveAnswer(payload, state.online.clientId);
    }
  }

  function handleHostReceiveAnswer(payload, fromClientId) {
    if (!state.online.isHost || state.phase !== 'guessing') return;
    if (Number(payload.roundIdx) !== state.currentRoundIdx) return;

    const cid = payload.clientId || fromClientId;
    if (!cid || state.online.roundAnswers.has(cid)) return;

    state.online.roundAnswers.set(cid, payload);
    const p = state.online.players.find(function (item) {
      return item.id === cid;
    });
    if (p) {
      p.answeredRound = state.currentRoundIdx;
      p.lastSeen = Date.now();
    }

    renderOnlineScoreboard();
    broadcastRoomState();
    checkAllOnlineAnswered();
  }

  function checkAllOnlineAnswered() {
    if (!state.online.isHost || state.phase !== 'guessing') return;
    const allDone = state.online.players.every(function (p) {
      return state.online.roundAnswers.has(p.id);
    });
    if (allDone && state.online.players.length > 0) {
      hostRevealOnlineRound();
    }
  }

  function hostRevealOnlineRound() {
    const Online = getOnline();
    if (!state.online.isHost || !Online || state.phase === 'revealed') return;

    const song = state.roundSong;
    const isVtuberMode = state.settings.quizType === 'vtuber';
    const roundAnswers = [];

    state.online.players.forEach(function (p) {
      const ans = state.online.roundAnswers.get(p.id) || null;
      let isCorrect = false;
      let delta = 0;

      if (ans) {
        if (state.settings.answerMode === 'choice' && ans.choiceId) {
          const pickedSong = songById.get(ans.choiceId);
          isCorrect =
            ans.choiceId === song.id ||
            Boolean(
              pickedSong &&
                normalizeText(isVtuberMode ? pickedSong.vtuber : pickedSong.songTitle) ===
                  normalizeText(isVtuberMode ? song.vtuber : song.songTitle)
            );
        } else {
          isCorrect = checkTypingCorrect(ans.answerText || '', song);
        }
      }

      if (isCorrect) {
        p.streak = (p.streak || 0) + 1;
        p.correctCount = (p.correctCount || 0) + 1;
        delta = calcRoundPoints(p.streak, Number(ans.timeTakenSec || state.settings.timeLimit), state.settings.timeLimit);
        p.score += delta;
      } else {
        p.streak = 0;
      }
      p.lastDelta = delta;

      roundAnswers.push({
        id: p.id,
        name: p.name,
        color: p.color,
        answered: Boolean(ans),
        choiceId: ans ? ans.choiceId : '',
        answerText: ans ? ans.answerText : '',
        timeTakenSec: ans ? ans.timeTakenSec : null,
        isCorrect: isCorrect,
        points: delta
      });
    });

    const revealPayload = {
      type: 'ROUND_REVEAL',
      roundIdx: state.currentRoundIdx,
      songId: song.id,
      players: state.online.players,
      roundAnswers: roundAnswers
    };
    Online.publish(revealPayload, 1);
    applyOnlineRoundReveal(revealPayload);
  }

  function renderChoiceVoters(roundAnswers) {
    if (state.settings.answerMode !== 'choice' || !Array.isArray(roundAnswers) || roundAnswers.length === 0) {
      return;
    }
    const votersByChoice = new Map();
    roundAnswers.forEach(function (entry) {
      if (!entry.answered || !entry.choiceId) return;
      if (!votersByChoice.has(entry.choiceId)) votersByChoice.set(entry.choiceId, []);
      votersByChoice.get(entry.choiceId).push(entry);
    });

    dom.choicesGrid.querySelectorAll('.choice-btn').forEach(function (btn) {
      const voters = votersByChoice.get(btn.dataset.songId);
      if (!voters || voters.length === 0) return;
      const textWrap = btn.querySelector('.choice-text');
      if (!textWrap) return;

      const listEl = doc.createElement('div');
      listEl.className = 'choice-voters';
      voters.forEach(function (v) {
        const pill = doc.createElement('span');
        pill.className = 'choice-voter-pill' + (v.id === state.online.clientId ? ' is-me' : '');
        const dot = doc.createElement('span');
        dot.className = 'choice-voter-dot';
        dot.style.background = v.color || '#38f2ff';
        const nm = doc.createElement('span');
        nm.textContent = v.name;
        pill.appendChild(dot);
        pill.appendChild(nm);
        listEl.appendChild(pill);
      });
      textWrap.appendChild(listEl);
    });
  }

  function renderRevealOnlineAnswers(roundAnswers) {
    if (!Array.isArray(roundAnswers) || roundAnswers.length === 0) {
      dom.revealOnlineAnswers.classList.add('hidden');
      return;
    }

    dom.revealOnlineAnswersList.innerHTML = '';
    const isVtuberMode = state.settings.quizType === 'vtuber';

    roundAnswers.forEach(function (entry) {
      const isMe = entry.id === state.online.clientId;
      const statusCls = entry.answered ? (entry.isCorrect ? 'is-correct' : 'is-wrong') : 'is-timeout';

      const row = doc.createElement('div');
      row.className = 'reveal-answer-row ' + statusCls + (isMe ? ' is-me' : '');

      const playerWrap = doc.createElement('div');
      playerWrap.className = 'reveal-answer-player';

      const dot = doc.createElement('span');
      dot.className = 'reveal-answer-dot';
      dot.style.background = entry.color || '#38f2ff';

      const nameEl = doc.createElement('span');
      nameEl.className = 'reveal-answer-name';
      nameEl.textContent = String(entry.name || 'ผู้เล่น');

      playerWrap.appendChild(dot);
      playerWrap.appendChild(nameEl);

      if (isMe) {
        const meTag = doc.createElement('span');
        meTag.className = 'reveal-answer-me';
        meTag.textContent = 'คุณ';
        playerWrap.appendChild(meTag);
      }

      let displayAnswer = 'ไม่ได้ตอบ (หมดเวลา)';
      if (entry.answered) {
        if (state.settings.answerMode === 'choice' && entry.choiceId) {
          const choiceIdx = state.roundChoices.findIndex(function (c) {
            return c.id === entry.choiceId;
          });
          if (choiceIdx >= 0) {
            const c = state.roundChoices[choiceIdx];
            displayAnswer = '#' + (choiceIdx + 1) + ' ' + (isVtuberMode ? c.vtuber : c.songTitle);
          } else {
            displayAnswer = entry.answerText || 'เลือกตัวเลือกแล้ว';
          }
        } else {
          displayAnswer = entry.answerText || '(ส่งคำตอบว่าง)';
        }
      }

      const choiceEl = doc.createElement('div');
      choiceEl.className = 'reveal-answer-choice';
      choiceEl.textContent = displayAnswer;
      choiceEl.title = displayAnswer;

      const hasTime = entry.timeTakenSec != null && Number.isFinite(Number(entry.timeTakenSec));
      const timeLabel = hasTime ? Number(entry.timeTakenSec).toFixed(1) + 's' : '';
      let badgeText = '⏱ หมดเวลา';
      if (entry.answered && entry.isCorrect) {
        badgeText = '✓ +' + Number(entry.points || 0).toLocaleString() + (timeLabel ? ' (' + timeLabel + ')' : '');
      } else if (entry.answered) {
        badgeText = '✗ ตอบผิด' + (timeLabel ? ' (' + timeLabel + ')' : '');
      }

      const badgeEl = doc.createElement('span');
      badgeEl.className = 'reveal-answer-badge ' + statusCls;
      badgeEl.textContent = badgeText;

      row.appendChild(playerWrap);
      row.appendChild(choiceEl);
      row.appendChild(badgeEl);
      dom.revealOnlineAnswersList.appendChild(row);
    });

    dom.revealOnlineAnswers.classList.remove('hidden');
  }

  function applyOnlineRoundReveal(payload) {
    if (state.phase === 'revealed') return;
    state.roundLoadToken += 1;
    clearAllTimers();
    hideStageOverlay();
    setAnswerControlsEnabled(false);
    dom.onlineWaitingBanner.classList.add('hidden');

    if (Array.isArray(payload.players)) {
      state.online.players = payload.players;
    }
    if (payload.songId && songById.has(payload.songId)) {
      state.roundSong = songById.get(payload.songId);
    }

    const me = findOnlineMe();
    const myWon = me.lastDelta > 0;
    dom.choicesGrid.querySelectorAll('.choice-btn').forEach(function (b) {
      b.classList.remove('is-online-selected', 'is-online-unselected');
      if (!myWon && state.online.selectedChoiceId && b.dataset.songId === state.online.selectedChoiceId) {
        b.classList.add('is-wrong');
      }
    });

    if (myWon) {
      playSfx('playCorrect', me.streak);
    } else {
      playSfx('playWrong');
    }

    renderChoiceVoters(payload.roundAnswers || []);
    revealRound({
      correct: myWon,
      points: me.lastDelta || 0,
      onlineAnswers: Array.isArray(payload.roundAnswers) ? payload.roundAnswers : [],
      verdictText: myWon
        ? me.streak >= 2
          ? 'ถูกต้อง! (' + me.streak + 'x Combo!)'
          : '✓ ถูกต้อง!'
        : state.online.hasAnsweredCurrent
          ? '✗ ผิดจ้า!'
          : '⏱ หมดเวลา!'
    });
  }

  function hostFinishOnlineMatch() {
    const Online = getOnline();
    if (!state.online.isHost || !Online) return;
    state.online.matchActive = false;
    const endPayload = {
      type: 'MATCH_END',
      players: state.online.players
    };
    Online.publish(endPayload, 1);
    applyOnlineMatchEnd(endPayload);
  }

  function applyOnlineMatchEnd(payload) {
    state.online.matchActive = false;
    if (Array.isArray(payload.players)) {
      state.online.players = payload.players;
    }
    finishMatch();
  }

  // ==================== INIT & BINDINGS ====================
  function buildEqualizerAndStats() {
    if (dom.eqBars) {
      dom.eqBars.innerHTML = '';
      for (let i = 0; i < 28; i++) {
        const bar = doc.createElement('div');
        bar.className = 'eq-bar';
        bar.style.animationDelay = ((i * 73) % 700) + 'ms';
        bar.style.animationDuration = (520 + ((i * 97) % 450)) + 'ms';
        dom.eqBars.appendChild(bar);
      }
    }

    const total = SONGS.length;
    const arpCount = SONGS.filter(function (s) {
      return s.agency === 'arp';
    }).length;
    const polyCount = SONGS.filter(function (s) {
      return s.agency === 'polygon';
    }).length;
    const pixelaCount = SONGS.filter(function (s) {
      return s.agency === 'pixela';
    }).length;

    if (dom.lobbyTotalCount) dom.lobbyTotalCount.textContent = total.toLocaleString();
    if (dom.hubTotalSummary) dom.hubTotalSummary.textContent = '(รวม ' + total.toLocaleString() + ' เพลงแท้ Apple Music TH)';
    if (dom.countAll) dom.countAll.textContent = total.toLocaleString();
    if (dom.countArp) dom.countArp.textContent = arpCount.toLocaleString();
    if (dom.countPolygon) dom.countPolygon.textContent = polyCount.toLocaleString();
    if (dom.countPixela) dom.countPixela.textContent = pixelaCount.toLocaleString();

    if (dom.hubAgencyPills) {
      const counts = { all: total, arp: arpCount, polygon: polyCount, pixela: pixelaCount };
      dom.hubAgencyPills.innerHTML = '';
      AGENCIES.forEach(function (ag) {
        if (ag.id === 'all') return;
        const badge = doc.createElement('span');
        badge.className = 'vt-agency-badge';
        badge.style.borderColor = ag.accent;
        badge.innerHTML =
          '<span class="color-dot" style="background:' + ag.accent + '"></span>' +
          '<strong>' + escapeHtml(ag.shortName) + '</strong>' +
          '<small>' + counts[ag.id] + ' เพลง</small>';
        dom.hubAgencyPills.appendChild(badge);
      });
    }
  }

  function handleKeyDown(e) {
    if (!isActive() || state.view !== 'game') return;

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    const isInputFocused = tag === 'input' || tag === 'textarea';

    if (e.code === 'Space' && !isInputFocused) {
      e.preventDefault();
      replayCurrentAudio();
      return;
    }

    if (e.key === 'Enter' && state.phase === 'revealed') {
      e.preventDefault();
      advanceToNextRound();
      return;
    }

    if (state.mode === 'buzzer' && state.phase === 'guessing' && !isInputFocused) {
      const idx = BUZZER_SLOTS.findIndex(function (s) {
        return s.code === e.code;
      });
      if (idx >= 0 && idx < state.settings.playerCount) {
        e.preventDefault();
        triggerBuzz(idx);
        return;
      }
    }

    if (state.settings.answerMode === 'choice' && !isInputFocused && ['1', '2', '3', '4'].indexOf(e.key) !== -1) {
      const numIdx = Number(e.key) - 1;
      const btns = dom.choicesGrid.querySelectorAll('.choice-btn');
      if (btns[numIdx] && !btns[numIdx].disabled) {
        e.preventDefault();
        btns[numIdx].click();
      }
    }
  }

  function bindEvents() {
    if (dom.btnModeVtuber) {
      dom.btnModeVtuber.addEventListener('click', function () {
        playSfx('playClick');
        openHub();
      });
    }

    if (dom.btnHubSolo) {
      dom.btnHubSolo.addEventListener('click', function () {
        playSfx('playClick');
        openSetup('solo');
      });
    }

    if (dom.btnHubBuzzer) {
      dom.btnHubBuzzer.addEventListener('click', function () {
        playSfx('playClick');
        openSetup('buzzer');
      });
    }

    if (dom.btnHubOnline) {
      dom.btnHubOnline.addEventListener('click', function () {
        playSfx('playClick');
        openOnlineEntry('');
      });
    }

    if (dom.btnHubJoinRoom) {
      dom.btnHubJoinRoom.addEventListener('click', function () {
        const code = String(dom.hubRoomCode.value || '').trim();
        playSfx('playClick');
        openOnlineWithCode(code);
        if (!code) openOnlineEntry('');
      });
    }

    if (dom.btnHubHome) {
      dom.btnHubHome.addEventListener('click', function () {
        playSfx('playClick');
        if (typeof getApp().showScreen === 'function') {
          getApp().showScreen('lobby');
        }
      });
    }

    bindPillGroup(dom.setupPlayerCountGroup, function (val) {
      state.settings.playerCount = Number(val);
      renderBuzzerPlayerInputs();
    });
    bindPillGroup(dom.setupAgencyGroup, function (val) {
      state.settings.agency = val;
    });
    bindPillGroup(dom.setupQuiztypeGroup, function (val) {
      state.settings.quizType = val;
    });
    bindPillGroup(dom.setupRoundsGroup, function (val) {
      state.settings.rounds = Number(val);
    });
    bindPillGroup(dom.setupTimeGroup, function (val) {
      state.settings.timeLimit = Number(val);
    });
    bindPillGroup(dom.setupAnswerGroup, function (val) {
      state.settings.answerMode = val;
    });

    dom.btnSetupBack.addEventListener('click', function () {
      playSfx('playClick');
      showView('hub');
    });

    dom.btnStartGame.addEventListener('click', function () {
      playSfx('playClick');
      startMatchFromSetup();
    });

    dom.btnOnlineEntryBack.addEventListener('click', function () {
      playSfx('playClick');
      showView('hub');
    });
    dom.btnOnlineCreate.addEventListener('click', handleCreateOnlineRoom);
    dom.btnOnlineJoin.addEventListener('click', handleJoinOnlineRoom);
    dom.inputOnlineRoomCode.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleJoinOnlineRoom();
    });

    bindPillGroup(dom.onlineAgencyGroup, function (val) {
      if (!state.online.isHost) return;
      state.settings.agency = val;
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineQuiztypeGroup, function (val) {
      if (!state.online.isHost) return;
      state.settings.quizType = val;
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineRoundsGroup, function (val) {
      if (!state.online.isHost) return;
      state.settings.rounds = Number(val);
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineTimeGroup, function (val) {
      if (!state.online.isHost) return;
      state.settings.timeLimit = Number(val);
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineAnswerGroup, function (val) {
      if (!state.online.isHost) return;
      state.settings.answerMode = val;
      broadcastRoomState();
    });

    dom.btnOnlineCopyCode.addEventListener('click', function () {
      playSfx('playClick');
      if (typeof getApp().copyTextToClipboard === 'function') {
        getApp().copyTextToClipboard(state.online.roomCode, 'คัดลอกรหัสห้อง ' + state.online.roomCode + ' แล้ว!');
      }
    });

    dom.btnOnlineCopyLink.addEventListener('click', function () {
      playSfx('playClick');
      const url = global.location.href.split('#')[0] + '#vtuber=' + state.online.roomCode;
      if (typeof getApp().copyTextToClipboard === 'function') {
        getApp().copyTextToClipboard(url, 'คัดลอกลิงก์ชวนเข้าห้อง VTuber แล้ว!');
      }
    });

    dom.btnOnlineChatSend.addEventListener('click', sendOnlineChat);
    dom.inputOnlineChat.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendOnlineChat();
    });
    dom.onlineEmojiBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.emoji-btn');
      if (btn && btn.dataset.emoji) {
        playSfx('playClick');
        sendQuickEmoji(btn.dataset.emoji);
      }
    });

    dom.btnOnlineLeave.addEventListener('click', function () {
      leaveOnlineRoom(true);
    });
    dom.btnOnlineStart.addEventListener('click', function () {
      playSfx('playClick');
      hostStartOnlineMatch();
    });

    dom.btnReplay.addEventListener('click', function () {
      playSfx('playClick');
      replayCurrentAudio();
    });
    dom.btnSkipRound.addEventListener('click', skipCurrentRound);
    dom.btnOverlayPlay.addEventListener('click', function () {
      playSfx('playClick');
      replayCurrentAudio();
    });
    dom.btnOverlayRetry.addEventListener('click', function () {
      if (state.phase === 'revealed') return;
      if (state.online.active) {
        if (state.roundSong) {
          loadRoundAudioWithFallback(state.roundSong, state.currentRoundIdx, 0);
        }
        return;
      }
      if (state.reserveSongs.length > 0) {
        const rep = state.reserveSongs.shift();
        state.matchSongs[state.currentRoundIdx] = rep;
        state.roundSong = rep;
        state.roundChoices = buildChoicesForSong(rep, getPoolForAgency(state.settings.agency));
        renderChoices(state.roundChoices);
        loadRoundAudioWithFallback(rep, state.currentRoundIdx, 0);
      } else if (state.roundSong) {
        loadRoundAudioWithFallback(state.roundSong, state.currentRoundIdx, 0);
      }
    });

    dom.btnTypingSubmit.addEventListener('click', submitTypingAnswer);
    dom.typingInput.addEventListener('input', renderAutocomplete);
    dom.typingInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && state.acItems.length > 0) {
        e.preventDefault();
        state.acActiveIdx = (state.acActiveIdx + 1) % state.acItems.length;
        highlightAutocompleteRow();
      } else if (e.key === 'ArrowUp' && state.acItems.length > 0) {
        e.preventDefault();
        state.acActiveIdx = (state.acActiveIdx - 1 + state.acItems.length) % state.acItems.length;
        highlightAutocompleteRow();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (state.acActiveIdx >= 0 && state.acItems[state.acActiveIdx]) {
          dom.typingInput.value = state.acItems[state.acActiveIdx].label;
          hideAutocomplete();
        }
        submitTypingAnswer();
      } else if (e.key === 'Escape') {
        hideAutocomplete();
      }
    });

    dom.btnNextRound.addEventListener('click', advanceToNextRound);

    dom.btnPlayAgain.addEventListener('click', function () {
      playSfx('playClick');
      if (state.online.active) {
        if (state.online.isHost && getOnline()) {
          getOnline().publish({ type: 'RETURN_LOBBY' }, 1);
        }
        enterOnlineLobbyUi();
      } else {
        startMatchFromSetup();
      }
    });

    dom.btnChangeMode.addEventListener('click', function () {
      playSfx('playClick');
      if (state.online.active) {
        leaveOnlineRoom(true);
      } else {
        showView('hub');
      }
    });

    dom.btnResultsHome.addEventListener('click', function () {
      playSfx('playClick');
      handleHomeClick();
    });

    const syncAudioStoppedUi = function () {
      if (dom.vinylDisc) dom.vinylDisc.classList.remove('is-spinning');
      if (dom.eqBars) dom.eqBars.classList.add('eq-paused');
    };
    audio.addEventListener('ended', syncAudioStoppedUi);
    audio.addEventListener('pause', syncAudioStoppedUi);

    doc.addEventListener('keydown', handleKeyDown);
  }

  function checkInitialHash() {
    const hash = String(global.location.hash || '');
    const m = hash.match(/vtuber=([A-Za-z0-9]+)/);
    if (m && m[1]) {
      openOnlineWithCode(m[1]);
    }
  }

  function init() {
    buildEqualizerAndStats();
    bindEvents();
    checkInitialHash();
    global.addEventListener('hashchange', checkInitialHash);
  }

  AniQuiz.VTuber = {
    isActive: isActive,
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
