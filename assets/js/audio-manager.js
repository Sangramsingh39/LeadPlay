/* ==========================================================================
   LEADPLAY — Reusable Global Voice Narration Engine (audio-manager.js)
   Web Speech API initial implementation + future MP3 HTML5 Audio hook.
   Strictly respects autoplay rules, prevents overlap, supports pause/resume/
   replay/stop/mute, hover timers, and IntersectionObserver triggers.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'lp_audio_pref_v1';
  const cfg = (window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.audio) || {
    speechRate: 0.96,
    speechPitch: 1.0,
    speechVolume: 0.95,
    preferredLang: 'en-US',
    hoverDelayMs: 700,
    sectionThreshold: 0.58,
    sectionDelayMs: 650,
    mp3Sources: {}
  };

  class AudioManager {
    constructor() {
      this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
      this.pref = this._loadPref(); // null | 'enabled' | 'muted'
      this.enabled = this.pref === 'enabled';
      this.isPlaying = false;
      this.isPaused = false;
      this.currentId = null;
      this.currentTitle = '';
      this.currentText = '';
      this.currentSource = null; // 'manual' | 'scene' | 'section' | 'hover'
      this.lastManualStopId = null;
      this.activeUtterance = null;
      this.activeHtmlAudio = null;
      this.hoverTimer = null;
      this.sectionTimer = null;
      this.playedSections = new Set();
      this.autoDismissed = false;
      this.voices = [];
      this.selectedVoice = null;
      this.listeners = new Set();
      this._sessionToken = 0;

      if (this.supported) {
        this._loadVoices();
        if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
          window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
        }
      }

      window.addEventListener('pagehide', () => this.stop(false));
      window.addEventListener('beforeunload', () => this.stop(false));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.isPlaying) {
          this.pause();
        }
      });
    }

    _loadPref() {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch (e) {
        return null;
      }
    }

    _savePref(val) {
      try {
        localStorage.setItem(STORAGE_KEY, val);
      } catch (e) {
        /* ignore storage restrictions */
      }
    }

    _loadVoices() {
      try {
        const list = window.speechSynthesis.getVoices() || [];
        if (!list.length) return;
        this.voices = list;

        // Rank voices to pick the warmest, softest, most natural human-like English voice
        const scoreVoice = (v) => {
          const n = (v.name || '').toLowerCase();
          const l = (v.lang || '').toLowerCase();
          if (!l.startsWith('en')) return -100;
          let score = 0;
          // Strongly prefer neural / natural / enhanced / studio voices
          if (n.includes('natural')) score += 60;
          if (n.includes('neural')) score += 55;
          if (n.includes('online')) score += 45;
          if (n.includes('enhanced') || n.includes('premium') || n.includes('siri')) score += 45;
          // Warm conversational female / soft business voices
          if (/aria|jenny|ava|emma|sonia|libby|natasha|samantha|serena|karen|moira|tessa|allison|google uk english female/.test(n)) score += 32;
          if (n.includes('google us english')) score += 26;
          if (n.includes('google')) score += 15;
          if (l.startsWith('en-gb') || l.startsWith('en-au')) score += 6;
          if (l.startsWith('en-us')) score += 5;
          // Deprioritize older robotic desktop voices
          if (/espeak|festival|david|mark|george|richard|zira|hazel/.test(n)) score -= 28;
          return score;
        };

        const ranked = [...list].sort((a, b) => scoreVoice(b) - scoreVoice(a));
        this.selectedVoice = ranked[0] || list[0];
      } catch (e) {
        /* ignore */
      }
    }

    onChange(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    _emit() {
      const state = this.getState();
      this.listeners.forEach((fn) => {
        try { fn(state); } catch (e) { /* noop */ }
      });
      window.dispatchEvent(new CustomEvent('lp:audiochange', { detail: state }));
    }

    getState() {
      return {
        supported: this.supported,
        pref: this.pref,
        enabled: this.enabled,
        isPlaying: this.isPlaying,
        isPaused: this.isPaused,
        currentId: this.currentId,
        currentTitle: this.currentTitle,
        currentText: this.currentText,
        currentSource: this.currentSource,
        autoDismissed: this.autoDismissed
      };
    }

    setPreference(enabled) {
      this.enabled = Boolean(enabled);
      this.pref = this.enabled ? 'enabled' : 'muted';
      this._savePref(this.pref);
      if (!this.enabled) {
        this.cancelHover();
        this.cancelSectionTimer();
        this.stop(false);
      } else {
        this.lastManualStopId = null;
        this.autoDismissed = false;
      }
      this._emit();
    }

    toggleMute() {
      this.setPreference(!this.enabled);
    }

    dismiss() {
      // Closing the voice popup blocks ALL auto-narration (slides, scroll, hover)
      // until page refresh or an explicit user click on a Listen / Play button.
      this.autoDismissed = true;
      this.cancelHover();
      this.cancelSectionTimer();
      this._stopInternal();
      this.isPlaying = false;
      this.isPaused = false;
      if (this.currentId) this.lastManualStopId = this.currentId;
      this._emit();
    }

    play({ id, title, text, source = 'manual', force = false }) {
      if (!text) return;

      // Respect autoplay/mute for automatic triggers
      if (source !== 'manual' && !this.enabled) return;

      // Once user closed the voice popup, NEVER auto-reopen or auto-speak
      // on slide change, scroll, or hover — only on explicit Listen click or refresh.
      if (source !== 'manual' && this.autoDismissed) return;

      // If user explicitly stopped this item, do not immediately auto-replay
      if (source !== 'manual' && this.lastManualStopId === id && !force) return;

      // Explicit manual play enables sound smoothly and clears dismissal lock
      if (source === 'manual') {
        this.autoDismissed = false;
        this.lastManualStopId = null;
        if (!this.enabled) {
          this.enabled = true;
          this.pref = 'enabled';
          this._savePref('enabled');
        }
      }

      // Avoid restarting identical currently playing narration from non-manual triggers
      if (source !== 'manual' && this.isPlaying && this.currentId === id) return;

      this.cancelHover();
      this._stopInternal();

      const token = ++this._sessionToken;
      this.currentId = id || 'narration';
      this.currentTitle = title || 'LEADPLAY Narration';
      this.currentText = text;
      this.currentSource = source;
      this.isPlaying = false;
      this.isPaused = false;

      if (source === 'manual') {
        this.lastManualStopId = null;
      }

      // Future MP3 hook via HTML5 Audio API
      const mp3 = cfg.mp3Sources && cfg.mp3Sources[this.currentId];
      if (mp3) {
        this._playMp3(mp3, token);
        return;
      }

      if (!this.supported) {
        // Gracefully expose transcript even without speech synthesis
        this._emit();
        return;
      }

      try {
        // Gentle phrasing adjustment for softer, more natural human-like pauses
        const softened = String(text)
          .replace(/\s*—\s*/g, ', ')
          .replace(/\s*\.\s+/g, '.  ');
        const utter = new SpeechSynthesisUtterance(softened);
        utter.rate = 0.90;
        utter.pitch = 1.03;
        utter.volume = 0.94;
        utter.lang = (this.selectedVoice && this.selectedVoice.lang) || cfg.preferredLang || 'en-US';
        if (this.selectedVoice) utter.voice = this.selectedVoice;

        utter.onstart = () => {
          if (token !== this._sessionToken) return;
          this.isPlaying = true;
          this.isPaused = false;
          this._emit();
        };

        utter.onend = () => {
          if (token !== this._sessionToken) return;
          this.isPlaying = false;
          this.isPaused = false;
          this.activeUtterance = null;
          this._emit();
        };

        utter.onerror = () => {
          if (token !== this._sessionToken) return;
          this.isPlaying = false;
          this.isPaused = false;
          this.activeUtterance = null;
          this._emit();
        };

        this.activeUtterance = utter;
        this.isPlaying = true; // optimistic for immediate UI response
        this._emit();
        window.speechSynthesis.speak(utter);
      } catch (e) {
        this.isPlaying = false;
        this.isPaused = false;
        this._emit();
      }
    }

    _playMp3(src, token) {
      try {
        const audio = new Audio(src);
        this.activeHtmlAudio = audio;
        audio.onplay = () => {
          if (token !== this._sessionToken) return;
          this.isPlaying = true;
          this.isPaused = false;
          this._emit();
        };
        audio.onended = () => {
          if (token !== this._sessionToken) return;
          this.isPlaying = false;
          this.isPaused = false;
          this.activeHtmlAudio = null;
          this._emit();
        };
        audio.onerror = () => {
          if (token !== this._sessionToken) return;
          this.activeHtmlAudio = null;
          this._emit();
        };
        audio.play().catch(() => {
          this.isPlaying = false;
          this._emit();
        });
      } catch (e) {
        this._emit();
      }
    }

    pause() {
      if (this.activeHtmlAudio && !this.activeHtmlAudio.paused) {
        this.activeHtmlAudio.pause();
        this.isPaused = true;
        this.isPlaying = false;
        this._emit();
        return;
      }
      if (this.supported && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        this.isPaused = true;
        this.isPlaying = false;
        this._emit();
      }
    }

    resume() {
      if (this.activeHtmlAudio && this.activeHtmlAudio.paused && this.isPaused) {
        this.activeHtmlAudio.play().catch(() => {});
        this.isPaused = false;
        this.isPlaying = true;
        this._emit();
        return;
      }
      if (this.supported && this.isPaused) {
        window.speechSynthesis.resume();
        this.isPaused = false;
        this.isPlaying = true;
        this._emit();
      } else if (this.currentText) {
        this.play({
          id: this.currentId,
          title: this.currentTitle,
          text: this.currentText,
          source: 'manual',
          force: true
        });
      }
    }

    replay() {
      if (!this.currentText) return;
      this.play({
        id: this.currentId,
        title: this.currentTitle,
        text: this.currentText,
        source: 'manual',
        force: true
      });
    }

    stop(isManual = true) {
      if (isManual && this.currentId) {
        this.lastManualStopId = this.currentId;
      }
      this.cancelHover();
      this.cancelSectionTimer();
      this._stopInternal();
      this.isPlaying = false;
      this.isPaused = false;
      this._emit();
    }

    _stopInternal() {
      this._sessionToken++;
      if (this.activeHtmlAudio) {
        try {
          this.activeHtmlAudio.pause();
          this.activeHtmlAudio.currentTime = 0;
        } catch (e) { /* noop */ }
        this.activeHtmlAudio = null;
      }
      if (this.supported) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) { /* noop */ }
      }
      this.activeUtterance = null;
    }

    scheduleHover(payload) {
      if (!this.enabled || this.autoDismissed) return;
      if (this.currentSource === 'manual' && this.isPlaying) return;
      this.cancelHover();
      this.hoverTimer = setTimeout(() => {
        if (!this.enabled || this.autoDismissed) return;
        this.play({ ...payload, source: 'hover' });
      }, cfg.hoverDelayMs || 700);
    }

    cancelHover() {
      if (this.hoverTimer) {
        clearTimeout(this.hoverTimer);
        this.hoverTimer = null;
      }
    }

    leaveHover(id) {
      this.cancelHover();
      if (this.currentSource === 'hover' && (!id || this.currentId === id)) {
        this.stop(false);
      }
    }

    scheduleSection(payload) {
      if (!this.enabled || this.autoDismissed) return;
      if (this.currentSource === 'manual' && this.isPlaying) return;
      if (this.playedSections.has(payload.id)) return;
      this.cancelSectionTimer();
      this.sectionTimer = setTimeout(() => {
        if (!this.enabled || this.autoDismissed) return;
        if (this.currentSource === 'manual' && this.isPlaying) return;
        if (this.playedSections.has(payload.id)) return;
        this.playedSections.add(payload.id);
        this.play({ ...payload, source: 'section' });
      }, cfg.sectionDelayMs || 650);
    }

    cancelSectionTimer() {
      if (this.sectionTimer) {
        clearTimeout(this.sectionTimer);
        this.sectionTimer = null;
      }
    }
  }

  window.LEADPLAY_AUDIO = new AudioManager();
})();
