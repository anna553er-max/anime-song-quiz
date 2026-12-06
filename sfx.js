(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});
  const STORAGE_MUTE_KEY = 'aniquiz_sfx_muted';

  let audioCtx = null;
  let muted = false;

  try {
    muted = global.localStorage.getItem(STORAGE_MUTE_KEY) === '1';
  } catch (_err) {
    muted = false;
  }

  function getContext() {
    if (muted) return null;
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtx = new Ctx();
      } catch (_err) {
        return null;
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal, delaySec, endFreq) {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const startAt = ctx.currentTime + (delaySec || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, startAt);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startAt + duration);
      }

      const vol = gainVal || 0.12;
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(vol, startAt + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + duration + 0.02);
    } catch (_err) {
      // Ignore oscillator errors gracefully
    }
  }

  const SFX = {
    isMuted: function () {
      return muted;
    },

    setMuted: function (value) {
      muted = Boolean(value);
      try {
        global.localStorage.setItem(STORAGE_MUTE_KEY, muted ? '1' : '0');
      } catch (_err) {
        // ignore storage restrictions
      }
      return muted;
    },

    toggleMute: function () {
      return this.setMuted(!muted);
    },

    playClick: function () {
      playTone(680, 0.06, 'triangle', 0.07, 0, 520);
    },

    playCorrect: function (combo) {
      const step = Math.min(Number(combo || 1) - 1, 6) * 35;
      playTone(523.25 + step, 0.11, 'triangle', 0.13, 0);
      playTone(659.25 + step, 0.12, 'triangle', 0.13, 0.07);
      playTone(783.99 + step, 0.22, 'sine', 0.15, 0.14);
    },

    playWrong: function () {
      playTone(210, 0.18, 'sawtooth', 0.09, 0, 165);
      playTone(155, 0.28, 'sawtooth', 0.09, 0.14, 110);
    },

    playBuzzer: function (playerIdx) {
      const baseFreqs = [440, 523.25, 587.33, 659.25];
      const base = baseFreqs[(playerIdx || 0) % baseFreqs.length];
      playTone(base, 0.09, 'square', 0.11, 0);
      playTone(base * 1.5, 0.18, 'triangle', 0.14, 0.07);
    },

    playTick: function (urgent) {
      if (urgent) {
        playTone(980, 0.055, 'square', 0.07, 0, 820);
      } else {
        playTone(620, 0.035, 'sine', 0.04, 0);
      }
    },

    playReveal: function () {
      playTone(440, 0.12, 'sine', 0.09, 0);
      playTone(554.37, 0.16, 'sine', 0.09, 0.08);
    },

    playFanfare: function () {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (n, idx) {
        playTone(n, idx === notes.length - 1 ? 0.36 : 0.13, 'triangle', 0.14, idx * 0.09);
      });
    }
  };

  AniQuiz.SFX = SFX;
})(window);
