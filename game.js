(function (global) {
  'use strict';

  const AniQuiz = global.AniQuiz;
  const API = AniQuiz.API;
  const SFX = AniQuiz.SFX;
  const Online = AniQuiz.Online;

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

  const STORAGE_KEYS = {
    BEST_SCORE: 'aniquiz_best_score',
    BEST_STREAK: 'aniquiz_best_streak',
    TOTAL_CORRECT: 'aniquiz_total_correct',
    VOLUME: 'aniquiz_volume',
    PLAYER_NAME: 'aniquiz_player_name'
  };

  const BUZZER_SLOTS = [
    { key: 'Q', code: 'KeyQ', color: '#38f2ff', defaultName: 'Player 1' },
    { key: 'P', code: 'KeyP', color: '#ff4d94', defaultName: 'Player 2' },
    { key: 'Z', code: 'KeyZ', color: '#ffd166', defaultName: 'Player 3' },
    { key: 'M', code: 'KeyM', color: '#38e59a', defaultName: 'Player 4' }
  ];

  const doc = global.document;
  const el = function (id) {
    return doc.getElementById(id);
  };

  const dom = {
    btnHome: el('btn-home'),
    apiStatusPill: el('api-status-pill'),
    volumeSlider: el('volume-slider'),
    volumeLabel: el('volume-label'),
    btnSfxToggle: el('btn-sfx-toggle'),

    screenLobby: el('screen-lobby'),
    screenSetup: el('screen-setup'),
    screenOnline: el('screen-online'),
    screenGame: el('screen-game'),
    screenResults: el('screen-results'),

    statBestScore: el('stat-best-score'),
    statBestStreak: el('stat-best-streak'),
    statTotalCorrect: el('stat-total-correct'),
    btnModeOnline: el('btn-mode-online'),
    btnModeSolo: el('btn-mode-solo'),
    btnModeBuzzer: el('btn-mode-buzzer'),
    btnModeChallenge: el('btn-mode-challenge'),
    inputChallengeCode: el('input-challenge-code'),
    btnJoinChallenge: el('btn-join-challenge'),
    challengeErrorMsg: el('challenge-error-msg'),

    setupModeBadge: el('setup-mode-badge'),
    setupTitle: el('setup-title'),
    setupSubtitle: el('setup-subtitle'),
    incomingChallengeCard: el('incoming-challenge-card'),
    incomingChallengerName: el('incoming-challenger-name'),
    incomingChallengerScore: el('incoming-challenger-score'),
    incomingChallengerMeta: el('incoming-challenger-meta'),
    setupPlayerNameWrap: el('setup-player-name-wrap'),
    inputPlayerName: el('input-player-name'),
    setupBuzzerWrap: el('setup-buzzer-wrap'),
    setupPlayerCountGroup: el('setup-player-count-group'),
    buzzerPlayersInputs: el('buzzer-players-inputs'),
    setupCategoryGroup: el('setup-category-group'),
    setupRoundsGroup: el('setup-rounds-group'),
    setupTimeGroup: el('setup-time-group'),
    setupAnswerGroup: el('setup-answer-group'),
    btnSetupBack: el('btn-setup-back'),
    btnStartGame: el('btn-start-game'),

    onlineEntryPanel: el('online-entry-panel'),
    inputOnlineName: el('input-online-name'),
    btnOnlineCreate: el('btn-online-create'),
    inputOnlineRoomCode: el('input-online-room-code'),
    btnOnlineJoin: el('btn-online-join'),
    onlineConnectStatus: el('online-connect-status'),
    btnOnlineBack: el('btn-online-back'),
    onlineRoomPanel: el('online-room-panel'),
    onlineRoomCodeDisplay: el('online-room-code-display'),
    onlineBrokerBadge: el('online-broker-badge'),
    btnOnlineCopyCode: el('btn-online-copy-code'),
    btnOnlineCopyLink: el('btn-online-copy-link'),
    onlinePlayerCount: el('online-player-count'),
    onlinePlayersList: el('online-players-list'),
    onlineSettingsPanel: el('online-settings-panel'),
    onlineCategoryGroup: el('online-category-group'),
    onlineRoundsGroup: el('online-rounds-group'),
    onlineTimeGroup: el('online-time-group'),
    onlineAnswerGroup: el('online-answer-group'),
    onlineChatLog: el('online-chat-log'),
    onlineEmojiBar: el('online-emoji-bar'),
    inputOnlineChat: el('input-online-chat'),
    btnOnlineChatSend: el('btn-online-chat-send'),
    btnOnlineLeave: el('btn-online-leave'),
    onlineWaitHostLabel: el('online-wait-host-label'),
    btnOnlineStart: el('btn-online-start'),

    hudRound: el('hud-round'),
    hudModeBadge: el('hud-mode-badge'),
    hudSoloStats: el('hud-solo-stats'),
    hudScore: el('hud-score'),
    hudComboBadge: el('hud-combo-badge'),
    hudTimerValue: el('hud-timer-value'),
    hudTimerBar: el('hud-timer-bar'),
    hudGhostBar: el('hud-ghost-bar'),
    ghostTargetName: el('ghost-target-name'),
    ghostTargetRoundPts: el('ghost-target-round-pts'),
    ghostTargetTotal: el('ghost-target-total'),
    hudBuzzerScoreboard: el('hud-buzzer-scoreboard'),
    hudOnlineScoreboard: el('hud-online-scoreboard'),
    onlineWaitingBanner: el('online-waiting-banner'),

    vinylDisc: el('vinyl-disc'),
    coverArt: el('cover-art'),
    coverMystery: el('cover-mystery'),
    eqBars: el('eq-bars'),
    audioSourceBadge: el('audio-source-badge'),
    btnReplayAudio: el('btn-replay-audio'),
    audioCurrentTime: el('audio-current-time'),
    audioProgressFill: el('audio-progress-fill'),
    audioTotalTime: el('audio-total-time'),
    audioLoadingOverlay: el('audio-loading-overlay'),
    audioLoadingText: el('audio-loading-text'),
    btnSkipLoading: el('btn-skip-loading'),
    autoplayOverlay: el('autoplay-overlay'),
    btnAutoplayUnlock: el('btn-autoplay-unlock'),
    audioErrorOverlay: el('audio-error-overlay'),
    audioErrorText: el('audio-error-text'),
    btnRetryAudio: el('btn-retry-audio'),
    btnSwapSong: el('btn-swap-song'),

    buzzerZone: el('buzzer-zone'),
    buzzActiveBanner: el('buzz-active-banner'),
    buzzPlayerName: el('buzz-player-name'),
    buzzTimerSec: el('buzz-timer-sec'),
    buzzerButtonsGrid: el('buzzer-buttons-grid'),

    answerZone: el('answer-zone'),
    choicesGrid: el('choices-grid'),
    typingArea: el('typing-area'),
    inputTypingAnswer: el('input-typing-answer'),
    btnSubmitTyping: el('btn-submit-typing'),
    autocompleteList: el('autocomplete-list'),

    revealPanel: el('reveal-panel'),
    revealPoster: el('reveal-poster'),
    revealVerdict: el('reveal-verdict'),
    revealPoints: el('reveal-points'),
    revealAnimeEn: el('reveal-anime-en'),
    revealAnimeTh: el('reveal-anime-th'),
    revealSongTitle: el('reveal-song-title'),
    revealSongMeta: el('reveal-song-meta'),
    revealOnlineAnswers: el('reveal-online-answers'),
    revealOnlineAnswersList: el('reveal-online-answers-list'),
    btnListenFull: el('btn-listen-full'),
    btnNextRound: el('btn-next-round'),

    resultsHeaderBadge: el('results-header-badge'),
    resultsTitle: el('results-title'),
    resultsSubtitle: el('results-subtitle'),
    resultsSoloView: el('results-solo-view'),
    resultRankGrade: el('result-rank-grade'),
    resultFinalScore: el('result-final-score'),
    resultNewRecord: el('result-new-record'),
    resultAccuracy: el('result-accuracy'),
    resultMaxCombo: el('result-max-combo'),
    resultCorrectCount: el('result-correct-count'),
    resultsBuzzerView: el('results-buzzer-view'),
    buzzerPodiumList: el('buzzer-podium-list'),
    resultsChallengeShareView: el('results-challenge-share-view'),
    challengeCodeOutput: el('challenge-code-output'),
    btnCopyCode: el('btn-copy-code'),
    btnCopyLink: el('btn-copy-link'),
    btnCopyInvite: el('btn-copy-invite'),
    resultsChallengeVsView: el('results-challenge-vs-view'),
    vsVerdictBanner: el('vs-verdict-banner'),
    vsYouName: el('vs-you-name'),
    vsYouScore: el('vs-you-score'),
    vsFriendName: el('vs-friend-name'),
    vsFriendScore: el('vs-friend-score'),
    vsDiffLabel: el('vs-diff-label'),
    vsComparisonRows: el('vs-comparison-rows'),
    resultsHistoryList: el('results-history-list'),
    btnPlayAgain: el('btn-play-again'),
    btnBackLobby: el('btn-back-lobby'),
    toastContainer: el('toast-container')
  };

  const audio = new Audio();
  // Never set audio.crossOrigin on third-party preview CDNs

  const state = {
    currentScreen: 'lobby',
    mode: 'solo', // 'solo' | 'buzzer' | 'challenge-create' | 'challenge-play'
    settings: {
      category: 'all',
      rounds: 10,
      timeLimit: 20,
      answerMode: 'choice',
      playerCount: 2,
      playerName: 'ผู้ท้าชิง'
    },
    playerNamesDraft: ['Player 1', 'Player 2', 'Player 3', 'Player 4'],
    incomingChallenge: null,
    seed: '',
    rng: Math.random,
    playlist: [],
    playlistCursor: 0,
    usedSongIds: new Set(),
    choicesBySongId: new Map(),
    currentRoundIdx: 0,
    roundSong: null,
    roundChoices: [],
    audioData: null,
    phase: 'idle', // 'loading' | 'guessing' | 'buzzed' | 'revealed' | 'ended'
    roundLoadToken: 0,
    choicePosterToken: 0,
    volume: 0.75,

    score: 0,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    roundHistory: [],

    timeRemaining: 20,
    lastTickWhole: -1,
    roundTimerId: null,
    buzzTimerId: null,
    prefetchTimerId: null,
    posterPrefetchTimerId: null,
    buzzRemaining: 7,
    buzzedPlayerIdx: -1,
    players: [],

    acMatches: [],
    acActiveIdx: -1,
    generatedChallengeCode: '',

      online: {
      active: false,
      isHost: false,
      roomCode: '',
      brokerName: '',
      clientId: '',
      players: [],
      roundAnswers: {},
      hasAnsweredCurrent: false,
      selectedChoiceId: '',
      matchActive: false,
      pruneTimerId: null,
      seenMsgIds: new Set()
    }
  };

  // ==================== STORAGE & UTILITIES ====================
  function readNumberStorage(key, fallback) {
    try {
      const val = Number(global.localStorage.getItem(key));
      return Number.isFinite(val) ? val : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, String(value));
    } catch (_err) {
      // ignore storage errors
    }
  }

  function showToast(msg) {
    const node = doc.createElement('div');
    node.className = 'toast';
    node.textContent = msg;
    dom.toastContainer.appendChild(node);
    global.setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 3200);
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(Number(sec || 0)));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return m + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clearAllTimers() {
    if (state.roundTimerId !== null) {
      global.clearInterval(state.roundTimerId);
      state.roundTimerId = null;
    }
    if (state.buzzTimerId !== null) {
      global.clearInterval(state.buzzTimerId);
      state.buzzTimerId = null;
    }
    if (state.prefetchTimerId !== null) {
      global.clearTimeout(state.prefetchTimerId);
      state.prefetchTimerId = null;
    }
    if (state.posterPrefetchTimerId !== null) {
      global.clearTimeout(state.posterPrefetchTimerId);
      state.posterPrefetchTimerId = null;
    }
  }

  function updateFeverGlow() {
    const isFever = state.mode !== 'buzzer' && state.combo >= 4 && state.currentScreen === 'game';
    doc.body.classList.toggle('fever-mode', isFever);
  }

  function updateApiStatusPill(text, isOffline) {
    const textEl = dom.apiStatusPill.querySelector('.status-text');
    if (textEl && text) textEl.textContent = text;
    dom.apiStatusPill.classList.toggle('is-offline', Boolean(isOffline));
  }

  // ==================== NAVIGATION & SETUP ====================
  function showScreen(name) {
    state.currentScreen = name;
    const map = {
      lobby: dom.screenLobby,
      setup: dom.screenSetup,
      online: dom.screenOnline,
      game: dom.screenGame,
      results: dom.screenResults
    };
    Object.keys(map).forEach(function (k) {
      map[k].classList.toggle('active', k === name);
    });
    const spyfallEl = doc.getElementById('screen-spyfall');
    if (spyfallEl) {
      spyfallEl.classList.toggle('active', name === 'spyfall');
    }
    const vtuberEl = doc.getElementById('screen-vtuber');
    if (vtuberEl) {
      vtuberEl.classList.toggle('active', name === 'vtuber');
    }
    updateFeverGlow();
  }

  function refreshLobbyStats() {
    dom.statBestScore.textContent = readNumberStorage(STORAGE_KEYS.BEST_SCORE, 0).toLocaleString();
    dom.statBestStreak.textContent = readNumberStorage(STORAGE_KEYS.BEST_STREAK, 0) + 'x';
    dom.statTotalCorrect.textContent = readNumberStorage(STORAGE_KEYS.TOTAL_CORRECT, 0) + ' เพลง';
  }

  function setPillGroupValue(groupEl, val, locked) {
    const buttons = groupEl.querySelectorAll('.pill-btn');
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', String(btn.dataset.value) === String(val));
      btn.disabled = Boolean(locked);
    });
  }

  function renderBuzzerPlayerInputs() {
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

  function openSetup(mode, challengeObj) {
    state.mode = mode;
    state.incomingChallenge = challengeObj || null;
    dom.challengeErrorMsg.classList.add('hidden');

    const isLocked = mode === 'challenge-play' && Boolean(state.incomingChallenge);

    if (mode === 'solo') {
      dom.setupModeBadge.textContent = 'Solo Challenge';
      dom.setupTitle.textContent = 'โหมดเล่นคนเดียว';
      dom.setupSubtitle.textContent = 'สะสมคอมโบ ทำคะแนนสูงสุด และท้าทายตัวเอง!';
    } else if (mode === 'buzzer') {
      dom.setupModeBadge.textContent = 'Party Buzzer (2–4 คน)';
      dom.setupTitle.textContent = 'ศึกแย่งกด Buzzer กับเพื่อน';
      dom.setupSubtitle.textContent = 'กดปุ่มประจำตัว (Q / P / Z / M หรือแตะบนจอ) เพื่อแย่งสิทธิ์ตอบ!';
    } else if (mode === 'challenge-create') {
      dom.setupModeBadge.textContent = 'Challenge Duel';
      dom.setupTitle.textContent = 'สร้างคำท้าดวลส่งให้เพื่อน';
      dom.setupSubtitle.textContent = 'เล่นจบแล้วจะได้โค้ดคำท้า ส่งให้เพื่อนไปทายเพลงชุดเดียวกันเป๊ะๆ';
    } else if (mode === 'challenge-play' && state.incomingChallenge) {
      dom.setupModeBadge.textContent = 'Accept Challenge';
      dom.setupTitle.textContent = 'รับคำท้าจาก ' + state.incomingChallenge.name;
      dom.setupSubtitle.textContent = 'กติกาและลิสต์เพลงถูกล็อกให้ตรงกับเพื่อนแล้ว พร้อมลุยเลยไหม?';
      state.settings.category = state.incomingChallenge.category;
      state.settings.rounds = state.incomingChallenge.rounds;
      state.settings.timeLimit = state.incomingChallenge.timeLimit;
      state.settings.answerMode = state.incomingChallenge.answerMode;
    }

    dom.incomingChallengeCard.classList.toggle('hidden', !isLocked);
    if (isLocked) {
      dom.incomingChallengerName.textContent = state.incomingChallenge.name;
      dom.incomingChallengerScore.textContent = state.incomingChallenge.score.toLocaleString();
      const catInfo = AniQuiz.CATEGORIES[state.incomingChallenge.category];
      dom.incomingChallengerMeta.textContent =
        state.incomingChallenge.rounds +
        ' ข้อ • ' +
        (catInfo ? catInfo.label : 'ทุกหมวด') +
        ' • ' +
        (state.incomingChallenge.answerMode === 'typing' ? 'พิมพ์ตอบ' : '4 ตัวเลือก');
    }

    const showNameInput = mode === 'challenge-create' || mode === 'challenge-play';
    dom.setupPlayerNameWrap.classList.toggle('hidden', !showNameInput);
    dom.setupBuzzerWrap.classList.toggle('hidden', mode !== 'buzzer');

    if (showNameInput) {
      try {
        const savedName = global.localStorage.getItem(STORAGE_KEYS.PLAYER_NAME);
        if (savedName) state.settings.playerName = savedName;
      } catch (_err) {
        // ignore
      }
      dom.inputPlayerName.value = state.settings.playerName;
    }

    if (mode === 'buzzer') {
      setPillGroupValue(dom.setupPlayerCountGroup, state.settings.playerCount, false);
      renderBuzzerPlayerInputs();
    }

    setPillGroupValue(dom.setupCategoryGroup, state.settings.category, isLocked);
    setPillGroupValue(dom.setupRoundsGroup, state.settings.rounds, isLocked);
    setPillGroupValue(dom.setupTimeGroup, state.settings.timeLimit, isLocked);
    setPillGroupValue(dom.setupAnswerGroup, state.settings.answerMode, isLocked);

    showScreen('setup');
  }

  // ==================== AUDIO LIFECYCLE ====================
  function stopAudio() {
    audio.oncanplaythrough = null;
    audio.oncanplay = null;
    audio.onerror = null;
    audio.ontimeupdate = null;
    audio.onended = null;
    try {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } catch (_err) {
      // ignore
    }
    dom.vinylDisc.classList.remove('is-spinning');
    dom.eqBars.classList.add('eq-paused');
  }

  function setAudioPlayingVisual(isPlaying) {
    dom.vinylDisc.classList.toggle('is-spinning', isPlaying);
    dom.eqBars.classList.toggle('eq-paused', !isPlaying);
  }

  function loadAudioStream(url, expectedToken) {
    return new Promise(function (resolve, reject) {
      let settled = false;
      const timeoutId = global.setTimeout(function () {
        if (settled) return;
        settled = true;
        reject(new Error('Audio stream load timeout'));
      }, 8500);

      function done(err) {
        if (settled) return;
        settled = true;
        global.clearTimeout(timeoutId);
        audio.oncanplay = null;
        audio.oncanplaythrough = null;
        audio.onerror = null;
        if (err) reject(err);
        else resolve();
      }

      audio.oncanplay = function () {
        if (expectedToken !== state.roundLoadToken) {
          done(new Error('Aborted round load'));
          return;
        }
        done(null);
      };

      audio.onerror = function () {
        done(new Error('Audio element failed to load preview'));
      };

      audio.src = url;
      audio.volume = state.volume;
      audio.load();
    });
  }

  function attachPlaybackTelemetry() {
    audio.ontimeupdate = function () {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
      const cur = audio.currentTime || 0;
      dom.audioCurrentTime.textContent = formatSeconds(cur);
      dom.audioTotalTime.textContent = formatSeconds(dur);
      const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
      dom.audioProgressFill.style.width = pct.toFixed(1) + '%';
    };

    audio.onended = function () {
      setAudioPlayingVisual(false);
    };
  }

  function replayCurrentPreview() {
    if (!state.audioData || !state.audioData.previewUrl) return;
    if (state.phase === 'loading' || state.phase === 'idle') return;
    SFX.playClick();
    try {
      audio.currentTime = 0;
      audio.volume = state.phase === 'buzzed' ? state.volume * 0.2 : state.volume;
      const p = audio.play();
      setAudioPlayingVisual(true);
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    } catch (_err) {
      // ignore
    }
  }

  // ==================== MATCH LIFECYCLE ====================
  function buildPlaylist(seedStr, category, incoming) {
    const rng = AniQuiz.createRng(seedStr);
    const primaryPool = AniQuiz.getSongsByCategory(category);
    const shuffledPrimary = AniQuiz.seededShuffle(primaryPool, rng);

    // Append remaining songs as emergency fallback pool if API fails on many songs
    const primaryIds = new Set(
      shuffledPrimary.map(function (s) {
        return s.id;
      })
    );
    const backupPool = AniQuiz.seededShuffle(
      AniQuiz.ANIME_SONGS.filter(function (s) {
        return !primaryIds.has(s.id);
      }),
      rng
    );

    const combined = shuffledPrimary.concat(backupPool);

    // If accepting a challenge, align round i with the exact songId the challenger played if available
    if (incoming && Array.isArray(incoming.roundResults) && incoming.roundResults.length > 0) {
      const byId = new Map(
        AniQuiz.ANIME_SONGS.map(function (s) {
          return [s.id, s];
        })
      );
      const aligned = [];
      const seen = new Set();
      incoming.roundResults.forEach(function (rr) {
        const found = byId.get(rr.songId);
        if (found && !seen.has(found.id)) {
          aligned.push(found);
          seen.add(found.id);
        }
      });
      combined.forEach(function (s) {
        if (!seen.has(s.id)) {
          aligned.push(s);
          seen.add(s.id);
        }
      });
      return { playlist: aligned, rng: rng };
    }

    return { playlist: combined, rng: rng };
  }

  function startMatch() {
    SFX.playClick();
    clearAllTimers();
    stopAudio();

    if (state.mode === 'challenge-create' || state.mode === 'challenge-play') {
      const cleanName = (dom.inputPlayerName.value || '').trim() || 'ผู้ท้าชิง';
      state.settings.playerName = cleanName;
      writeStorage(STORAGE_KEYS.PLAYER_NAME, cleanName);
    }

    state.seed =
      state.mode === 'challenge-play' && state.incomingChallenge
        ? state.incomingChallenge.seed
        : AniQuiz.generateSeedCode();

    const built = buildPlaylist(state.seed, state.settings.category, state.incomingChallenge);
    state.rng = built.rng;
    state.playlist = built.playlist;
    state.playlistCursor = 0;
    state.usedSongIds = new Set();
    state.choicesBySongId = new Map();

    state.currentRoundIdx = 0;
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.correctCount = 0;
    state.roundHistory = [];

    if (state.mode === 'buzzer') {
      state.players = [];
      for (let i = 0; i < state.settings.playerCount; i++) {
        const slot = BUZZER_SLOTS[i];
        const rawName = (state.playerNamesDraft[i] || '').trim();
        state.players.push({
          idx: i,
          name: rawName || slot.defaultName,
          key: slot.key,
          code: slot.code,
          color: slot.color,
          score: 0,
          streak: 0,
          lockedOut: false
        });
      }
    } else {
      state.players = [];
    }

    showScreen('game');
    startRound();
  }

  function pickNextUnusedSong() {
    while (state.playlistCursor < state.playlist.length) {
      const candidate = state.playlist[state.playlistCursor++];
      if (!state.usedSongIds.has(candidate.id)) {
        state.usedSongIds.add(candidate.id);
        return candidate;
      }
    }
    return null;
  }

  function generateChoicesForSong(targetSong) {
    if (!targetSong) return [];
    if (state.choicesBySongId && state.choicesBySongId.has(targetSong.id)) {
      return state.choicesBySongId.get(targetSong.id);
    }

    const choiceRng =
      typeof AniQuiz.createRng === 'function' && typeof AniQuiz.hashSeed === 'function'
        ? AniQuiz.createRng(AniQuiz.hashSeed(String(state.seed || 'seed') + '::choices::' + targetSong.id))
        : state.rng;

    const sameCat = AniQuiz.ANIME_SONGS.filter(function (s) {
      return s.id !== targetSong.id && s.animeEn !== targetSong.animeEn && s.category === targetSong.category;
    });
    const otherCat = AniQuiz.ANIME_SONGS.filter(function (s) {
      return s.id !== targetSong.id && s.animeEn !== targetSong.animeEn && s.category !== targetSong.category;
    });

    const pool = AniQuiz.seededShuffle(sameCat, choiceRng).concat(AniQuiz.seededShuffle(otherCat, choiceRng));
    const distractors = [];
    const usedAnimes = new Set([targetSong.animeEn]);

    for (let i = 0; i < pool.length && distractors.length < 3; i++) {
      if (!usedAnimes.has(pool[i].animeEn)) {
        usedAnimes.add(pool[i].animeEn);
        distractors.push(pool[i]);
      }
    }

    const result = AniQuiz.seededShuffle([targetSong].concat(distractors), choiceRng);
    if (state.choicesBySongId) {
      state.choicesBySongId.set(targetSong.id, result);
    }
    return result;
  }

  function prefetchUpcomingPosters(lookaheadCount) {
    if (typeof API.prefetchAnimePosters !== 'function' || !Array.isArray(state.playlist)) return;
    const count = lookaheadCount || 3;
    const isChoice = state.settings && state.settings.answerMode === 'choice';
    const names = [];
    let collectedSongs = 0;

    for (let i = state.playlistCursor; i < state.playlist.length && collectedSongs < count; i++) {
      const candidate = state.playlist[i];
      if (!candidate || (state.usedSongIds && state.usedSongIds.has(candidate.id))) continue;
      collectedSongs++;
      if (isChoice) {
        const ch = generateChoicesForSong(candidate);
        for (let j = 0; j < ch.length; j++) {
          if (ch[j] && ch[j].animeEn) names.push(ch[j].animeEn);
        }
      } else if (candidate.animeEn) {
        names.push(candidate.animeEn);
      }
    }

    if (names.length > 0) {
      API.prefetchAnimePosters(names.slice(0, 12));
    }
  }

  function getAnimeMonogram(animeEn) {
    const words = String(animeEn || '')
      .replace(/[^A-Za-z0-9\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length >= 2) {
      return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
    }
    if (words.length === 1) {
      return words[0].slice(0, 2).toUpperCase();
    }
    return 'AN';
  }

  function applyPosterToChoiceSlot(posterWrap, imgEl, posterData) {
    if (!posterWrap || !imgEl) return;
    if (!posterData || !posterData.url) {
      posterWrap.classList.remove('is-loading');
      return;
    }
    imgEl.onload = function () {
      imgEl.classList.add('is-loaded');
      posterWrap.classList.remove('is-loading');
    };
    imgEl.onerror = function () {
      posterWrap.classList.remove('is-loading');
      imgEl.classList.add('hidden');
    };
    if (posterData.color) {
      posterWrap.style.borderColor = posterData.color;
    }
    imgEl.src = posterData.url;
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      imgEl.classList.add('is-loaded');
      posterWrap.classList.remove('is-loading');
    }
  }

  function renderChoices(choices, disabled) {
    const posterToken = ++state.choicePosterToken;
    dom.choicesGrid.innerHTML = '';

    const slotsByAnime = new Map();
    const uncachedNames = [];

    choices.forEach(function (song, idx) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.disabled = Boolean(disabled);
      btn.dataset.songId = song.id;

      const posterWrap = doc.createElement('span');
      posterWrap.className = 'choice-poster is-loading';

      const keySpan = doc.createElement('span');
      keySpan.className = 'choice-key';
      keySpan.textContent = String(idx + 1);

      const fallbackSpan = doc.createElement('span');
      fallbackSpan.className = 'choice-poster-fallback';
      fallbackSpan.textContent = getAnimeMonogram(song.animeEn);

      const imgEl = doc.createElement('img');
      imgEl.className = 'choice-poster-img';
      imgEl.alt = song.animeEn;
      imgEl.decoding = 'async';
      if ('fetchPriority' in imgEl) {
        imgEl.fetchPriority = 'high';
      }
      imgEl.setAttribute('referrerpolicy', 'no-referrer');

      posterWrap.appendChild(keySpan);
      posterWrap.appendChild(fallbackSpan);
      posterWrap.appendChild(imgEl);

      const textSpan = doc.createElement('span');
      textSpan.className = 'choice-text';
      textSpan.innerHTML =
        '<span class="choice-anime">' +
        escapeHtml(song.animeEn) +
        '</span>' +
        '<span class="choice-sub">' +
        escapeHtml(song.animeTh) +
        ' • ♪ ' +
        escapeHtml(song.songTitle) +
        '</span>';

      btn.appendChild(posterWrap);
      btn.appendChild(textSpan);

      btn.addEventListener('click', function () {
        handleChoiceSelected(song, btn);
      });
      dom.choicesGrid.appendChild(btn);

      if (!slotsByAnime.has(song.animeEn)) {
        slotsByAnime.set(song.animeEn, []);
      }
      slotsByAnime.get(song.animeEn).push({ posterWrap: posterWrap, imgEl: imgEl });

      const cachedPoster =
        typeof API.getCachedAnimePoster === 'function'
          ? API.getCachedAnimePoster(song.animeEn)
          : null;
      if (cachedPoster && cachedPoster.url) {
        applyPosterToChoiceSlot(posterWrap, imgEl, cachedPoster);
      } else if (uncachedNames.indexOf(song.animeEn) === -1) {
        uncachedNames.push(song.animeEn);
      }
    });

    if (uncachedNames.length > 0 && typeof API.fetchAnimePosters === 'function') {
      var clearRemainingLoading = function () {
        if (posterToken !== state.choicePosterToken) return;
        slotsByAnime.forEach(function (targets) {
          targets.forEach(function (slot) {
            if (!slot.imgEl.getAttribute('src')) {
              slot.posterWrap.classList.remove('is-loading');
            }
          });
        });
      };

      API.fetchAnimePosters(uncachedNames, function (animeName, posterObj) {
        if (posterToken !== state.choicePosterToken) return;
        const targets = slotsByAnime.get(animeName);
        if (!targets) return;
        targets.forEach(function (slot) {
          applyPosterToChoiceSlot(slot.posterWrap, slot.imgEl, posterObj);
        });
      }).then(clearRemainingLoading, clearRemainingLoading);
    }
  }

  function renderBuzzerUi() {
    const isBuzzer = state.mode === 'buzzer';
    dom.hudBuzzerScoreboard.classList.toggle('hidden', !isBuzzer);
    dom.buzzerZone.classList.toggle('hidden', !isBuzzer);
    if (!isBuzzer) return;

    dom.hudBuzzerScoreboard.innerHTML = '';
    dom.buzzerButtonsGrid.innerHTML = '';

    state.players.forEach(function (p, idx) {
      // Scoreboard pill
      const card = doc.createElement('div');
      card.className = 'score-pill-card';
      if (state.buzzedPlayerIdx === idx) card.classList.add('is-buzzed');
      if (p.lockedOut) card.classList.add('is-locked');
      card.innerHTML =
        '<span class="score-pill-name">' +
        '<span class="color-dot" style="background:' +
        p.color +
        '"></span>' +
        '<span>' +
        escapeHtml(p.name) +
        '</span>' +
        '</span>' +
        '<strong class="mono-num">' +
        p.score.toLocaleString() +
        '</strong>';
      dom.hudBuzzerScoreboard.appendChild(card);

      // Buzzer button
      const bz = doc.createElement('button');
      bz.type = 'button';
      bz.className = 'buzzer-btn';
      bz.style.borderColor = p.color;
      bz.disabled = state.phase !== 'guessing' || p.lockedOut;
      bz.innerHTML =
        '<span class="bz-key" style="background:' +
        p.color +
        '">ปุ่ม ' +
        p.key +
        '</span>' +
        '<span class="bz-name">' +
        escapeHtml(p.name) +
        '</span>' +
        '<small>' +
        (p.lockedOut ? 'ถูกล็อกรอบนี้' : 'กดเพื่อตอบ!') +
        '</small>';

      bz.addEventListener('click', function () {
        handlePlayerBuzz(idx);
      });
      dom.buzzerButtonsGrid.appendChild(bz);
    });

    const isBuzzed = state.phase === 'buzzed' && state.buzzedPlayerIdx >= 0;
    dom.buzzActiveBanner.classList.toggle('hidden', !isBuzzed);
    if (isBuzzed) {
      dom.buzzPlayerName.textContent = state.players[state.buzzedPlayerIdx].name;
      dom.buzzTimerSec.textContent = Math.ceil(state.buzzRemaining);
    }
  }

  function setAnswerControlsEnabled(enabled) {
    if (state.settings.answerMode === 'choice') {
      const btns = dom.choicesGrid.querySelectorAll('.choice-btn');
      btns.forEach(function (b) {
        if (!b.classList.contains('is-eliminated')) {
          b.disabled = !enabled;
        }
      });
    } else {
      dom.inputTypingAnswer.disabled = !enabled;
      dom.btnSubmitTyping.disabled = !enabled;
      if (enabled) {
        global.setTimeout(function () {
          dom.inputTypingAnswer.focus();
        }, 40);
      }
    }
  }

  function updateHud() {
    dom.hudRound.textContent = 'ข้อ ' + (state.currentRoundIdx + 1) + ' / ' + state.settings.rounds;

    const modeLabels = {
      solo: 'Solo',
      buzzer: 'Buzzer Party',
      online: 'Online (' + (state.online.roomCode || '') + ')',
      'challenge-create': 'Challenge (สร้าง)',
      'challenge-play': 'Challenge Duel'
    };
    dom.hudModeBadge.textContent = modeLabels[state.mode] || 'Solo';

    const showSoloHud = state.mode !== 'buzzer';
    dom.hudSoloStats.classList.toggle('hidden', !showSoloHud);
    dom.hudScore.textContent = state.score.toLocaleString();

    if (state.combo >= 2 && showSoloHud) {
      dom.hudComboBadge.classList.remove('hidden');
      dom.hudComboBadge.textContent =
        state.combo >= 5 ? '🔥 FEVER ' + state.combo + 'x' : state.combo + 'x COMBO';
    } else {
      dom.hudComboBadge.classList.add('hidden');
    }

    const showGhost = state.mode === 'challenge-play' && Boolean(state.incomingChallenge);
    dom.hudGhostBar.classList.toggle('hidden', !showGhost);
    if (showGhost) {
      dom.ghostTargetName.textContent = state.incomingChallenge.name;
      const rr = state.incomingChallenge.roundResults[state.currentRoundIdx];
      dom.ghostTargetRoundPts.textContent = rr ? rr.points.toLocaleString() : '0';
      dom.ghostTargetTotal.textContent = state.incomingChallenge.score.toLocaleString();
    }

    if (state.mode === 'online') {
      dom.hudOnlineScoreboard.classList.remove('hidden');
      renderOnlineScoreboard();
    } else {
      dom.hudOnlineScoreboard.classList.add('hidden');
    }

    updateTimerDisplay();
    updateFeverGlow();
  }

  function updateTimerDisplay() {
    const secs = Math.max(0, Math.ceil(state.timeRemaining));
    dom.hudTimerValue.textContent = secs + 's';
    const pct = Math.max(0, Math.min(100, (state.timeRemaining / state.settings.timeLimit) * 100));
    dom.hudTimerBar.style.width = pct.toFixed(1) + '%';
    const pill = dom.hudTimerValue.parentElement;
    if (pill) pill.classList.toggle('is-urgent', secs <= 5 && state.phase === 'guessing');
  }

  function resetRoundOverlays() {
    dom.audioLoadingOverlay.classList.add('hidden');
    dom.autoplayOverlay.classList.add('hidden');
    dom.audioErrorOverlay.classList.add('hidden');
  }

  function startRound() {
    clearAllTimers();
    stopAudio();

    if (state.currentRoundIdx >= state.settings.rounds) {
      finishMatch();
      return;
    }

    const song = pickNextUnusedSong();
    if (!song) {
      finishMatch();
      return;
    }

    state.roundSong = song;
    state.audioData = null;
    state.phase = 'loading';
    state.timeRemaining = state.settings.timeLimit;
    state.lastTickWhole = Math.ceil(state.timeRemaining);
    state.buzzedPlayerIdx = -1;
    state.acMatches = [];
    state.acActiveIdx = -1;

    if (state.mode === 'buzzer') {
      state.players.forEach(function (p) {
        p.lockedOut = false;
      });
    }

    // Reset visuals
    dom.coverArt.classList.add('hidden');
    dom.coverArt.removeAttribute('src');
    dom.coverMystery.classList.remove('hidden');
    dom.revealPoster.classList.add('hidden');
    dom.revealPoster.removeAttribute('src');
    dom.audioCurrentTime.textContent = '0:00';
    dom.audioTotalTime.textContent = '0:30';
    dom.audioProgressFill.style.width = '0%';
    dom.audioSourceBadge.textContent = 'กำลังดึงพรีวิว...';

    dom.revealPanel.classList.add('hidden');
    dom.revealOnlineAnswers.classList.add('hidden');
    dom.revealOnlineAnswersList.innerHTML = '';
    dom.onlineWaitingBanner.classList.add('hidden');
    dom.answerZone.classList.remove('hidden');

    const isChoice = state.settings.answerMode === 'choice';
    dom.choicesGrid.classList.toggle('hidden', !isChoice);
    dom.typingArea.classList.toggle('hidden', isChoice);

    if (isChoice) {
      state.roundChoices = generateChoicesForSong(song);
      renderChoices(state.roundChoices, true);
    } else {
      dom.inputTypingAnswer.value = '';
      dom.autocompleteList.classList.add('hidden');
      dom.autocompleteList.innerHTML = '';
      setAnswerControlsEnabled(false);
    }

    updateHud();
    renderBuzzerUi();

    loadAndPlayRound(0);

    // Warm upcoming rounds' posters right after Round 1 choices & audio begin loading
    state.posterPrefetchTimerId = global.setTimeout(function () {
      prefetchUpcomingPosters(3);
    }, 300);
  }

  async function loadAndPlayRound(attemptCount) {
    const token = ++state.roundLoadToken;
    resetRoundOverlays();
    dom.audioLoadingOverlay.classList.remove('hidden');
    dom.audioLoadingText.textContent =
      'กำลังดึงพรีวิวเพลง 30 วินาทีจาก API... (ข้อ ' + (state.currentRoundIdx + 1) + ')';

    try {
      const preview = await API.fetchSongPreview(state.roundSong);
      if (token !== state.roundLoadToken) return;

      await loadAudioStream(preview.previewUrl, token);
      if (token !== state.roundLoadToken) return;

      state.audioData = preview;
      attachPlaybackTelemetry();
      dom.audioSourceBadge.textContent = '🎧 ' + preview.source + ' • 30s Preview';
      updateApiStatusPill('เชื่อมต่อแล้ว (' + preview.source + ')', false);
      dom.audioLoadingOverlay.classList.add('hidden');

      try {
        await audio.play();
        if (token !== state.roundLoadToken) return;
        beginGuessingPhase();
      } catch (playErr) {
        if (token !== state.roundLoadToken) return;
        if (playErr && playErr.name === 'NotAllowedError') {
          dom.autoplayOverlay.classList.remove('hidden');
        } else {
          dom.autoplayOverlay.classList.remove('hidden');
        }
      }
    } catch (_err) {
      if (token !== state.roundLoadToken) return;
      updateApiStatusPill('API ขัดข้องชั่วคราว', true);

      if (attemptCount < 8) {
        const replacement = pickNextUnusedSong();
        if (replacement) {
          state.roundSong = replacement;
          if (state.settings.answerMode === 'choice') {
            state.roundChoices = generateChoicesForSong(replacement);
            renderChoices(state.roundChoices, true);
          }
          if (attemptCount >= 2) {
            showToast('สลับไปเพลงที่ตรงต้นฉบับให้อัตโนมัติ');
          }
          loadAndPlayRound(attemptCount + 1);
          return;
        }
      }

      dom.audioLoadingOverlay.classList.add('hidden');
      dom.audioErrorOverlay.classList.remove('hidden');
      dom.audioErrorText.textContent = 'ไม่สามารถเชื่อมต่อคลังเพลงได้ในขณะนี้ กรุณาลองใหม่หรือเปลี่ยนเพลง';
    }
  }

  function beginGuessingPhase() {
    state.phase = 'guessing';
    setAudioPlayingVisual(true);

    if (state.mode === 'buzzer') {
      setAnswerControlsEnabled(false);
      renderBuzzerUi();
    } else {
      setAnswerControlsEnabled(true);
    }

    startMainCountdown();

    // Silently prefetch next song after 1.5s to stay gentle on API rate limits
    const nextCandidate = state.playlist[state.playlistCursor];
    if (nextCandidate) {
      state.prefetchTimerId = global.setTimeout(function () {
        API.prefetchSong(nextCandidate);
        prefetchUpcomingPosters(3);
      }, 1500);
    }
  }

  function startMainCountdown() {
    if (state.roundTimerId !== null) {
      global.clearInterval(state.roundTimerId);
    }

    let prevMs = Date.now();
    state.roundTimerId = global.setInterval(function () {
      if (state.phase !== 'guessing') {
        prevMs = Date.now();
        return;
      }
      const now = Date.now();
      const dt = (now - prevMs) / 1000;
      prevMs = now;

      state.timeRemaining = Math.max(0, state.timeRemaining - dt);
      updateTimerDisplay();

      const whole = Math.ceil(state.timeRemaining);
      if (whole !== state.lastTickWhole) {
        state.lastTickWhole = whole;
        if (whole > 0 && whole <= 5) {
          SFX.playTick(true);
        }
      }

      if (state.timeRemaining <= 0) {
        global.clearInterval(state.roundTimerId);
        state.roundTimerId = null;
        handleRoundTimeout();
      }
    }, 100);
  }

  // ==================== SCORING & ANSWERS ====================
  function getComboMultiplier(comboCount) {
    if (comboCount >= 5) return 1.5;
    if (comboCount === 4) return 1.35;
    if (comboCount === 3) return 1.2;
    if (comboCount === 2) return 1.1;
    return 1.0;
  }

  function handleChoiceSelected(chosenSong, btnEl) {
    if (state.mode === 'online') {
      if (state.phase !== 'guessing' || state.online.hasAnsweredCurrent) return;
      state.online.selectedChoiceId = chosenSong.id;
      const choiceBtns = dom.choicesGrid.querySelectorAll('.choice-btn');
      choiceBtns.forEach(function (b) {
        const isPicked = b === btnEl || b.dataset.songId === chosenSong.id;
        b.classList.toggle('is-online-selected', isPicked);
        b.classList.toggle('is-online-unselected', !isPicked);
      });
      const ok = chosenSong.id === state.roundSong.id;
      submitOnlineAnswer(ok, chosenSong.animeEn, chosenSong.id);
      return;
    }

    if (state.mode === 'buzzer') {
      if (state.phase !== 'buzzed' || state.buzzedPlayerIdx < 0) return;
    } else if (state.phase !== 'guessing') {
      return;
    }

    const isCorrect = chosenSong.id === state.roundSong.id;
    evaluateSubmission(isCorrect, chosenSong.animeEn, btnEl);
  }

  function handleTypingSubmit() {
    if (state.mode === 'online') {
      if (state.phase !== 'guessing' || state.online.hasAnsweredCurrent) return;
      const typedVal = (dom.inputTypingAnswer.value || '').trim();
      if (!typedVal) return;
      dom.autocompleteList.classList.add('hidden');
      const ok = AniQuiz.isAnswerMatch(typedVal, state.roundSong);
      submitOnlineAnswer(ok, typedVal);
      return;
    }

    if (state.mode === 'buzzer') {
      if (state.phase !== 'buzzed' || state.buzzedPlayerIdx < 0) return;
    } else if (state.phase !== 'guessing') {
      return;
    }

    const val = (dom.inputTypingAnswer.value || '').trim();
    if (!val) return;
    dom.autocompleteList.classList.add('hidden');

    const isCorrect = AniQuiz.isAnswerMatch(val, state.roundSong);
    evaluateSubmission(isCorrect, val, null);
  }

  function evaluateSubmission(isCorrect, userAnswerText, clickedBtn) {
    if (state.mode === 'buzzer') {
      evaluateBuzzerSubmission(isCorrect, userAnswerText, clickedBtn);
      return;
    }

    clearAllTimers();
    setAnswerControlsEnabled(false);

    const speedBonus = Math.round(500 * (state.timeRemaining / state.settings.timeLimit));

    if (isCorrect) {
      state.combo += 1;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      state.correctCount += 1;

      const mult = getComboMultiplier(state.combo);
      const earned = Math.round((1000 + speedBonus) * mult);
      state.score += earned;

      SFX.playCorrect(state.combo);
      if (clickedBtn) clickedBtn.classList.add('is-correct');

      revealRound({
        correct: true,
        points: earned,
        verdictText: state.combo >= 2 ? 'ถูกต้อง! (' + state.combo + 'x Combo!)' : 'ถูกต้อง!',
        userAnswer: userAnswerText
      });
    } else {
      state.combo = 0;
      SFX.playWrong();
      if (clickedBtn) clickedBtn.classList.add('is-wrong');
      highlightCorrectChoice();

      revealRound({
        correct: false,
        points: 0,
        verdictText: 'ผิดจ้า!',
        userAnswer: userAnswerText
      });
    }
  }

  function handleRoundTimeout() {
    if (state.mode === 'online') {
      clearAllTimers();
      setAnswerControlsEnabled(false);
      if (state.online.isHost) {
        hostFinishOnlineRoundReveal();
      } else if (!state.online.hasAnsweredCurrent) {
        dom.onlineWaitingBanner.textContent = '⏱ หมดเวลาแล้ว! รอหัวหน้าห้องเฉลยคำตอบ...';
        dom.onlineWaitingBanner.classList.remove('hidden');
      }
      return;
    }

    if (state.mode === 'buzzer') {
      clearAllTimers();
      setAnswerControlsEnabled(false);
      SFX.playWrong();
      highlightCorrectChoice();
      revealRound({
        correct: false,
        points: 0,
        verdictText: 'หมดเวลา! ไม่มีใครตอบทัน',
        winnerName: ''
      });
      return;
    }

    clearAllTimers();
    setAnswerControlsEnabled(false);
    state.combo = 0;
    SFX.playWrong();
    highlightCorrectChoice();

    revealRound({
      correct: false,
      points: 0,
      verdictText: 'หมดเวลาแล้ว!'
    });
  }

  function highlightCorrectChoice() {
    if (state.settings.answerMode !== 'choice' || !state.roundSong) return;
    const btns = dom.choicesGrid.querySelectorAll('.choice-btn');
    btns.forEach(function (b) {
      if (b.dataset.songId === state.roundSong.id) {
        b.classList.add('is-correct');
      }
    });
  }

  // ==================== BUZZER LOGIC ====================
  function handlePlayerBuzz(playerIdx) {
    if (state.mode !== 'buzzer' || state.phase !== 'guessing') return;
    const player = state.players[playerIdx];
    if (!player || player.lockedOut) return;

    state.phase = 'buzzed';
    state.buzzedPlayerIdx = playerIdx;
    state.buzzRemaining = 7;

    SFX.playBuzzer(playerIdx);
    audio.volume = state.volume * 0.2;

    renderBuzzerUi();
    setAnswerControlsEnabled(true);

    if (state.buzzTimerId !== null) global.clearInterval(state.buzzTimerId);
    let prevMs = Date.now();
    state.buzzTimerId = global.setInterval(function () {
      if (state.phase !== 'buzzed') return;
      const now = Date.now();
      state.buzzRemaining = Math.max(0, state.buzzRemaining - (now - prevMs) / 1000);
      prevMs = now;
      dom.buzzTimerSec.textContent = Math.ceil(state.buzzRemaining);

      if (state.buzzRemaining <= 0) {
        global.clearInterval(state.buzzTimerId);
        state.buzzTimerId = null;
        evaluateBuzzerSubmission(false, 'หมดเวลา 7 วิ', null);
      }
    }, 100);
  }

  function evaluateBuzzerSubmission(isCorrect, userAnswerText, clickedBtn) {
    if (state.buzzTimerId !== null) {
      global.clearInterval(state.buzzTimerId);
      state.buzzTimerId = null;
    }

    const pIdx = state.buzzedPlayerIdx;
    const player = state.players[pIdx];
    if (!player) return;

    if (isCorrect) {
      clearAllTimers();
      setAnswerControlsEnabled(false);

      player.streak += 1;
      const speedBonus = Math.round(500 * (state.timeRemaining / state.settings.timeLimit));
      const earned = Math.round((1000 + speedBonus) * getComboMultiplier(player.streak));
      player.score += earned;

      SFX.playCorrect(player.streak);
      if (clickedBtn) clickedBtn.classList.add('is-correct');
      audio.volume = state.volume;

      renderBuzzerUi();

      revealRound({
        correct: true,
        points: earned,
        verdictText: player.name + ' ตอบถูก!',
        winnerName: player.name,
        userAnswer: userAnswerText
      });
      return;
    }

    // Wrong answer or 7s buzz timeout -> lock out player & allow steal
    player.score = Math.max(0, player.score - 200);
    player.streak = 0;
    player.lockedOut = true;
    SFX.playWrong();
    if (clickedBtn) {
      clickedBtn.classList.add('is-wrong');
      clickedBtn.disabled = true;
    }

    state.buzzedPlayerIdx = -1;
    setAnswerControlsEnabled(false);

    const hasRemainingPlayer = state.players.some(function (p) {
      return !p.lockedOut;
    });

    if (hasRemainingPlayer) {
      state.phase = 'guessing';
      audio.volume = state.volume;
      renderBuzzerUi();
      showToast(player.name + ' ตอบผิด! (-200) คนอื่นกดแย่งตอบได้เลย!');
    } else {
      clearAllTimers();
      highlightCorrectChoice();
      audio.volume = state.volume;
      renderBuzzerUi();
      revealRound({
        correct: false,
        points: 0,
        verdictText: 'โดนล็อกกันหมดทุกคนเลย!',
        winnerName: ''
      });
    }
  }

  // ==================== REVEAL & END ====================
  function revealRound(outcome) {
    state.phase = 'revealed';
    updateHud();
    if (state.mode === 'buzzer') renderBuzzerUi();

    const s = state.roundSong;
    const roundToken = state.roundLoadToken;
    const hasAudioArtwork = Boolean(state.audioData && state.audioData.artworkUrl);

    if (hasAudioArtwork) {
      dom.coverArt.src = state.audioData.artworkUrl;
      dom.coverArt.classList.remove('hidden');
      dom.coverMystery.classList.add('hidden');
    }

    function applyRevealPoster(posterObj) {
      if (!posterObj || !posterObj.url) return;
      dom.revealPoster.decoding = 'async';
      dom.revealPoster.onerror = function () {
        dom.revealPoster.classList.add('hidden');
      };
      dom.revealPoster.src = posterObj.url;
      dom.revealPoster.classList.remove('hidden');

      if (!hasAudioArtwork) {
        dom.coverArt.src = posterObj.url;
        dom.coverArt.classList.remove('hidden');
        dom.coverMystery.classList.add('hidden');
      }
    }

    const cachedRevealPoster =
      typeof API.getCachedAnimePoster === 'function'
        ? API.getCachedAnimePoster(s.animeEn)
        : null;
    if (cachedRevealPoster && cachedRevealPoster.url) {
      applyRevealPoster(cachedRevealPoster);
    } else if (typeof API.fetchAnimePoster === 'function') {
      API.fetchAnimePoster(s.animeEn)
        .then(function (posterObj) {
          if (roundToken !== state.roundLoadToken || state.phase !== 'revealed') return;
          applyRevealPoster(posterObj);
        })
        .catch(function () {});
    }

    dom.revealVerdict.textContent = outcome.verdictText;
    dom.revealVerdict.className = 'reveal-verdict ' + (outcome.correct ? 'is-win' : 'is-lose');
    dom.revealPoints.textContent = outcome.points > 0 ? '+' + outcome.points.toLocaleString() : '+0';

    dom.revealAnimeEn.textContent = s.animeEn;
    dom.revealAnimeTh.textContent = s.animeTh;
    dom.revealSongTitle.textContent = s.songTitle + (s.songTitleJp && s.songTitleJp !== s.songTitle ? ' (' + s.songTitleJp + ')' : '');
    dom.revealSongMeta.textContent = s.artist + ' • ' + s.type + ' • ' + s.year;

    if (state.audioData && state.audioData.storeUrl) {
      dom.btnListenFull.href = state.audioData.storeUrl;
      dom.btnListenFull.classList.remove('hidden');
    } else {
      dom.btnListenFull.classList.add('hidden');
    }

    renderOnlineRevealAnswers(state.mode === 'online' ? outcome.onlineAnswers : null);

    const isLast = state.currentRoundIdx + 1 >= state.settings.rounds;
    if (state.mode === 'online' && !state.online.isHost) {
      dom.btnNextRound.disabled = true;
      dom.btnNextRound.textContent = isLast
        ? '⏳ รอหัวหน้าห้องดูสรุปคะแนน...'
        : '⏳ รอหัวหน้าห้องกดข้อถัดไป...';
    } else {
      dom.btnNextRound.disabled = false;
      dom.btnNextRound.textContent = isLast ? 'ดูสรุปคะแนน →' : 'ข้อถัดไป (Enter) →';
    }
    dom.revealPanel.classList.remove('hidden');

    state.roundHistory.push({
      songId: s.id,
      song: s,
      correct: Boolean(outcome.correct),
      points: Number(outcome.points || 0),
      winnerName: outcome.winnerName || ''
    });

    if (outcome.correct && state.mode !== 'buzzer') {
      const prevTotal = readNumberStorage(STORAGE_KEYS.TOTAL_CORRECT, 0);
      writeStorage(STORAGE_KEYS.TOTAL_CORRECT, prevTotal + 1);
    }
  }

  function advanceRound() {
    if (state.phase !== 'revealed') return;
    if (state.mode === 'online') {
      if (!state.online.isHost) return;
      SFX.playClick();
      state.currentRoundIdx += 1;
      if (state.currentRoundIdx >= state.settings.rounds) {
        hostFinishOnlineMatch();
      } else {
        hostPrepareOnlineRound();
      }
      return;
    }
    SFX.playClick();
    state.currentRoundIdx += 1;
    startRound();
  }

  function getSoloRank(score, rounds) {
    const maxTheoretical = rounds * 1500;
    const ratio = maxTheoretical > 0 ? score / maxTheoretical : 0;
    if (ratio >= 0.92) return 'S+';
    if (ratio >= 0.78) return 'S';
    if (ratio >= 0.6) return 'A';
    if (ratio >= 0.4) return 'B';
    return 'C';
  }

  function finishMatch() {
    clearAllTimers();
    stopAudio();
    state.phase = 'ended';
    SFX.playFanfare();
    showScreen('results');

    dom.resultsSoloView.classList.add('hidden');
    dom.resultsBuzzerView.classList.add('hidden');
    dom.resultsChallengeShareView.classList.add('hidden');
    dom.resultsChallengeVsView.classList.add('hidden');

    dom.btnPlayAgain.disabled = false;
    dom.btnPlayAgain.textContent = 'เล่นใหม่อีกครั้ง ↻';

    if (state.mode === 'online') {
      renderOnlineResults();
    } else if (state.mode === 'buzzer') {
      renderBuzzerResults();
    } else {
      renderSoloOrChallengeResults();
    }

    renderRoundHistory();
  }

  function renderBuzzerResults() {
    const sorted = state.players.slice().sort(function (a, b) {
      return b.score - a.score;
    });
    const champion = sorted[0];

    dom.resultsHeaderBadge.textContent = 'Party Buzzer Results';
    dom.resultsTitle.textContent = '🏆 ผู้ชนะคือ ' + champion.name + '!';
    dom.resultsSubtitle.textContent = 'ศึกแย่งกด Buzzer จบลงแล้ว ใครอยากแก้มือรีบกดเล่นใหม่เลย!';
    dom.resultsBuzzerView.classList.remove('hidden');

    dom.buzzerPodiumList.innerHTML = '';
    const medals = ['🥇', '🥈', '🥉', '4️⃣'];
    sorted.forEach(function (p, idx) {
      const row = doc.createElement('div');
      row.className = 'podium-row' + (idx === 0 ? ' rank-1' : '');
      row.innerHTML =
        '<div class="score-pill-name">' +
        '<span>' +
        (medals[idx] || idx + 1) +
        '</span>' +
        '<span class="color-dot" style="background:' +
        p.color +
        '"></span>' +
        '<strong>' +
        escapeHtml(p.name) +
        '</strong>' +
        '</div>' +
        '<strong class="mono-num">' +
        p.score.toLocaleString() +
        ' แต้ม</strong>';
      dom.buzzerPodiumList.appendChild(row);
    });
  }

  function renderSoloOrChallengeResults() {
    const totalRounds = Math.max(1, state.roundHistory.length);
    const accuracy = Math.round((state.correctCount / totalRounds) * 100);
    const grade = getSoloRank(state.score, totalRounds);

    const prevBest = readNumberStorage(STORAGE_KEYS.BEST_SCORE, 0);
    const prevStreak = readNumberStorage(STORAGE_KEYS.BEST_STREAK, 0);
    const isNewRecord = state.score > prevBest && state.score > 0;
    if (isNewRecord) writeStorage(STORAGE_KEYS.BEST_SCORE, state.score);
    if (state.maxCombo > prevStreak) writeStorage(STORAGE_KEYS.BEST_STREAK, state.maxCombo);

    dom.resultsSoloView.classList.remove('hidden');
    dom.resultRankGrade.textContent = grade;
    dom.resultFinalScore.textContent = state.score.toLocaleString();
    dom.resultNewRecord.classList.toggle('hidden', !isNewRecord);
    dom.resultAccuracy.textContent = accuracy + '%';
    dom.resultMaxCombo.textContent = state.maxCombo + 'x';
    dom.resultCorrectCount.textContent = state.correctCount + ' / ' + totalRounds;

    if (state.mode === 'challenge-create') {
      dom.resultsHeaderBadge.textContent = 'Challenge Created';
      dom.resultsTitle.textContent = 'สร้างคำท้าดวลสำเร็จ!';
      dom.resultsSubtitle.textContent = 'คัดลอกโค้ดหรือส่งลิงก์ด้านล่างให้เพื่อนมาแข่งลิสต์เดียวกันได้เลย';

      state.generatedChallengeCode = AniQuiz.encodeChallenge({
        seed: state.seed,
        category: state.settings.category,
        rounds: state.settings.rounds,
        timeLimit: state.settings.timeLimit,
        answerMode: state.settings.answerMode,
        name: state.settings.playerName,
        score: state.score,
        correctCount: state.correctCount,
        roundResults: state.roundHistory.map(function (h) {
          return { songId: h.songId, correct: h.correct, points: h.points };
        })
      });

      dom.challengeCodeOutput.value = state.generatedChallengeCode;
      dom.resultsChallengeShareView.classList.remove('hidden');
    } else if (state.mode === 'challenge-play' && state.incomingChallenge) {
      const friend = state.incomingChallenge;
      const diff = state.score - friend.score;

      dom.resultsHeaderBadge.textContent = 'Challenge Duel Result';
      dom.resultsTitle.textContent = diff > 0 ? '🎉 คุณชนะคำท้า!' : diff === 0 ? '🤝 เสมอกันเป๊ะ!' : '😤 เพื่อนยังนำอยู่!';
      dom.resultsSubtitle.textContent = 'เปรียบเทียบคะแนนกับ ' + friend.name + ' แบบข้อต่อข้อ';

      dom.resultsChallengeVsView.classList.remove('hidden');
      dom.vsVerdictBanner.textContent = diff > 0 ? 'YOU WIN!' : diff === 0 ? 'DRAW!' : 'YOU LOSE!';
      dom.vsVerdictBanner.className =
        'vs-banner ' + (diff > 0 ? 'is-win' : diff === 0 ? 'is-draw' : 'is-lose');

      dom.vsYouName.textContent = state.settings.playerName;
      dom.vsYouScore.textContent = state.score.toLocaleString();
      dom.vsFriendName.textContent = friend.name;
      dom.vsFriendScore.textContent = friend.score.toLocaleString();
      dom.vsDiffLabel.textContent = (diff >= 0 ? '+' : '') + diff.toLocaleString();

      dom.vsComparisonRows.innerHTML = '';
      state.roundHistory.forEach(function (h, idx) {
        const fr = friend.roundResults[idx];
        const frPts = fr ? fr.points : 0;
        const row = doc.createElement('div');
        row.className = 'vs-row-item';
        row.innerHTML =
          '<span>ข้อ ' +
          (idx + 1) +
          ': ' +
          escapeHtml(h.song.animeEn) +
          '</span>' +
          '<span class="mono-num">คุณ: ' +
          h.points.toLocaleString() +
          '</span>' +
          '<span class="mono-num">' +
          escapeHtml(friend.name) +
          ': ' +
          frPts.toLocaleString() +
          '</span>';
        dom.vsComparisonRows.appendChild(row);
      });
      return;
    } else {
      dom.resultsHeaderBadge.textContent = 'Solo Summary';
      dom.resultsTitle.textContent = 'สรุปผลโหมดเล่นคนเดียว';
      dom.resultsSubtitle.textContent = 'แรงก์ที่ได้: ' + grade + ' • ความแม่นยำ ' + accuracy + '%';
    }
  }

  function renderRoundHistory() {
    dom.resultsHistoryList.innerHTML = '';
    state.roundHistory.forEach(function (item, idx) {
      const div = doc.createElement('div');
      div.className = 'history-item ' + (item.correct ? 'is-ok' : 'is-fail');
      const rightLabel =
        state.mode === 'buzzer' && item.winnerName
          ? escapeHtml(item.winnerName) + ' (+' + item.points + ')'
          : item.correct
            ? '+' + item.points.toLocaleString()
            : 'พลาด';
      div.innerHTML =
        '<div class="history-item-main">' +
        '<strong>' +
        (idx + 1) +
        '. ' +
        escapeHtml(item.song.animeEn) +
        '</strong>' +
        '<small>♪ ' +
        escapeHtml(item.song.songTitle) +
        ' — ' +
        escapeHtml(item.song.artist) +
        '</small>' +
        '</div>' +
        '<span class="mono-num">' +
        rightLabel +
        '</span>';
      dom.resultsHistoryList.appendChild(div);
    });
  }

  // ==================== ONLINE MULTIPLAYER ROOM ====================
  const songById = new Map(
    AniQuiz.ANIME_SONGS.map(function (s) {
      return [s.id, s];
    })
  );

  function setOnlineStatus(msg, isError) {
    if (!msg) {
      dom.onlineConnectStatus.classList.add('hidden');
      dom.onlineConnectStatus.textContent = '';
      dom.onlineConnectStatus.classList.remove('is-error');
      return;
    }
    dom.onlineConnectStatus.textContent = msg;
    dom.onlineConnectStatus.classList.toggle('is-error', Boolean(isError));
    dom.onlineConnectStatus.classList.remove('hidden');
  }

  function setOnlineJoinControlsDisabled(disabled) {
    dom.btnOnlineCreate.disabled = Boolean(disabled);
    dom.btnOnlineJoin.disabled = Boolean(disabled);
    dom.inputOnlineName.disabled = Boolean(disabled);
    dom.inputOnlineRoomCode.disabled = Boolean(disabled);
  }

  function openOnlineEntry(prefillCode) {
    if (state.online.active) {
      enterOnlineRoomUi();
      return;
    }
    state.mode = 'online';
    setOnlineStatus('', false);
    setOnlineJoinControlsDisabled(false);

    try {
      const savedName = global.localStorage.getItem(STORAGE_KEYS.PLAYER_NAME);
      if (savedName) dom.inputOnlineName.value = savedName;
    } catch (_err) {
      // ignore
    }

    if (prefillCode) {
      dom.inputOnlineRoomCode.value = prefillCode;
    }

    dom.onlineEntryPanel.classList.remove('hidden');
    dom.onlineRoomPanel.classList.add('hidden');
    showScreen('online');
  }

  function appendOnlineChatMessage(senderName, text, isSystem, msgId) {
    if (msgId) {
      if (state.online.seenMsgIds.has(msgId)) return;
      state.online.seenMsgIds.add(msgId);
    }
    const row = doc.createElement('div');
    if (isSystem) {
      row.className = 'chat-msg-sys';
      row.textContent = text;
    } else {
      row.className = 'chat-msg';
      row.innerHTML = '<strong>' + escapeHtml(senderName) + ':</strong> ' + escapeHtml(text);
    }
    dom.onlineChatLog.appendChild(row);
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
        '<span class="color-dot" style="background:' +
        p.color +
        '"></span>' +
        '<span>' +
        escapeHtml(p.name) +
        (p.id === state.online.clientId ? ' (คุณ)' : '') +
        '</span>' +
        '</span>' +
        (p.isHost ? '<span class="host-crown">👑 หัวหน้าห้อง</span>' : '<span class="hud-small">พร้อม</span>');
      dom.onlinePlayersList.appendChild(row);
    });
  }

  function syncOnlineSettingsUi() {
    const locked = !state.online.isHost;
    setPillGroupValue(dom.onlineCategoryGroup, state.settings.category, locked);
    setPillGroupValue(dom.onlineRoundsGroup, state.settings.rounds, locked);
    setPillGroupValue(dom.onlineTimeGroup, state.settings.timeLimit, locked);
    setPillGroupValue(dom.onlineAnswerGroup, state.settings.answerMode, locked);
  }

  function enterOnlineRoomUi() {
    dom.onlineEntryPanel.classList.add('hidden');
    dom.onlineRoomPanel.classList.remove('hidden');
    dom.onlineRoomCodeDisplay.textContent = state.online.roomCode;
    dom.onlineBrokerBadge.textContent = state.online.brokerName || 'WSS Online';

    dom.btnOnlineStart.classList.toggle('hidden', !state.online.isHost);
    dom.onlineWaitHostLabel.classList.toggle('hidden', state.online.isHost);

    renderOnlinePlayersList();
    syncOnlineSettingsUi();
    showScreen('online');
  }

  function renderOnlineScoreboard() {
    const players = (state.online.players || []).slice().sort(function (a, b) {
      return b.score - a.score;
    });
    dom.hudOnlineScoreboard.innerHTML = '';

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
        '<span class="color-dot" style="background:' +
        p.color +
        '"></span>' +
        '<span>' +
        escapeHtml(p.name) +
        '</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
        '<span class="online-score-status ' +
        statusCls +
        '">' +
        statusLabel +
        '</span>' +
        '<strong class="mono-num">' +
        p.score.toLocaleString() +
        '</strong>' +
        '</div>';

      dom.hudOnlineScoreboard.appendChild(card);
    });
  }

  function broadcastRoomState() {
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
          category: state.settings.category,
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
        if (state.currentScreen === 'game') renderOnlineScoreboard();
        broadcastRoomState();
        if (state.online.matchActive && state.phase === 'guessing') {
          checkAllOnlinePlayersAnswered();
        }
      }
    }, 5000);
  }

  function cleanupOnlineState() {
    if (state.online.pruneTimerId !== null) {
      global.clearInterval(state.online.pruneTimerId);
      state.online.pruneTimerId = null;
    }
    if (Online) Online.disconnect(true);
    state.online.active = false;
    state.online.isHost = false;
    state.online.roomCode = '';
    state.online.brokerName = '';
    state.online.players = [];
    state.online.roundAnswers = {};
    state.online.hasAnsweredCurrent = false;
    state.online.selectedChoiceId = '';
    state.online.matchActive = false;
    state.online.seenMsgIds.clear();
  }

  function leaveOnlineRoom(targetScreen) {
    state.roundLoadToken += 1;
    clearAllTimers();
    stopAudio();
    cleanupOnlineState();
    state.phase = 'idle';
    if (targetScreen === 'online-entry') {
      openOnlineEntry('');
    } else {
      refreshLobbyStats();
      showScreen('lobby');
    }
  }

  function findOnlineMe() {
    return (
      state.online.players.find(function (p) {
        return p.id === state.online.clientId;
      }) || {
        id: state.online.clientId,
        name: 'คุณ',
        score: state.score,
        streak: state.combo,
        correctCount: state.correctCount,
        lastDelta: 0
      }
    );
  }

  function handleOnlineTransportStatus(status, brokerName) {
    if (status === 'reconnecting') {
      updateApiStatusPill('กำลังเชื่อมห้องใหม่ (' + brokerName + ')...', true);
    } else if (status === 'connected' || status === 'reconnected') {
      updateApiStatusPill('ห้องออนไลน์ (' + brokerName + ')', false);
    } else if (status === 'offline') {
      updateApiStatusPill('ห้องออนไลน์ขาดการเชื่อมต่อ', true);
    }
  }

  async function handleCreateOnlineRoom() {
    if (!Online) return;
    SFX.playClick();
    const playerName = (dom.inputOnlineName.value || '').trim() || 'หัวหน้าห้อง';
    writeStorage(STORAGE_KEYS.PLAYER_NAME, playerName);

    setOnlineJoinControlsDisabled(true);
    setOnlineStatus('กำลังสร้างห้องและเชื่อมต่อเซิร์ฟเวอร์ (WSS)...', false);

    try {
      const info = await Online.createRoom(playerName, {
        onMessage: handleOnlineMessage,
        onStatus: handleOnlineTransportStatus
      });

      state.mode = 'online';
      state.online.active = true;
      state.online.isHost = true;
      state.online.roomCode = info.roomCode;
      state.online.brokerName = info.brokerName;
      state.online.clientId = info.clientId;
      state.online.matchActive = false;
      state.online.seenMsgIds.clear();
      state.online.players = [
        {
          id: info.clientId,
          name: playerName,
          color: PLAYER_COLORS[0],
          isHost: true,
          score: 0,
          streak: 0,
          correctCount: 0,
          lastSeen: Date.now(),
          answeredRound: -1,
          lastDelta: 0
        }
      ];

      dom.onlineChatLog.innerHTML = '';
      appendOnlineChatMessage('', 'สร้างห้องสำเร็จ! ส่งรหัส ' + info.roomCode + ' ให้เพื่อนได้เลย', true);
      startHostPruneLoop();
      setOnlineStatus('', false);
      enterOnlineRoomUi();
    } catch (err) {
      setOnlineJoinControlsDisabled(false);
      setOnlineStatus(err && err.message ? err.message : 'ไม่สามารถสร้างห้องออนไลน์ได้', true);
    }
  }

  async function handleJoinOnlineRoom() {
    if (!Online) return;
    SFX.playClick();
    const playerName = (dom.inputOnlineName.value || '').trim() || 'ผู้เล่น';
    writeStorage(STORAGE_KEYS.PLAYER_NAME, playerName);

    const code = Online.normalizeRoomCode(dom.inputOnlineRoomCode.value);
    if (!code) {
      setOnlineStatus('รหัสห้องต้องมี 6 ตัวอักษร (ขึ้นต้นด้วย E หรือ H)', true);
      return;
    }

    setOnlineJoinControlsDisabled(true);
    setOnlineStatus('กำลังค้นหาห้อง ' + code + '...', false);

    state.mode = 'online';
    state.online.active = true;
    state.online.isHost = false;
    state.online.clientId = Online.getClientId();
    state.online.players = [];
    state.online.seenMsgIds.clear();
    dom.onlineChatLog.innerHTML = '';

    try {
      const info = await Online.joinRoom(code, playerName, {
        onMessage: handleOnlineMessage,
        onStatus: handleOnlineTransportStatus
      });

      state.online.roomCode = info.roomCode;
      state.online.brokerName = info.brokerName;
      state.online.clientId = info.clientId;
      appendOnlineChatMessage('', 'เข้าห้อง ' + info.roomCode + ' เรียบร้อย!', true);
      setOnlineStatus('', false);
      enterOnlineRoomUi();
    } catch (err) {
      state.online.active = false;
      setOnlineJoinControlsDisabled(false);
      setOnlineStatus(err && err.message ? err.message : 'เข้าห้องไม่สำเร็จ', true);
    }
  }

  function sendOnlineChat(customText) {
    if (!state.online.active || !Online) return;
    const raw = customText !== undefined ? customText : dom.inputOnlineChat.value;
    const text = String(raw || '').trim();
    if (!text) return;
    if (customText === undefined) dom.inputOnlineChat.value = '';

    const me = findOnlineMe();
    const msgId = state.online.clientId + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    appendOnlineChatMessage(me.name, text, false, msgId);
    Online.publish({ type: 'CHAT', name: me.name, text: text, msgId: msgId }, 0);
  }

  function handleOnlineMessage(msg) {
    if (!msg || !msg.type || !state.online.active) return;

    if (msg.type === 'CHAT') {
      appendOnlineChatMessage(msg.name || 'ผู้เล่น', msg.text || '', false, msg.msgId);
      return;
    }

    if (state.online.isHost) {
      handleHostIncomingMessage(msg);
    } else {
      handleGuestIncomingMessage(msg);
    }
  }

  function handleHostIncomingMessage(msg) {
    if (msg.type === 'PING') {
      const target = state.online.players.find(function (p) {
        return p.id === msg.senderId;
      });
      if (target) target.lastSeen = Date.now();
      return;
    }

    if (msg.type === 'JOIN_REQ') {
      const existing = state.online.players.find(function (p) {
        return p.id === msg.senderId;
      });
      if (existing) {
        existing.name = String(msg.name || existing.name).slice(0, 20);
        existing.lastSeen = Date.now();
        broadcastRoomState();
        renderOnlinePlayersList();
        return;
      }

      if (state.online.matchActive) {
        Online.publish(
          { type: 'JOIN_REJECTED', targetId: msg.senderId, reason: 'เกมในห้องนี้เริ่มไปแล้ว รอตาหน้านะ!' },
          1
        );
        return;
      }

      if (state.online.players.length >= 8) {
        Online.publish(
          { type: 'JOIN_REJECTED', targetId: msg.senderId, reason: 'ห้องเต็มแล้ว (สูงสุด 8 คน)' },
          1
        );
        return;
      }

      const color = PLAYER_COLORS[state.online.players.length % PLAYER_COLORS.length];
      const cleanName = String(msg.name || 'ผู้เล่น').slice(0, 20);
      state.online.players.push({
        id: msg.senderId,
        name: cleanName,
        color: color,
        isHost: false,
        score: 0,
        streak: 0,
        correctCount: 0,
        lastSeen: Date.now(),
        answeredRound: -1,
        lastDelta: 0
      });

      appendOnlineChatMessage('', cleanName + ' เข้าห้องมาแล้ว!', true);
      renderOnlinePlayersList();
      broadcastRoomState();
      return;
    }

    if (msg.type === 'LEAVE') {
      const leaving = state.online.players.find(function (p) {
        return p.id === msg.senderId;
      });
      state.online.players = state.online.players.filter(function (p) {
        return p.id !== msg.senderId;
      });
      if (leaving) {
        appendOnlineChatMessage('', leaving.name + ' ออกจากห้องแล้ว', true);
      }
      renderOnlinePlayersList();
      if (state.currentScreen === 'game') renderOnlineScoreboard();
      broadcastRoomState();
      if (state.online.matchActive && state.phase === 'guessing') {
        checkAllOnlinePlayersAnswered();
      }
      return;
    }

    if (msg.type === 'PLAYER_ANSWER') {
      hostRecordOnlineAnswer(msg.senderId, msg);
    }
  }

  function handleGuestIncomingMessage(msg) {
    if (msg.type === 'ROOM_STATE') {
      if (Array.isArray(msg.players)) {
        state.online.players = msg.players;
        renderOnlinePlayersList();
        if (state.currentScreen === 'game') renderOnlineScoreboard();
      }
      if (msg.settings) {
        state.settings.category = msg.settings.category || 'all';
        state.settings.rounds = Number(msg.settings.rounds || 10);
        state.settings.timeLimit = Number(msg.settings.timeLimit || 20);
        state.settings.answerMode = msg.settings.answerMode === 'typing' ? 'typing' : 'choice';
        syncOnlineSettingsUi();
      }
      return;
    }

    if (msg.type === 'HOST_LEFT') {
      showToast('หัวหน้าห้องปิดห้องไปแล้ว');
      leaveOnlineRoom('lobby');
      return;
    }

    if (msg.type === 'ROUND_LOADING') {
      state.mode = 'online';
      state.online.matchActive = true;
      state.currentRoundIdx = Number(msg.roundIdx || 0);
      if (msg.settings) {
        state.settings.rounds = Number(msg.settings.rounds || 10);
        state.settings.timeLimit = Number(msg.settings.timeLimit || 20);
        state.settings.answerMode = msg.settings.answerMode === 'typing' ? 'typing' : 'choice';
      }
      if (state.currentRoundIdx === 0) {
        state.score = 0;
        state.combo = 0;
        state.maxCombo = 0;
        state.correctCount = 0;
        state.roundHistory = [];
      }
      showOnlineLoadingClient(state.currentRoundIdx);
      return;
    }

    if (msg.type === 'ROUND_START') {
      startOnlineRoundClient(msg);
      return;
    }

    if (msg.type === 'PLAYER_LOCKED') {
      const target = state.online.players.find(function (p) {
        return p.id === msg.playerId;
      });
      if (target) {
        target.answeredRound = Number(msg.roundIdx);
        renderOnlineScoreboard();
      }
      return;
    }

    if (msg.type === 'ROUND_REVEAL') {
      applyOnlineRoundReveal(msg);
      return;
    }

    if (msg.type === 'MATCH_END') {
      applyOnlineMatchEnd(msg);
      return;
    }

    if (msg.type === 'RETURN_LOBBY') {
      state.online.matchActive = false;
      clearAllTimers();
      stopAudio();
      state.phase = 'idle';
      if (Array.isArray(msg.players)) {
        state.online.players = msg.players;
      }
      enterOnlineRoomUi();
    }
  }

  function showOnlineLoadingClient(roundIdx) {
    state.roundLoadToken += 1;
    clearAllTimers();
    stopAudio();
    state.phase = 'loading';
    state.currentRoundIdx = roundIdx;
    state.timeRemaining = state.settings.timeLimit;
    state.lastTickWhole = Math.ceil(state.timeRemaining);
    state.online.hasAnsweredCurrent = false;
    state.online.selectedChoiceId = '';

    dom.coverArt.classList.add('hidden');
    dom.coverArt.removeAttribute('src');
    dom.coverMystery.classList.remove('hidden');
    dom.revealPoster.classList.add('hidden');
    dom.revealPoster.removeAttribute('src');
    dom.revealPanel.classList.add('hidden');
    dom.revealOnlineAnswers.classList.add('hidden');
    dom.revealOnlineAnswersList.innerHTML = '';
    dom.onlineWaitingBanner.classList.add('hidden');
    dom.hudBuzzerScoreboard.classList.add('hidden');
    dom.buzzerZone.classList.add('hidden');
    dom.answerZone.classList.remove('hidden');
    dom.audioSourceBadge.textContent = 'กำลังเตรียมเพลง...';

    const isChoice = state.settings.answerMode === 'choice';
    dom.choicesGrid.classList.toggle('hidden', !isChoice);
    dom.typingArea.classList.toggle('hidden', isChoice);
    if (isChoice) {
      dom.choicesGrid.innerHTML = '';
    } else {
      dom.inputTypingAnswer.value = '';
      dom.autocompleteList.classList.add('hidden');
      setAnswerControlsEnabled(false);
    }

    showScreen('game');
    updateHud();
    resetRoundOverlays();
    dom.audioLoadingOverlay.classList.remove('hidden');
    dom.audioLoadingText.textContent =
      (state.online.isHost ? 'กำลังดึงพรีวิวเพลง... ' : 'หัวหน้าห้องกำลังเตรียมเพลง... ') +
      '(ข้อ ' +
      (roundIdx + 1) +
      ')';
  }

  function hostStartOnlineMatch() {
    if (!state.online.active || !state.online.isHost) return;
    SFX.playClick();
    clearAllTimers();
    stopAudio();

    state.mode = 'online';
    state.online.matchActive = true;
    state.online.players.forEach(function (p) {
      p.score = 0;
      p.streak = 0;
      p.correctCount = 0;
      p.answeredRound = -1;
      p.lastDelta = 0;
    });

    state.seed = AniQuiz.generateSeedCode();
    const built = buildPlaylist(state.seed, state.settings.category, null);
    state.rng = built.rng;
    state.playlist = built.playlist;
    state.playlistCursor = 0;
    state.usedSongIds = new Set();
    state.choicesBySongId = new Map();

    state.currentRoundIdx = 0;
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.correctCount = 0;
    state.roundHistory = [];

    broadcastRoomState();
    hostPrepareOnlineRound();
  }

  async function hostPrepareOnlineRound() {
    if (!state.online.active || !state.online.isHost) return;
    if (state.currentRoundIdx >= state.settings.rounds) {
      hostFinishOnlineMatch();
      return;
    }

    state.online.roundAnswers = {};
    state.online.players.forEach(function (p) {
      p.answeredRound = -1;
      p.lastDelta = 0;
    });

    showOnlineLoadingClient(state.currentRoundIdx);
    const token = state.roundLoadToken;

    Online.publish(
      {
        type: 'ROUND_LOADING',
        roundIdx: state.currentRoundIdx,
        settings: {
          rounds: state.settings.rounds,
          timeLimit: state.settings.timeLimit,
          answerMode: state.settings.answerMode
        }
      },
      1
    );

    let song = pickNextUnusedSong();
    let preview = null;

    for (let attempt = 0; attempt < 8 && song; attempt++) {
      try {
        preview = await API.fetchSongPreview(song);
        if (token !== state.roundLoadToken || !state.online.active) return;
        if (preview && preview.previewUrl) break;
      } catch (_err) {
        if (token !== state.roundLoadToken || !state.online.active) return;
        song = pickNextUnusedSong();
      }
    }

    if (!song || !preview || !preview.previewUrl) {
      dom.audioLoadingOverlay.classList.add('hidden');
      dom.audioErrorOverlay.classList.remove('hidden');
      dom.audioErrorText.textContent = 'โหลดพรีวิวเพลงไม่สำเร็จ กดเปลี่ยนเพลงเพื่อลองใหม่';
      return;
    }

    const choices = state.settings.answerMode === 'choice' ? generateChoicesForSong(song) : [];
    const postersPayload = {};
    if (typeof API.getCachedAnimePoster === 'function') {
      const posterTargets = choices.length > 0 ? choices : [song];
      for (let i = 0; i < posterTargets.length; i++) {
        const t = posterTargets[i];
        if (!t || !t.animeEn || postersPayload[t.animeEn]) continue;
        const cached = API.getCachedAnimePoster(t.animeEn);
        if (cached && cached.url) {
          postersPayload[t.animeEn] = cached;
        }
      }
      if (song && song.animeEn && !postersPayload[song.animeEn]) {
        const songCached = API.getCachedAnimePoster(song.animeEn);
        if (songCached && songCached.url) {
          postersPayload[song.animeEn] = songCached;
        }
      }
    }

    const payload = {
      type: 'ROUND_START',
      roundIdx: state.currentRoundIdx,
      songId: song.id,
      choices: choices.map(function (c) {
        return c.id;
      }),
      posters: postersPayload,
      previewUrl: preview.previewUrl,
      artworkUrl: preview.artworkUrl || '',
      storeUrl: preview.storeUrl || '',
      source: preview.source || 'API',
      settings: {
        rounds: state.settings.rounds,
        timeLimit: state.settings.timeLimit,
        answerMode: state.settings.answerMode
      }
    };

    Online.publish(payload, 1);
    startOnlineRoundClient(payload);
  }

  async function startOnlineRoundClient(payload) {
    const token = ++state.roundLoadToken;
    clearAllTimers();
    stopAudio();

    const song = songById.get(payload.songId) || AniQuiz.ANIME_SONGS[0];
    state.mode = 'online';
    state.currentRoundIdx = Number(payload.roundIdx || 0);
    if (payload.settings) {
      state.settings.rounds = Number(payload.settings.rounds || 10);
      state.settings.timeLimit = Number(payload.settings.timeLimit || 20);
      state.settings.answerMode = payload.settings.answerMode === 'typing' ? 'typing' : 'choice';
    }

    state.roundSong = song;
    state.audioData = {
      previewUrl: payload.previewUrl,
      artworkUrl: payload.artworkUrl || '',
      storeUrl: payload.storeUrl || '',
      source: payload.source || 'API'
    };
    state.phase = 'loading';
    state.timeRemaining = state.settings.timeLimit;
    state.lastTickWhole = Math.ceil(state.timeRemaining);
    state.online.hasAnsweredCurrent = false;
    state.online.selectedChoiceId = '';

    dom.coverArt.classList.add('hidden');
    dom.coverArt.removeAttribute('src');
    dom.coverMystery.classList.remove('hidden');
    dom.revealPoster.classList.add('hidden');
    dom.revealPoster.removeAttribute('src');
    dom.revealPanel.classList.add('hidden');
    dom.revealOnlineAnswers.classList.add('hidden');
    dom.revealOnlineAnswersList.innerHTML = '';
    dom.onlineWaitingBanner.classList.add('hidden');
    dom.answerZone.classList.remove('hidden');

    if (payload.posters && typeof payload.posters === 'object' && typeof API.primePosterCache === 'function') {
      Object.keys(payload.posters).forEach(function (animeName) {
        API.primePosterCache(animeName, payload.posters[animeName]);
      });
    }

    const isChoice = state.settings.answerMode === 'choice';
    dom.choicesGrid.classList.toggle('hidden', !isChoice);
    dom.typingArea.classList.toggle('hidden', isChoice);

    if (isChoice) {
      state.roundChoices = (payload.choices || [])
        .map(function (id) {
          return songById.get(id);
        })
        .filter(Boolean);
      renderChoices(state.roundChoices, true);
    } else {
      dom.inputTypingAnswer.value = '';
      dom.autocompleteList.classList.add('hidden');
      dom.autocompleteList.innerHTML = '';
      setAnswerControlsEnabled(false);
    }

    showScreen('game');
    updateHud();
    resetRoundOverlays();
    dom.audioLoadingOverlay.classList.remove('hidden');
    dom.audioLoadingText.textContent = 'กำลังโหลดเสียงเพลงพร้อมกัน...';

    try {
      await loadAudioStream(payload.previewUrl, token);
      if (token !== state.roundLoadToken) return;

      attachPlaybackTelemetry();
      dom.audioSourceBadge.textContent = '🎧 ' + state.audioData.source + ' • Online Sync';
      dom.audioLoadingOverlay.classList.add('hidden');

      try {
        await audio.play();
        if (token !== state.roundLoadToken) return;
        beginOnlineGuessingClient();
      } catch (_playErr) {
        if (token !== state.roundLoadToken) return;
        dom.autoplayOverlay.classList.remove('hidden');
      }
    } catch (_err) {
      if (token !== state.roundLoadToken) return;
      dom.audioLoadingOverlay.classList.add('hidden');
      beginOnlineGuessingClient();
      showToast('เสียงเพลงโหลดช้า สามารถตอบจากตัวเลือก/เริ่มเกมต่อได้');
    }
  }

  function retryOnlineAudioClient() {
    if (!state.audioData || !state.audioData.previewUrl) return;
    startOnlineRoundClient({
      roundIdx: state.currentRoundIdx,
      songId: state.roundSong.id,
      choices: state.roundChoices.map(function (c) {
        return c.id;
      }),
      previewUrl: state.audioData.previewUrl,
      artworkUrl: state.audioData.artworkUrl,
      storeUrl: state.audioData.storeUrl,
      source: state.audioData.source,
      settings: state.settings
    });
  }

  function beginOnlineGuessingClient() {
    state.phase = 'guessing';
    setAudioPlayingVisual(true);
    setAnswerControlsEnabled(!state.online.hasAnsweredCurrent);
    startMainCountdown();

    if (state.online.isHost) {
      const nextCandidate = state.playlist[state.playlistCursor];
      if (nextCandidate) {
        state.prefetchTimerId = global.setTimeout(function () {
          API.prefetchSong(nextCandidate);
          prefetchUpcomingPosters(3);
        }, 1500);
      }
    }
  }

  function submitOnlineAnswer(isCorrect, answerText, choiceId) {
    state.online.hasAnsweredCurrent = true;
    setAnswerControlsEnabled(false);
    SFX.playClick();
    dom.onlineWaitingBanner.textContent = answerText
      ? '✅ ล็อกคำตอบแล้ว: ' + answerText + ' — รอเพื่อนคนอื่นตอบ หรือรอหมดเวลา...'
      : '✅ ส่งคำตอบแล้ว! รอเพื่อนคนอื่นตอบ หรือรอหมดเวลา...';
    dom.onlineWaitingBanner.classList.remove('hidden');

    const ansPayload = {
      type: 'PLAYER_ANSWER',
      roundIdx: state.currentRoundIdx,
      isCorrect: Boolean(isCorrect),
      remainingSec: state.timeRemaining,
      answerText: answerText || '',
      choiceId: choiceId || ''
    };

    if (state.online.isHost) {
      hostRecordOnlineAnswer(state.online.clientId, ansPayload);
    } else {
      Online.publish(ansPayload, 1);
    }
  }

  function hostRecordOnlineAnswer(playerId, ansPayload) {
    if (!state.online.isHost || !state.online.active) return;
    if (Number(ansPayload.roundIdx) !== state.currentRoundIdx) return;
    if (state.phase === 'revealed' || state.phase === 'ended') return;
    if (state.online.roundAnswers[playerId]) return;

    state.online.roundAnswers[playerId] = {
      isCorrect: Boolean(ansPayload.isCorrect),
      remainingSec: Number(ansPayload.remainingSec || 0),
      answerText: String(ansPayload.answerText || ''),
      choiceId: String(ansPayload.choiceId || '')
    };

    const target = state.online.players.find(function (p) {
      return p.id === playerId;
    });
    if (target) {
      target.answeredRound = state.currentRoundIdx;
    }

    Online.publish({ type: 'PLAYER_LOCKED', playerId: playerId, roundIdx: state.currentRoundIdx }, 1);
    renderOnlineScoreboard();
    checkAllOnlinePlayersAnswered();
  }

  function checkAllOnlinePlayersAnswered() {
    if (!state.online.isHost || !state.online.active || state.phase === 'revealed') return;
    if (state.online.players.length === 0) return;

    const allDone = state.online.players.every(function (p) {
      return Boolean(state.online.roundAnswers[p.id]);
    });
    if (allDone) {
      hostFinishOnlineRoundReveal();
    }
  }

  function hostFinishOnlineRoundReveal() {
    if (!state.online.isHost || state.phase === 'revealed') return;
    clearAllTimers();

    const tLimit = Math.max(1, state.settings.timeLimit);
    const roundAnswers = [];
    state.online.players.forEach(function (p) {
      const ans = state.online.roundAnswers[p.id];
      let timeTakenSec = null;
      if (ans && ans.isCorrect) {
        p.streak += 1;
        p.correctCount += 1;
        const clampedRem = Math.max(0, Math.min(tLimit, ans.remainingSec));
        const speedBonus = Math.round(500 * (clampedRem / tLimit));
        const delta = Math.round((1000 + speedBonus) * getComboMultiplier(p.streak));
        p.score += delta;
        p.lastDelta = delta;
        timeTakenSec = Math.round((tLimit - clampedRem) * 10) / 10;
      } else {
        p.streak = 0;
        p.lastDelta = 0;
        if (ans) {
          const clampedRem = Math.max(0, Math.min(tLimit, ans.remainingSec));
          timeTakenSec = Math.round((tLimit - clampedRem) * 10) / 10;
        }
      }

      roundAnswers.push({
        id: p.id,
        name: p.name,
        color: p.color,
        answered: Boolean(ans),
        isCorrect: Boolean(ans && ans.isCorrect),
        answerText: ans ? String(ans.answerText || '') : '',
        choiceId: ans ? String(ans.choiceId || '') : '',
        points: Number(p.lastDelta || 0),
        timeTakenSec: timeTakenSec
      });
    });

    const revealPayload = {
      type: 'ROUND_REVEAL',
      roundIdx: state.currentRoundIdx,
      songId: state.roundSong.id,
      roundAnswers: roundAnswers,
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
      })
    };

    Online.publish(revealPayload, 1);
    applyOnlineRoundReveal(revealPayload);
  }

  function renderChoiceVoters(roundAnswers) {
    if (state.settings.answerMode !== 'choice' || !Array.isArray(roundAnswers) || roundAnswers.length === 0) {
      return;
    }

    const btns = dom.choicesGrid.querySelectorAll('.choice-btn');
    const votersByBtn = new Map();
    btns.forEach(function (btn) {
      const oldVoters = btn.querySelector('.choice-voters');
      if (oldVoters) oldVoters.remove();
      votersByBtn.set(btn, []);
    });

    roundAnswers.forEach(function (entry) {
      if (!entry || !entry.answered) return;
      let matchedBtn = null;
      if (entry.choiceId) {
        matchedBtn = Array.prototype.find.call(btns, function (b) {
          return b.dataset.songId === entry.choiceId;
        });
      }
      if (!matchedBtn && entry.answerText) {
        const matchedChoice = state.roundChoices.find(function (c) {
          return c.animeEn === entry.answerText;
        });
        if (matchedChoice) {
          matchedBtn = Array.prototype.find.call(btns, function (b) {
            return b.dataset.songId === matchedChoice.id;
          });
        }
      }
      if (matchedBtn && votersByBtn.has(matchedBtn)) {
        votersByBtn.get(matchedBtn).push(entry);
      }
    });

    votersByBtn.forEach(function (entries, btn) {
      if (!entries || entries.length === 0) return;
      const textWrap = btn.querySelector('.choice-text');
      if (!textWrap) return;

      const wrap = doc.createElement('span');
      wrap.className = 'choice-voters';

      entries.forEach(function (entry) {
        const isMe = entry.id === state.online.clientId;
        const pill = doc.createElement('span');
        pill.className = 'choice-voter-pill' + (isMe ? ' is-me' : '');

        const dot = doc.createElement('span');
        dot.className = 'choice-voter-dot';
        dot.style.background = entry.color || '#38f2ff';

        const nameSpan = doc.createElement('span');
        nameSpan.textContent = String(entry.name || 'ผู้เล่น') + (isMe ? ' (คุณ)' : '');

        pill.appendChild(dot);
        pill.appendChild(nameSpan);
        wrap.appendChild(pill);
      });

      textWrap.appendChild(wrap);
    });
  }

  function renderOnlineRevealAnswers(roundAnswers) {
    if (state.mode !== 'online' || !Array.isArray(roundAnswers) || roundAnswers.length === 0) {
      dom.revealOnlineAnswers.classList.add('hidden');
      dom.revealOnlineAnswersList.innerHTML = '';
      return;
    }

    const sorted = roundAnswers.slice().sort(function (a, b) {
      const rankA = a.answered ? (a.isCorrect ? 0 : 1) : 2;
      const rankB = b.answered ? (b.isCorrect ? 0 : 1) : 2;
      if (rankA !== rankB) return rankA - rankB;
      if (rankA === 0 && (b.points || 0) !== (a.points || 0)) {
        return (b.points || 0) - (a.points || 0);
      }
      const timeA = a.timeTakenSec != null ? Number(a.timeTakenSec) : Infinity;
      const timeB = b.timeTakenSec != null ? Number(b.timeTakenSec) : Infinity;
      return timeA - timeB;
    });

    dom.revealOnlineAnswersList.innerHTML = '';

    sorted.forEach(function (entry) {
      const isMe = entry.id === state.online.clientId;
      const statusCls = !entry.answered ? 'is-timeout' : entry.isCorrect ? 'is-correct' : 'is-wrong';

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
            displayAnswer = '#' + (choiceIdx + 1) + ' ' + c.animeEn + ' • ' + c.songTitle;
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
    resetRoundOverlays();
    setAnswerControlsEnabled(false);
    dom.onlineWaitingBanner.classList.add('hidden');

    if (Array.isArray(payload.players)) {
      state.online.players = payload.players;
    }

    if (payload.songId && songById.has(payload.songId)) {
      state.roundSong = songById.get(payload.songId);
    }

    const me = findOnlineMe();
    state.score = me.score;
    state.combo = me.streak;
    state.maxCombo = Math.max(state.maxCombo, me.streak);
    state.correctCount = me.correctCount;

    const choiceBtns = dom.choicesGrid.querySelectorAll('.choice-btn');
    choiceBtns.forEach(function (b) {
      b.classList.remove('is-online-selected', 'is-online-unselected');
    });

    const myWon = me.lastDelta > 0;
    if (myWon) {
      SFX.playCorrect(me.streak);
    } else {
      SFX.playWrong();
      if (state.settings.answerMode === 'choice' && state.online.selectedChoiceId) {
        choiceBtns.forEach(function (b) {
          if (b.dataset.songId === state.online.selectedChoiceId) {
            b.classList.add('is-wrong');
          }
        });
      }
    }
    highlightCorrectChoice();
    renderChoiceVoters(payload.roundAnswers || []);

    revealRound({
      correct: myWon,
      points: me.lastDelta,
      onlineAnswers: Array.isArray(payload.roundAnswers) ? payload.roundAnswers : [],
      verdictText: myWon
        ? me.streak >= 2
          ? 'ถูกต้อง! (' + me.streak + 'x Combo!)'
          : 'ถูกต้อง!'
        : state.online.hasAnsweredCurrent
          ? 'ผิดจ้า!'
          : 'หมดเวลา!'
    });
  }

  function hostFinishOnlineMatch() {
    if (!state.online.isHost) return;
    state.online.matchActive = false;
    const endPayload = {
      type: 'MATCH_END',
      players: state.online.players,
      history: state.roundHistory.map(function (h) {
        return { songId: h.songId, correct: h.correct, points: h.points };
      })
    };
    Online.publish(endPayload, 1);
    applyOnlineMatchEnd(endPayload);
  }

  function applyOnlineMatchEnd(payload) {
    state.online.matchActive = false;
    if (Array.isArray(payload.players)) {
      state.online.players = payload.players;
    }
    if (Array.isArray(payload.history) && state.roundHistory.length === 0) {
      state.roundHistory = payload.history
        .map(function (item) {
          const s = songById.get(item.songId);
          return s ? { songId: item.songId, song: s, correct: Boolean(item.correct), points: Number(item.points || 0) } : null;
        })
        .filter(Boolean);
    }
    finishMatch();
  }

  function renderOnlineResults() {
    const sorted = (state.online.players || []).slice().sort(function (a, b) {
      return b.score - a.score;
    });
    const champion = sorted[0] || { name: 'ผู้เล่น' };

    dom.resultsHeaderBadge.textContent = 'Online Room Results (' + state.online.roomCode + ')';
    dom.resultsTitle.textContent = '🏆 แชมป์ประจำห้อง: ' + champion.name + '!';
    dom.resultsSubtitle.textContent = 'จบแมตช์ออนไลน์แล้ว มาดูอันดับคะแนนรวมกันเลย';
    dom.resultsBuzzerView.classList.remove('hidden');

    dom.buzzerPodiumList.innerHTML = '';
    const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣'];
    sorted.forEach(function (p, idx) {
      const row = doc.createElement('div');
      row.className = 'podium-row' + (idx === 0 ? ' rank-1' : '');
      row.innerHTML =
        '<div class="score-pill-name">' +
        '<span>' +
        (medals[idx] || idx + 1) +
        '</span>' +
        '<span class="color-dot" style="background:' +
        p.color +
        '"></span>' +
        '<strong>' +
        escapeHtml(p.name) +
        (p.id === state.online.clientId ? ' (คุณ)' : '') +
        '</strong>' +
        '</div>' +
        '<strong class="mono-num">' +
        p.score.toLocaleString() +
        ' แต้ม (' +
        (p.correctCount || 0) +
        ' ข้อ)</strong>';
      dom.buzzerPodiumList.appendChild(row);
    });

    if (state.online.isHost) {
      dom.btnPlayAgain.disabled = false;
      dom.btnPlayAgain.textContent = 'กลับห้องเพื่อเล่นใหม่อีกตา ↻';
    } else {
      dom.btnPlayAgain.disabled = true;
      dom.btnPlayAgain.textContent = '⏳ รอหัวหน้าห้องเริ่มตาใหม่...';
    }
  }

  // ==================== AUTOCOMPLETE ====================
  function updateAutocomplete(query) {
    const q = AniQuiz.normalizeAnswer(query);
    if (!q || q.length < 1) {
      dom.autocompleteList.classList.add('hidden');
      dom.autocompleteList.innerHTML = '';
      state.acMatches = [];
      state.acActiveIdx = -1;
      return;
    }

    const prefixMatches = [];
    const substringMatches = [];
    for (let i = 0; i < AniQuiz.ANIME_SONGS.length; i++) {
      const s = AniQuiz.ANIME_SONGS[i];
      const fields = [s.animeEn, s.animeTh, s.songTitle, s.songTitleJp].concat(s.aliases || []);
      let hasPrefix = false;
      let hasSubstring = false;

      for (let j = 0; j < fields.length; j++) {
        const normField = AniQuiz.normalizeAnswer(fields[j]);
        if (!normField) continue;
        if (normField.indexOf(q) === 0) {
          hasPrefix = true;
          break;
        }
        if (normField.indexOf(q) !== -1) {
          hasSubstring = true;
        }
      }

      if (hasPrefix) {
        prefixMatches.push(s);
      } else if (hasSubstring && substringMatches.length < 8) {
        substringMatches.push(s);
      }
    }

    const matches = prefixMatches.concat(substringMatches).slice(0, 8);

    state.acMatches = matches;
    state.acActiveIdx = -1;

    if (matches.length === 0) {
      dom.autocompleteList.classList.add('hidden');
      dom.autocompleteList.innerHTML = '';
      return;
    }

    dom.autocompleteList.innerHTML = '';
    matches.forEach(function (song, idx) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'ac-item';
      btn.innerHTML =
        '<span><strong>' +
        escapeHtml(song.animeEn) +
        '</strong> <small>(' +
        escapeHtml(song.animeTh) +
        ')</small></span>' +
        '<small>♪ ' +
        escapeHtml(song.songTitle) +
        '</small>';
      btn.addEventListener('click', function () {
        dom.inputTypingAnswer.value = song.animeEn;
        dom.autocompleteList.classList.add('hidden');
        dom.inputTypingAnswer.focus();
      });
      btn.dataset.idx = idx;
      dom.autocompleteList.appendChild(btn);
    });
    dom.autocompleteList.classList.remove('hidden');
  }

  // ==================== CLIPBOARD & CHALLENGE HASH ====================
  function copyTextToClipboard(text, successMsg) {
    if (!text) return;
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMsg);
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = doc.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    doc.body.appendChild(ta);
    ta.select();
    try {
      doc.execCommand('copy');
      showToast(successMsg);
    } catch (_err) {
      showToast('คัดลอกไม่สำเร็จ กรุณาคลุมดำและกด Ctrl+C');
    }
    doc.body.removeChild(ta);
  }

  function tryJoinChallengeCode(rawCode) {
    const decoded = AniQuiz.decodeChallenge(rawCode);
    if (!decoded) {
      dom.challengeErrorMsg.textContent = 'โค้ดคำท้าไม่ถูกต้อง กรุณาตรวจสอบว่าวางครบตั้งแต่ ASQ1-...';
      dom.challengeErrorMsg.classList.remove('hidden');
      SFX.playWrong();
      return;
    }
    SFX.playClick();
    openSetup('challenge-play', decoded);
  }

  function checkUrlChallengeHash() {
    const hash = String(global.location.hash || '');
    const roomMatch = hash.match(/room=([A-Za-z0-9]+)/);
    if (roomMatch && roomMatch[1] && Online) {
      const code = Online.normalizeRoomCode(roomMatch[1]);
      if (code) {
        openOnlineEntry(code);
        return;
      }
    }

    const m = hash.match(/challenge=([^&]+)/);
    if (m && m[1]) {
      const decoded = AniQuiz.decodeChallenge(decodeURIComponent(m[1]));
      if (decoded) {
        dom.inputChallengeCode.value = decodeURIComponent(m[1]);
        openSetup('challenge-play', decoded);
      }
    }
  }

  // ==================== INIT & EVENT BINDINGS ====================
  function buildEqualizerBars() {
    dom.eqBars.innerHTML = '';
    for (let i = 0; i < 28; i++) {
      const bar = doc.createElement('div');
      bar.className = 'eq-bar';
      bar.style.animationDelay = ((i * 73) % 700) + 'ms';
      bar.style.animationDuration = (520 + ((i * 97) % 450)) + 'ms';
      dom.eqBars.appendChild(bar);
    }
  }

  function bindPillGroup(groupEl, onPick) {
    groupEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.pill-btn');
      if (!btn || btn.disabled) return;
      SFX.playClick();
      const val = btn.dataset.value;
      setPillGroupValue(groupEl, val, false);
      onPick(val);
    });
  }

  function returnToLobby() {
    if (AniQuiz.VTuber && typeof AniQuiz.VTuber.isActive === 'function' && AniQuiz.VTuber.isActive()) {
      if (typeof AniQuiz.VTuber.handleHomeClick === 'function') {
        AniQuiz.VTuber.handleHomeClick();
        return;
      }
    }
    if (AniQuiz.Spyfall && typeof AniQuiz.Spyfall.isActive === 'function' && AniQuiz.Spyfall.isActive()) {
      if (typeof AniQuiz.Spyfall.handleHomeClick === 'function') {
        AniQuiz.Spyfall.handleHomeClick();
        return;
      }
    }
    if (state.currentScreen === 'game' && state.phase !== 'ended') {
      if (!global.confirm('ออกจากแมตช์ที่กำลังเล่นอยู่กลับหน้าหลักใช่ไหม?')) {
        return;
      }
    }
    if (state.online.active) {
      leaveOnlineRoom('lobby');
      return;
    }
    state.roundLoadToken += 1;
    clearAllTimers();
    stopAudio();
    state.phase = 'idle';
    refreshLobbyStats();
    showScreen('lobby');
  }

  function updateSfxButtonUi() {
    const isMuted = SFX.isMuted();
    dom.btnSfxToggle.textContent = isMuted ? '🔕 SFX: ปิด' : '🔔 SFX: เปิด';
    dom.btnSfxToggle.classList.toggle('is-muted', isMuted);
  }

  function updateCategoryCounts() {
    const counts = { all: AniQuiz.ANIME_SONGS.length, modern: 0, shonen: 0, classic: 0 };
    for (let i = 0; i < AniQuiz.ANIME_SONGS.length; i++) {
      const cat = AniQuiz.ANIME_SONGS[i].category;
      if (counts[cat] !== undefined) counts[cat] += 1;
    }

    const labelMap = {
      all: 'ทุกหมวด (' + counts.all + ' เพลง)',
      modern: 'ยุคใหม่ 2019+ (' + counts.modern + ')',
      shonen: 'ตำนาน Shonen (' + counts.shonen + ')',
      classic: 'คลาสสิก & มูฟวี่ (' + counts.classic + ')'
    };

    [dom.setupCategoryGroup, dom.onlineCategoryGroup].forEach(function (groupEl) {
      if (!groupEl) return;
      const buttons = groupEl.querySelectorAll('.pill-btn');
      buttons.forEach(function (btn) {
        const val = btn.dataset.value;
        if (labelMap[val]) btn.textContent = labelMap[val];
      });
    });
  }

  function init() {
    buildEqualizerBars();
    updateCategoryCounts();
    refreshLobbyStats();

    const savedVol = readNumberStorage(STORAGE_KEYS.VOLUME, 75);
    state.volume = Math.max(0, Math.min(1, savedVol / 100));
    dom.volumeSlider.value = Math.round(state.volume * 100);
    dom.volumeLabel.textContent = Math.round(state.volume * 100) + '%';
    audio.volume = state.volume;

    updateSfxButtonUi();

    dom.btnHome.addEventListener('click', returnToLobby);

    dom.volumeSlider.addEventListener('input', function (e) {
      const v = Number(e.target.value);
      state.volume = Math.max(0, Math.min(1, v / 100));
      dom.volumeLabel.textContent = v + '%';
      audio.volume = state.phase === 'buzzed' ? state.volume * 0.2 : state.volume;
      writeStorage(STORAGE_KEYS.VOLUME, v);
      if (AniQuiz.Spyfall && typeof AniQuiz.Spyfall.setVolume === 'function') {
        AniQuiz.Spyfall.setVolume(state.volume);
      }
      if (AniQuiz.VTuber && typeof AniQuiz.VTuber.setVolume === 'function') {
        AniQuiz.VTuber.setVolume(state.volume);
      }
    });

    dom.btnSfxToggle.addEventListener('click', function () {
      SFX.toggleMute();
      updateSfxButtonUi();
      if (!SFX.isMuted()) SFX.playClick();
    });

    dom.btnModeOnline.addEventListener('click', function () {
      SFX.playClick();
      openOnlineEntry('');
    });

    dom.btnModeSolo.addEventListener('click', function () {
      SFX.playClick();
      openSetup('solo', null);
    });

    dom.btnModeBuzzer.addEventListener('click', function () {
      SFX.playClick();
      openSetup('buzzer', null);
    });

    dom.btnModeChallenge.addEventListener('click', function () {
      SFX.playClick();
      openSetup('challenge-create', null);
    });

    dom.btnJoinChallenge.addEventListener('click', function () {
      tryJoinChallengeCode(dom.inputChallengeCode.value);
    });

    dom.inputChallengeCode.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        tryJoinChallengeCode(dom.inputChallengeCode.value);
      }
    });

    bindPillGroup(dom.setupCategoryGroup, function (v) {
      state.settings.category = v;
    });
    bindPillGroup(dom.setupRoundsGroup, function (v) {
      state.settings.rounds = Number(v);
    });
    bindPillGroup(dom.setupTimeGroup, function (v) {
      state.settings.timeLimit = Number(v);
    });
    bindPillGroup(dom.setupAnswerGroup, function (v) {
      state.settings.answerMode = v;
    });
    bindPillGroup(dom.setupPlayerCountGroup, function (v) {
      state.settings.playerCount = Number(v);
      renderBuzzerPlayerInputs();
    });

    dom.btnSetupBack.addEventListener('click', function () {
      SFX.playClick();
      showScreen('lobby');
    });

    dom.btnStartGame.addEventListener('click', startMatch);

    // Online Room UI Events
    dom.btnOnlineCreate.addEventListener('click', handleCreateOnlineRoom);
    dom.btnOnlineJoin.addEventListener('click', handleJoinOnlineRoom);
    dom.inputOnlineRoomCode.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleJoinOnlineRoom();
      }
    });
    dom.btnOnlineBack.addEventListener('click', function () {
      SFX.playClick();
      showScreen('lobby');
    });
    dom.btnOnlineLeave.addEventListener('click', function () {
      SFX.playClick();
      leaveOnlineRoom('lobby');
    });
    dom.btnOnlineCopyCode.addEventListener('click', function () {
      copyTextToClipboard(state.online.roomCode, 'คัดลอกรหัสห้อง ' + state.online.roomCode + ' แล้ว!');
    });
    dom.btnOnlineCopyLink.addEventListener('click', function () {
      const base = global.location.href.split('#')[0];
      const url = base + '#room=' + encodeURIComponent(state.online.roomCode);
      copyTextToClipboard(url, 'คัดลอกลิงก์ห้องออนไลน์แล้ว!');
    });
    dom.btnOnlineStart.addEventListener('click', hostStartOnlineMatch);

    bindPillGroup(dom.onlineCategoryGroup, function (v) {
      if (!state.online.isHost) return;
      state.settings.category = v;
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineRoundsGroup, function (v) {
      if (!state.online.isHost) return;
      state.settings.rounds = Number(v);
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineTimeGroup, function (v) {
      if (!state.online.isHost) return;
      state.settings.timeLimit = Number(v);
      broadcastRoomState();
    });
    bindPillGroup(dom.onlineAnswerGroup, function (v) {
      if (!state.online.isHost) return;
      state.settings.answerMode = v;
      broadcastRoomState();
    });

    dom.onlineEmojiBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.emoji-btn');
      if (!btn) return;
      SFX.playClick();
      sendOnlineChat(btn.dataset.emoji);
    });
    dom.btnOnlineChatSend.addEventListener('click', function () {
      sendOnlineChat();
    });
    dom.inputOnlineChat.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendOnlineChat();
      }
    });

    dom.btnReplayAudio.addEventListener('click', replayCurrentPreview);
    dom.btnSkipLoading.addEventListener('click', function () {
      if (state.phase !== 'loading') return;
      if (state.mode === 'online') {
        if (state.online.isHost) {
          hostPrepareOnlineRound();
        } else {
          showToast('รอหัวหน้าห้องจัดการเพลง...');
        }
        return;
      }
      const next = pickNextUnusedSong();
      if (next) {
        state.roundSong = next;
        if (state.settings.answerMode === 'choice') {
          state.roundChoices = generateChoicesForSong(next);
          renderChoices(state.roundChoices, true);
        }
        loadAndPlayRound(0);
      }
    });

    dom.btnAutoplayUnlock.addEventListener('click', function () {
      dom.autoplayOverlay.classList.add('hidden');
      audio
        .play()
        .then(function () {
          if (state.mode === 'online') {
            beginOnlineGuessingClient();
          } else {
            beginGuessingPhase();
          }
        })
        .catch(function () {
          showToast('ไม่สามารถเล่นเสียงได้ กรุณาเช็กเสียงอุปกรณ์');
        });
    });

    dom.btnRetryAudio.addEventListener('click', function () {
      if (state.mode === 'online') {
        if (state.online.isHost) hostPrepareOnlineRound();
        else retryOnlineAudioClient();
        return;
      }
      loadAndPlayRound(0);
    });

    dom.btnSwapSong.addEventListener('click', function () {
      if (state.mode === 'online') {
        if (state.online.isHost) {
          hostPrepareOnlineRound();
        } else {
          showToast('รอหัวหน้าห้องสลับเพลงให้...');
        }
        return;
      }
      const next = pickNextUnusedSong();
      if (next) {
        state.roundSong = next;
        if (state.settings.answerMode === 'choice') {
          state.roundChoices = generateChoicesForSong(next);
          renderChoices(state.roundChoices, true);
        }
        loadAndPlayRound(0);
      } else {
        finishMatch();
      }
    });

    dom.inputTypingAnswer.addEventListener('input', function (e) {
      updateAutocomplete(e.target.value);
    });

    dom.inputTypingAnswer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && state.acMatches.length > 0) {
        e.preventDefault();
        state.acActiveIdx = (state.acActiveIdx + 1) % state.acMatches.length;
        highlightAutocompleteItem();
      } else if (e.key === 'ArrowUp' && state.acMatches.length > 0) {
        e.preventDefault();
        state.acActiveIdx =
          (state.acActiveIdx - 1 + state.acMatches.length) % state.acMatches.length;
        highlightAutocompleteItem();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        if (state.acActiveIdx >= 0 && state.acMatches[state.acActiveIdx]) {
          dom.inputTypingAnswer.value = state.acMatches[state.acActiveIdx].animeEn;
          dom.autocompleteList.classList.add('hidden');
          state.acActiveIdx = -1;
        } else {
          handleTypingSubmit();
        }
      } else if (e.key === 'Escape') {
        dom.autocompleteList.classList.add('hidden');
      }
    });

    dom.btnSubmitTyping.addEventListener('click', handleTypingSubmit);
    dom.btnNextRound.addEventListener('click', advanceRound);

    dom.btnCopyCode.addEventListener('click', function () {
      copyTextToClipboard(state.generatedChallengeCode, 'คัดลอกโค้ดคำท้าเรียบร้อย!');
    });

    dom.btnCopyLink.addEventListener('click', function () {
      const base = global.location.href.split('#')[0];
      const url = base + '#challenge=' + encodeURIComponent(state.generatedChallengeCode);
      copyTextToClipboard(url, 'คัดลอกลิงก์คำท้าเรียบร้อย!');
    });

    dom.btnCopyInvite.addEventListener('click', function () {
      const invite =
        '🎵 มาแข่งทายเพลงอนิเมะ 30 วิกับ ' +
        state.settings.playerName +
        ' หน่อย!\nได้ตั้ง ' +
        state.score.toLocaleString() +
        ' แต้ม (' +
        state.correctCount +
        '/' +
        state.settings.rounds +
        ' ข้อ)\nเอาโค้ดนี้ไปใส่ในโหมดรับคำท้าเลย:\n' +
        state.generatedChallengeCode;
      copyTextToClipboard(invite, 'คัดลอกข้อความชวนเพื่อนเรียบร้อย!');
    });

    dom.btnPlayAgain.addEventListener('click', function () {
      SFX.playClick();
      if (state.mode === 'online') {
        if (!state.online.isHost) return;
        state.online.players.forEach(function (p) {
          p.score = 0;
          p.streak = 0;
          p.correctCount = 0;
          p.answeredRound = -1;
          p.lastDelta = 0;
        });
        Online.publish({ type: 'RETURN_LOBBY', players: state.online.players }, 1);
        broadcastRoomState();
        enterOnlineRoomUi();
        return;
      }
      if (state.mode === 'challenge-play') {
        openSetup('challenge-create', null);
      } else {
        startMatch();
      }
    });

    dom.btnBackLobby.addEventListener('click', function () {
      SFX.playClick();
      if (state.online.active) {
        leaveOnlineRoom('lobby');
        return;
      }
      refreshLobbyStats();
      showScreen('lobby');
    });

    doc.addEventListener('keydown', handleGlobalKeydown);
    checkUrlChallengeHash();
  }

  function highlightAutocompleteItem() {
    const items = dom.autocompleteList.querySelectorAll('.ac-item');
    items.forEach(function (elItem, idx) {
      elItem.classList.toggle('active', idx === state.acActiveIdx);
    });
  }

  function handleGlobalKeydown(e) {
    if (state.currentScreen !== 'game') return;

    const active = doc.activeElement;
    const isTypingInBox =
      active &&
      (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') &&
      !active.disabled;

    // Buzzer hotkeys (Q/P/Z/M)
    if (state.mode === 'buzzer' && state.phase === 'guessing' && !isTypingInBox) {
      for (let i = 0; i < state.players.length; i++) {
        if (e.code === state.players[i].code) {
          e.preventDefault();
          handlePlayerBuzz(i);
          return;
        }
      }
    }

    // Space to replay audio when not typing
    if (e.code === 'Space' && !isTypingInBox && state.phase !== 'revealed') {
      e.preventDefault();
      replayCurrentPreview();
      return;
    }

    // Enter to go next round on reveal
    if (e.key === 'Enter' && state.phase === 'revealed' && e.target !== dom.inputTypingAnswer) {
      e.preventDefault();
      advanceRound();
      return;
    }

    // Number keys 1-4 for Choice mode
    if (!isTypingInBox && state.settings.answerMode === 'choice') {
      const canAnswer =
        (state.mode !== 'buzzer' && state.phase === 'guessing') ||
        (state.mode === 'buzzer' && state.phase === 'buzzed');
      if (!canAnswer) return;

      const keyNum = Number(e.key);
      if (keyNum >= 1 && keyNum <= 4) {
        const btns = dom.choicesGrid.querySelectorAll('.choice-btn');
        const targetBtn = btns[keyNum - 1];
        if (targetBtn && !targetBtn.disabled && state.roundChoices[keyNum - 1]) {
          e.preventDefault();
          handleChoiceSelected(state.roundChoices[keyNum - 1], targetBtn);
        }
      }
    }
  }

  AniQuiz.App = {
    showScreen: showScreen,
    showToast: showToast,
    copyTextToClipboard: copyTextToClipboard,
    getVolume: function () {
      return state.volume;
    },
    stopQuizAudio: function () {
      clearAllTimers();
      stopAudio();
    },
    refreshLobbyStats: refreshLobbyStats
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
