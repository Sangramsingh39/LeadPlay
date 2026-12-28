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
        // Prefer natural/calm English business voice
        const preferred = [
          'Google UK English Female',
          'Google US English',
          'Microsoft Aria Online (Natural) - English (United States)',
          'Microsoft Guy Online (Natural) - English (United States)',
          'Samantha',
          'Daniel',
          'Karen',
          'Moira'
        ];
        for (const name of preferred) {
          const found = list.find((v) => v.name === name);
          if (found) {
            this.selectedVoice = found;
            return;
          }
        }
        this.selectedVoice =
          list.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
          list.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-us')) ||
          list.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
          list[0];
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
        currentSource: this.currentSource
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
      }
      this._emit();
    }

    toggleMute() {
      this.setPreference(!this.enabled);
    }

    play({ id, title, text, source = 'manual', force = false }) {
      if (!text) return;

      // Respect autoplay/mute for automatic triggers
      if (source !== 'manual' && !this.enabled) return;

      // If user explicitly stopped this item, do not immediately auto-replay
      if (source !== 'manual' && this.lastManualStopId === id && !force) return;

      // Explicit manual play enables sound smoothly
      if (source === 'manual' && !this.enabled) {
        this.enabled = true;
        this.pref = 'enabled';
        this._savePref('enabled');
        this.lastManualStopId = null;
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
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = cfg.speechRate || 0.96;
        utter.pitch = cfg.speechPitch || 1.0;
        utter.volume = cfg.speechVolume || 0.95;
        utter.lang = cfg.preferredLang || 'en-US';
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
      if (!this.enabled) return;
      if (this.currentSource === 'manual' && this.isPlaying) return;
      this.cancelHover();
      this.hoverTimer = setTimeout(() => {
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
      if (!this.enabled) return;
      if (this.currentSource === 'manual' && this.isPlaying) return;
      if (this.playedSections.has(payload.id)) return;
      this.cancelSectionTimer();
      this.sectionTimer = setTimeout(() => {
        if (!this.enabled) return;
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
