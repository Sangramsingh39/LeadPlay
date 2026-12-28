/* ==========================================================================
   LEADPLAY — Narration UI, First-Visit Prompt, Floating Player & Observers
   (narration.js)
   ========================================================================== */

(function () {
  'use strict';

  function initNarrationUI() {
    const audio = window.LEADPLAY_AUDIO;
    if (!audio) return;

    const soundBtn = document.getElementById('lpSoundToggle');
    const promptEl = document.getElementById('lpAudioPrompt');
    const enableBtn = document.getElementById('lpEnableAudioBtn');
    const mutedBtn = document.getElementById('lpContinueMutedBtn');
    const playerEl = document.getElementById('lpAudioPlayer');

    const titleEl = document.getElementById('lpApTitle');
    const labelEl = document.getElementById('lpApLabel');
    const statusEl = document.getElementById('lpApStatus');
    const playPauseBtn = document.getElementById('lpApPlayPause');
    const replayBtn = document.getElementById('lpApReplay');
    const stopBtn = document.getElementById('lpApStop');
    const muteBtn = document.getElementById('lpApMute');
    const closeBtn = document.getElementById('lpApClose');
    const transcriptBtn = document.getElementById('lpApTranscriptBtn');
    const transcriptEl = document.getElementById('lpApTranscript');
    let playerDismissed = false;

    // Sync UI state from AudioManager
    function sync(state) {
      if (state.isPlaying) {
        playerDismissed = false;
      }

      if (soundBtn) {
        soundBtn.classList.toggle('is-enabled', state.enabled);
        soundBtn.classList.toggle('is-playing', state.isPlaying);
        soundBtn.setAttribute('aria-pressed', String(state.enabled));
        const lbl = soundBtn.querySelector('.lp-sound-label');
        if (lbl) lbl.textContent = state.enabled ? 'Sound On' : 'Sound Off';
      }

      if (playerEl) {
        const showPlayer = !state.autoDismissed && !playerDismissed && (Boolean(state.currentText) || state.isPlaying || state.isPaused);
        playerEl.classList.toggle('is-visible', showPlayer);
        playerEl.classList.toggle('is-playing', state.isPlaying);
      }

      if (titleEl && state.currentTitle) titleEl.textContent = state.currentTitle;
      if (labelEl) {
        if (!state.supported) {
          labelEl.textContent = 'Transcript Available';
        } else if (state.isPlaying) {
          labelEl.textContent = 'Now Narrating';
        } else if (state.isPaused) {
          labelEl.textContent = 'Paused';
        } else {
          labelEl.textContent = state.enabled ? 'Voice Ready' : 'Muted';
        }
      }
      if (statusEl) {
        statusEl.textContent = !state.supported
          ? 'Browser speech synthesis unavailable — showing script transcript.'
          : state.enabled
            ? 'Web Speech API narration (MP3-ready)'
            : 'Sound muted';
      }
      if (transcriptEl) {
        transcriptEl.textContent = state.currentText || '';
      }
      if (playPauseBtn) {
        playPauseBtn.setAttribute('aria-label', state.isPlaying ? 'Pause narration' : 'Play narration');
        playPauseBtn.innerHTML = state.isPlaying
          ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>'
          : '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>';
      }
      if (muteBtn) {
        muteBtn.classList.toggle('is-active', !state.enabled);
        muteBtn.setAttribute('aria-label', state.enabled ? 'Mute narration' : 'Unmute narration');
      }
    }

    audio.onChange(sync);
    sync(audio.getState());

    // First-visit non-blocking preference prompt
    if (promptEl && audio.pref === null) {
      setTimeout(() => {
        if (audio.pref === null) promptEl.classList.add('is-visible');
      }, 900);
    }

    if (enableBtn) {
      enableBtn.addEventListener('click', () => {
        audio.setPreference(true);
        if (promptEl) promptEl.classList.remove('is-visible');
        // Play initial active scene / page intro narration right after explicit gesture
        const introEl = document.querySelector('.lp-scene.is-active[data-narration], [data-page-intro][data-narration]');
        if (introEl) {
          audio.play({
            id: introEl.dataset.narrationId || 'intro',
            title: introEl.dataset.narrationTitle || 'Introduction',
            text: introEl.dataset.narration,
            source: 'manual',
            force: true
          });
        }
      });
    }

    if (mutedBtn) {
      mutedBtn.addEventListener('click', () => {
        audio.setPreference(false);
        if (promptEl) promptEl.classList.remove('is-visible');
      });
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const wasEnabled = audio.enabled;
        audio.toggleMute();
        if (promptEl) promptEl.classList.remove('is-visible');
        if (!wasEnabled && audio.enabled) {
          playerDismissed = false;
          const active = document.querySelector('.lp-scene.is-active[data-narration], [data-page-intro][data-narration]');
          if (active) {
            audio.play({
              id: active.dataset.narrationId || 'intro',
              title: active.dataset.narrationTitle || 'Introduction',
              text: active.dataset.narration,
              source: 'manual',
              force: true
            });
          }
        }
      });
    }

    // Floating player controls
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', () => {
        if (audio.isPlaying) audio.pause();
        else if (audio.isPaused) audio.resume();
        else audio.replay();
      });
    }
    if (replayBtn) replayBtn.addEventListener('click', () => audio.replay());
    if (stopBtn) stopBtn.addEventListener('click', () => audio.stop(true));
    if (muteBtn) muteBtn.addEventListener('click', () => audio.toggleMute());
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        playerDismissed = true;
        if (typeof audio.dismiss === 'function') audio.dismiss();
        else {
          audio.cancelHover();
          audio.cancelSectionTimer();
          audio.stop(true);
        }
        if (playerEl) {
          playerEl.classList.remove('is-visible', 'is-playing');
        }
        if (transcriptEl && transcriptBtn) {
          transcriptEl.classList.remove('is-open');
          transcriptBtn.classList.remove('is-active');
          transcriptBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    if (transcriptBtn && transcriptEl) {
      transcriptBtn.addEventListener('click', () => {
        const open = transcriptEl.classList.toggle('is-open');
        transcriptBtn.classList.toggle('is-active', open);
        transcriptBtn.setAttribute('aria-expanded', String(open));
      });
    }

    // Explicit manual listen buttons ([data-listen-btn])
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-listen-btn]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      if (promptEl) promptEl.classList.remove('is-visible');
      audio.play({
        id: btn.dataset.narrationId || 'clip',
        title: btn.dataset.narrationTitle || 'LEADPLAY Narration',
        text: btn.dataset.narration || '',
        source: 'manual',
        force: true
      });
    });

    // Hover-triggered narration (700ms delay) on designated visuals/cards only
    document.querySelectorAll('[data-hover-narration]').forEach((el) => {
      const payload = () => ({
        id: el.dataset.narrationId || 'hover',
        title: el.dataset.narrationTitle || 'Service Preview',
        text: el.dataset.narration || ''
      });
      el.addEventListener('pointerenter', (ev) => {
        if (ev.pointerType !== 'mouse') return;
        audio.scheduleHover(payload());
      });
      el.addEventListener('pointerleave', () => {
        audio.leaveHover(el.dataset.narrationId);
      });
    });

    // Automatic section visibility narration (threshold ~58-60%)
    const sectionTargets = document.querySelectorAll('[data-auto-narration]');
    if ('IntersectionObserver' in window && sectionTargets.length) {
      const threshold = (window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.audio.sectionThreshold) || 0.58;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            audio.scheduleSection({
              id: el.dataset.narrationId || el.id || 'section',
              title: el.dataset.narrationTitle || 'Section',
              text: el.dataset.narration || ''
            });
          } else {
            audio.cancelSectionTimer();
          }
        });
      }, { threshold: [threshold] });
      sectionTargets.forEach((el) => obs.observe(el));
    }
  }

  document.addEventListener('DOMContentLoaded', initNarrationUI);
})();
