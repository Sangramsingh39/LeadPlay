/* ==========================================================================
   LEADPLAY — 10-Scene Netflix-Style Cinematic Hero Slider (slider.js)
   Supports GSAP timelines, keyboard navigation, touch swipe, autoplay pause
   while narration is active, progress indicators, and dual scene toggles.
   ========================================================================== */

(function () {
  'use strict';

  function initHeroSlider() {
    const slider = document.getElementById('lpHeroSlider');
    if (!slider) return;

    const scenes = Array.from(slider.querySelectorAll('.lp-scene'));
    const total = scenes.length;
    if (!total) return;

    const prevBtn = document.getElementById('lpPrevScene');
    const nextBtn = document.getElementById('lpNextScene');
    const playPauseBtn = document.getElementById('lpSliderPlayPause');
    const counterEl = document.getElementById('lpSlideCounter');
    const progressWrap = document.getElementById('lpHeroProgress');

    const cfg = (window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.slider) || {
      autoplayDefault: true,
      slideDurationMs: 11000
    };

    let current = 0;
    let isPlaying = cfg.autoplayDefault;
    let pausedForAudio = false;
    let timer = null;
    let progressStart = 0;
    let progressRAF = null;
    let seqTimer = null;

    // Build clickable progress segments
    if (progressWrap) {
      progressWrap.innerHTML = scenes.map((s, i) => `
        <button type="button" class="lp-progress-seg${i === 0 ? ' is-current' : ''}" data-go="${i}"
          aria-label="Go to scene ${i + 1}: ${s.dataset.sceneLabel || ''}"><i></i></button>
      `).join('');
    }
    const segs = progressWrap ? Array.from(progressWrap.querySelectorAll('.lp-progress-seg')) : [];

    function updatePlayPauseUI() {
      if (!playPauseBtn) return;
      const effective = isPlaying && !pausedForAudio;
      playPauseBtn.setAttribute('aria-label', effective ? 'Pause presentation' : 'Play presentation');
      playPauseBtn.setAttribute('title', effective ? 'Pause slideshow' : 'Play slideshow');
      playPauseBtn.innerHTML = effective
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>';
    }

    function clearTimers() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (progressRAF) { cancelAnimationFrame(progressRAF); progressRAF = null; }
      if (seqTimer) { clearInterval(seqTimer); seqTimer = null; }
    }

    function runSequenceHighlight(sceneEl) {
      const pills = Array.from(sceneEl.querySelectorAll('.lp-seq-pill, .lp-bant-chip'));
      if (!pills.length) return;
      let idx = 0;
      const paint = () => {
        pills.forEach((p, i) => p.classList.toggle('is-lit', i <= idx));
        idx = (idx + 1) % pills.length;
      };
      paint();
      seqTimer = setInterval(paint, 1750);
    }

    function startAutoplayProgress() {
      if (!isPlaying || pausedForAudio) return;
      progressStart = performance.now();
      const seg = segs[current];
      const fill = seg ? seg.querySelector('i') : null;

      const tick = (now) => {
        if (!isPlaying || pausedForAudio) return;
        const pct = Math.min(100, ((now - progressStart) / cfg.slideDurationMs) * 100);
        if (fill) fill.style.width = `${pct}%`;
        if (pct < 100) {
          progressRAF = requestAnimationFrame(tick);
        } else {
          goTo((current + 1) % total, false);
        }
      };
      progressRAF = requestAnimationFrame(tick);
    }

    function goTo(index, isUserAction = true) {
      clearTimers();
      const prevIdx = current;
      current = (index + total) % total;
      const nextScene = scenes[current];
      const prevScene = scenes[prevIdx];

      scenes.forEach((s, i) => {
        s.classList.toggle('is-active', i === current);
        s.setAttribute('aria-hidden', String(i !== current));
      });

      segs.forEach((seg, i) => {
        seg.classList.toggle('is-done', i < current);
        seg.classList.toggle('is-current', i === current);
        const fill = seg.querySelector('i');
        if (fill) fill.style.width = i < current ? '100%' : '0%';
      });

      if (counterEl) {
        const curStr = String(current + 1).padStart(2, '0');
        const totStr = String(total).padStart(2, '0');
        counterEl.innerHTML = `<strong>${curStr}</strong> / ${totStr}`;
      }

      // Smooth GSAP reveal animation (kill stale tweens so slides never stick dim)
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (window.gsap && !reduced) {
        window.gsap.killTweensOf(scenes);
        scenes.forEach((s, i) => {
          if (i !== current && i !== prevIdx) {
            window.gsap.set(s, { clearProps: 'opacity,transform' });
          }
        });
        if (prevScene && prevScene !== nextScene) {
          window.gsap.set(prevScene, { opacity: 0 });
        }
        window.gsap.fromTo(nextScene,
          { opacity: 0.01 },
          { opacity: 1, duration: 0.42, ease: 'power2.out', clearProps: 'opacity' }
        );
        const contentEls = nextScene.querySelectorAll('.lp-scene-kicker, .lp-hero-title, .lp-hero-subtitle, .lp-hero-actions');
        window.gsap.killTweensOf(contentEls);
        window.gsap.fromTo(contentEls,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.52, stagger: 0.06, ease: 'power3.out', clearProps: 'opacity,transform' }
        );
        const visual = nextScene.querySelector('.lp-hero-visual');
        if (visual) {
          window.gsap.killTweensOf(visual);
          window.gsap.fromTo(visual,
            { opacity: 0.25, scale: 0.97 },
            { opacity: 1, scale: 1, duration: 0.58, ease: 'power3.out', clearProps: 'opacity,transform' }
          );
        }
      }

      runSequenceHighlight(nextScene);

      // Voice narration: auto-narrate newly active scene when sound is enabled
      const audio = window.LEADPLAY_AUDIO;
      if (audio && audio.enabled && (isUserAction || current !== prevIdx)) {
        audio.play({
          id: nextScene.dataset.narrationId || nextScene.id,
          title: nextScene.dataset.narrationTitle || nextScene.dataset.sceneLabel || 'Scene',
          text: nextScene.dataset.narration || '',
          source: 'scene'
        });
      }

      if (isPlaying && !pausedForAudio) startAutoplayProgress();
    }

    // Pause autoplay while narration is actively speaking
    if (window.LEADPLAY_AUDIO) {
      window.LEADPLAY_AUDIO.onChange((state) => {
        const shouldPause = Boolean(state.isPlaying);
        if (shouldPause && !pausedForAudio) {
          pausedForAudio = true;
          if (progressRAF) { cancelAnimationFrame(progressRAF); progressRAF = null; }
          updatePlayPauseUI();
        } else if (!shouldPause && pausedForAudio) {
          pausedForAudio = false;
          updatePlayPauseUI();
          if (isPlaying) startAutoplayProgress();
        }
      });
    }

    // Control buttons
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1, true));
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        updatePlayPauseUI();
        if (isPlaying && !pausedForAudio) startAutoplayProgress();
        else if (progressRAF) { cancelAnimationFrame(progressRAF); progressRAF = null; }
      });
    }
    segs.forEach((seg) => {
      seg.addEventListener('click', () => goTo(Number(seg.dataset.go), true));
    });

    // Keyboard navigation when focused inside hero or arrow keys on homepage top
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const rect = slider.getBoundingClientRect();
      if (rect.bottom < 120) return;
      if (e.key === 'ArrowRight') { goTo(current + 1, true); }
      else if (e.key === 'ArrowLeft') { goTo(current - 1, true); }
    });

    // Mobile touch swipe
    let touchStartX = 0;
    let touchStartY = 0;
    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goTo(dx < 0 ? current + 1 : current - 1, true);
      }
    }, { passive: true });

    // Dual-experience toggles inside Scene 09 & Scene 10
    slider.querySelectorAll('[data-dual-group]').forEach((wrap) => {
      const btns = wrap.querySelectorAll('.lp-dual-btn');
      const panes = wrap.querySelectorAll('.lp-dual-pane');
      btns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const target = btn.dataset.dualTarget;
          btns.forEach((b) => b.classList.toggle('is-active', b === btn));
          panes.forEach((p) => p.classList.toggle('is-active', p.dataset.dualPane === target));
        });
      });
    });

    updatePlayPauseUI();
    runSequenceHighlight(scenes[0]);
    if (counterEl) counterEl.innerHTML = `<strong>01</strong> / ${String(total).padStart(2, '0')}`;
    if (isPlaying && !pausedForAudio) {
      // Wait for full page load before starting Scene 01 countdown
      if (document.readyState === 'complete') startAutoplayProgress();
      else window.addEventListener('load', () => { if (isPlaying && !pausedForAudio && current === 0) startAutoplayProgress(); }, { once: true });
    }
  }

  document.addEventListener('DOMContentLoaded', initHeroSlider);
})();
