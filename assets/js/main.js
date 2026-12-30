/* ==========================================================================
   LEADPLAY — Global Chrome, Navigation, Modals, Interactive Sections (main.js)
   ========================================================================== */

(function () {
  'use strict';

  function initNav() {
    const nav = document.getElementById('lpNav');
    if (nav) {
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 28);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const menuBtn = document.getElementById('lpMobileMenuBtn');
    const drawer = document.getElementById('lpMobileDrawer');
    const closeBtn = document.getElementById('lpMobileDrawerClose');
    if (menuBtn && drawer) {
      const toggle = (open) => {
        drawer.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', String(!open));
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      };
      menuBtn.addEventListener('click', () => toggle(true));
      if (closeBtn) closeBtn.addEventListener('click', () => toggle(false));
      drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) toggle(false);
      });
    }
  }

  function initConfigInjection() {
    const cfg = window.LEADPLAY_CONFIG;
    if (!cfg) return;

    // Year
    document.querySelectorAll('[data-lp-year]').forEach((el) => {
      el.textContent = String(cfg.brand.year);
    });

    // Official email (show only if supplied, otherwise keep clean hidden/empty state)
    document.querySelectorAll('[data-lp-email]').forEach((el) => {
      if (cfg.contact.officialEmail) {
        el.textContent = cfg.contact.officialEmail;
        if (el.tagName === 'A') el.href = `mailto:${cfg.contact.officialEmail}`;
        const row = el.closest('[data-lp-contact-row]');
        if (row) row.style.display = '';
      } else {
        el.textContent = '';
        if (el.tagName === 'A') el.removeAttribute('href');
        const row = el.closest('[data-lp-contact-row]');
        if (row) row.style.display = 'none';
      }
    });

    // Official website URL (show only if supplied)
    document.querySelectorAll('[data-lp-website]').forEach((el) => {
      if (cfg.contact.officialWebsiteUrl) {
        el.textContent = cfg.contact.officialWebsiteUrl;
        if (el.tagName === 'A') el.href = cfg.contact.officialWebsiteUrl;
      } else {
        el.textContent = '';
        if (el.tagName === 'A') el.removeAttribute('href');
      }
    });

    // Official phone & address (show only if supplied)
    document.querySelectorAll('[data-lp-phone]').forEach((el) => {
      const row = el.closest('[data-lp-contact-row]');
      if (cfg.contact.officialPhone) {
        el.textContent = cfg.contact.officialPhone;
        if (el.tagName === 'A') el.href = `tel:${cfg.contact.officialPhone.replace(/\s+/g, '')}`;
        if (row) row.style.display = '';
      } else {
        el.textContent = '';
        if (row) row.style.display = 'none';
      }
    });
    document.querySelectorAll('[data-lp-address]').forEach((el) => {
      const row = el.closest('[data-lp-contact-row]');
      if (cfg.contact.registeredAddress) {
        el.textContent = cfg.contact.registeredAddress;
        if (row) row.style.display = '';
      } else {
        el.textContent = '';
        if (row) row.style.display = 'none';
      }
    });

    // Social links: display ONLY configured URLs
    const socialWrap = document.querySelectorAll('[data-lp-social]');
    const entries = [
      { key: 'linkedin', label: 'LinkedIn', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>' },
      { key: 'instagram', label: 'Instagram', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>' },
      { key: 'youtube', label: 'YouTube', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.4-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>' }
    ];
    socialWrap.forEach((wrap) => {
      const configured = entries.filter((e) => Boolean(cfg.social[e.key]));
      if (!configured.length) {
        wrap.innerHTML = '';
        wrap.style.display = 'none';
        return;
      }
      wrap.innerHTML = configured.map((e) => `
        <a class="lp-social-btn" href="${cfg.social[e.key]}" target="_blank" rel="noopener noreferrer" aria-label="${e.label}">${e.icon}</a>
      `).join('');
    });
  }

  function initExpandables() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.lp-expand-toggle');
      if (!btn) return;
      const targetId = btn.getAttribute('aria-controls');
      const panel = targetId ? document.getElementById(targetId) : btn.nextElementSibling;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });
  }

  function initApproachJourney() {
    const strip = document.getElementById('lpApproachStrip');
    const stageData = window.LEADPLAY_CONTENT && window.LEADPLAY_CONTENT.approachStages;
    if (!strip || !stageData) return;

    const stageBox = strip.parentElement.querySelector('.lp-approach-stage');
    const imgEl = document.getElementById('lpApproachImg');
    const svgSlot = document.getElementById('lpApproachSvg');
    const numEl = document.getElementById('lpApproachNum');
    const titleEl = document.getElementById('lpApproachTitle');
    const shortEl = document.getElementById('lpApproachShort');
    const fullEl = document.getElementById('lpApproachFull');
    const listenBtn = document.getElementById('lpApproachListen');

    const STAGE_VISUALS = {
      '01': {
        img: 'assets/images/photos/philosophy.jpg',
        tag: 'ICP · Value · Goals',
        caption: 'Filtering unfocused noise into clear positioning and target opportunities.',
        steps: ['Your Solution', 'Core Value', 'Target ICP', 'Clear Goal']
      },
      '02': {
        img: 'assets/images/photos/market-intel.jpg',
        tag: 'Org · Role · Intent',
        caption: 'Mapping organisations, buying committees, and real stakeholder priorities.',
        steps: ['Target Sector', 'Account Map', 'Key Roles', 'Verified Fit']
      },
      '03': {
        img: 'assets/images/photos/demand-gen.jpg',
        tag: 'Content · Reach · Fit',
        caption: 'Delivering relevant insights that build recognition and genuine interest.',
        steps: ['Right Message', 'Smart Reach', 'Engagement', 'Warm Interest']
      },
      '04': {
        img: 'assets/images/photos/bd-outreach.jpg',
        tag: 'Human Dialogue',
        caption: 'Opening respectful, research-led conversations as your extended team.',
        steps: ['Researched Intro', 'Live Dialogue', 'Active Listen', 'Mutual Context']
      },
      '05': {
        img: 'assets/images/photos/qualification.jpg',
        tag: 'Budget · Auth · Need · Time',
        caption: 'Clarifying challenges, priorities, decision paths, and commercial readiness.',
        steps: ['Budget', 'Authority', 'Need', 'Timeline']
      },
      '06': {
        img: 'assets/images/photos/appointment.jpg',
        tag: 'Calendar · Confirmed',
        caption: 'Turning qualified conversations into scheduled meetings with clear briefs.',
        steps: ['Fit Verified', 'Slot Matched', 'Prep Brief', 'Meeting Set ✓']
      }
    };

    let flowTimer = null;
    let activeStepIdx = 0;

    function renderStepState(stepIdx) {
      if (!svgSlot) return;
      const pills = svgSlot.querySelectorAll('.lp-app-step');
      const fill = svgSlot.querySelector('.lp-app-progress-fill');
      const count = pills.length || 4;
      pills.forEach((p, i) => {
        p.classList.toggle('is-active', i === stepIdx);
        p.classList.toggle('is-done', i < stepIdx);
      });
      if (fill) {
        fill.style.width = `${Math.round(((stepIdx + 1) / count) * 100)}%`;
      }
    }

    function startFlowLoop(stepCount) {
      if (flowTimer) clearInterval(flowTimer);
      activeStepIdx = 0;
      renderStepState(0);
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;
      flowTimer = setInterval(() => {
        if (document.hidden) return;
        activeStepIdx = (activeStepIdx + 1) % stepCount;
        renderStepState(activeStepIdx);
      }, 2100);
    }

    const activate = (idx) => {
      const s = stageData[idx];
      if (!s) return;
      strip.querySelectorAll('.lp-step-btn').forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      if (numEl) numEl.textContent = `Stage ${s.num} of 06`;
      if (titleEl) titleEl.textContent = s.title;
      if (shortEl) shortEl.textContent = s.short;
      if (fullEl) fullEl.textContent = s.full;

      const vis = STAGE_VISUALS[s.num] || {
        img: s.image,
        tag: `Stage ${s.num}`,
        caption: s.short,
        steps: ['Understand', 'Research', 'Engage', 'Outcome']
      };

      if (imgEl) imgEl.style.display = 'none';
      if (stageBox) stageBox.classList.add('is-rich-stage');

      if (svgSlot) {
        svgSlot.style.display = 'block';
        svgSlot.innerHTML = `
          <div class="lp-app-cinema">
            <img class="lp-app-bg-img" src="${vis.img}" alt="${s.title}">
            <div class="lp-app-top-hud">
              <span class="lp-app-live-pill"><i></i>STAGE ${s.num} &bull; LIVE VISUAL</span>
              <span class="lp-app-tag-pill">${vis.tag}</span>
            </div>
            <div class="lp-app-bottom-hud">
              <p class="lp-app-hud-caption">${vis.caption}</p>
              <div class="lp-app-progress-track"><span class="lp-app-progress-fill"></span></div>
              <div class="lp-app-steps-row" role="group" aria-label="Stage workflow sequence">
                ${vis.steps.map((lbl, i) => `<button type="button" class="lp-app-step${i === 0 ? ' is-active' : ''}" data-app-step="${i}"><span class="lp-app-step-dot"></span><span>${lbl}</span></button>`).join('')}
              </div>
            </div>
          </div>
        `;
        svgSlot.querySelectorAll('[data-app-step]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeStepIdx = Number(btn.dataset.appStep) || 0;
            renderStepState(activeStepIdx);
            if (flowTimer) clearInterval(flowTimer);
            flowTimer = setInterval(() => {
              if (document.hidden) return;
              activeStepIdx = (activeStepIdx + 1) % vis.steps.length;
              renderStepState(activeStepIdx);
            }, 2600);
          });
        });
        startFlowLoop(vis.steps.length);
      }

      if (listenBtn) {
        listenBtn.dataset.narrationId = `approach-${s.num}`;
        listenBtn.dataset.narrationTitle = `Approach: ${s.title}`;
        listenBtn.dataset.narration = s.narration;
      }
    };

    strip.querySelectorAll('.lp-step-btn').forEach((btn, idx) => {
      btn.addEventListener('click', () => activate(idx));
    });
    activate(0);
  }

  function initServiceRailScroll() {
    document.querySelectorAll('[data-rail-scroll]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rail = document.getElementById(btn.dataset.railTarget);
        if (!rail) return;
        const dir = btn.dataset.railScroll === 'next' ? 1 : -1;
        rail.scrollBy({ left: dir * 390, behavior: 'smooth' });
      });
    });
  }

  function initBantInteractive() {
    const tabs = document.querySelectorAll('[data-bant-key]');
    const box = document.getElementById('lpBantDetail');
    const svc = window.LEADPLAY_CONTENT && window.LEADPLAY_CONTENT.services.find((s) => s.id === 'lead-qualification');
    if (!tabs.length || !box || !svc || !svc.bantDetails) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const k = tab.dataset.bantKey;
        const d = svc.bantDetails[k];
        if (!d) return;
        tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
        box.innerHTML = `<strong style="color:#fff;">${d.title}:</strong> ${d.text}`;
      });
    });
  }

  function initAutomationShowcase() {
    // Synced directly with B2B live workflow canvas when #lpMeterMovieCanvas exists
    if (document.getElementById('lpMeterMovieCanvas')) return;
    const steps = document.querySelectorAll('.lp-auto-step');
    if (!steps.length) return;
    let idx = 0;
    const setActive = (i) => {
      idx = i;
      steps.forEach((s, j) => s.classList.toggle('is-active', j === i));
    };
    steps.forEach((s, i) => s.addEventListener('click', () => setActive(i)));
    setInterval(() => {
      if (!document.hidden) setActive((idx + 1) % steps.length);
    }, 2800);
  }

  function initStickyChapterNav() {
    const pills = Array.from(document.querySelectorAll('.lp-chapter-pill[href^="#"]'));
    if (!pills.length || !('IntersectionObserver' in window)) return;
    const map = new Map();
    pills.forEach((p) => {
      const id = p.getAttribute('href').slice(1);
      const sec = document.getElementById(id);
      if (sec) map.set(sec, p);
    });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          pills.forEach((p) => p.classList.remove('is-active'));
          const active = map.get(e.target);
          if (active) active.classList.add('is-active');
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    map.forEach((_, sec) => obs.observe(sec));
  }

  function initModals() {
    const legalModal = document.getElementById('lpLegalModal');
    const legalTitle = document.getElementById('lpLegalModalTitle');
    const legalBody = document.getElementById('lpLegalModalBody');
    const optOutModal = document.getElementById('lpOptOutModal');
    let lastTrigger = null;

    const closeModal = (m) => {
      if (!m || !m.classList.contains('is-open')) return;
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
        lastTrigger = null;
      }
    };

    document.addEventListener('click', (e) => {
      const legalTrigger = e.target.closest('[data-legal]');
      if (legalTrigger && legalModal && window.LEADPLAY_CONTENT) {
        const key = legalTrigger.dataset.legal;
        const draft = window.LEADPLAY_CONTENT.legalDrafts[key];
        if (draft) {
          lastTrigger = legalTrigger;
          if (legalTitle) legalTitle.textContent = draft.title;
          if (legalBody) {
            legalBody.innerHTML = draft.body;
            legalBody.scrollTop = 0;
            if (key === 'privacy' && window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.contact) {
              const contactCfg = window.LEADPLAY_CONFIG.contact;
              const block = legalBody.querySelector('#lpPrivacyContactBlock');
              const emailRow = legalBody.querySelector('#lpPrivacyMetaEmail');
              const webRow = legalBody.querySelector('#lpPrivacyMetaWebsite');
              const addrRow = legalBody.querySelector('#lpPrivacyMetaAddress');
              const emailSpan = legalBody.querySelector('[data-lp-email]');
              const webSpan = legalBody.querySelector('[data-lp-website]');
              const addrSpan = legalBody.querySelector('[data-lp-address]');
              let hasAny = false;
              if (contactCfg.officialEmail && emailRow && emailSpan) {
                emailSpan.textContent = contactCfg.officialEmail;
                emailRow.style.display = '';
                hasAny = true;
              }
              if (contactCfg.officialWebsiteUrl && webRow && webSpan) {
                webSpan.textContent = contactCfg.officialWebsiteUrl;
                webRow.style.display = '';
                hasAny = true;
              }
              if (contactCfg.registeredAddress && addrRow && addrSpan) {
                addrSpan.textContent = contactCfg.registeredAddress;
                addrRow.style.display = '';
                hasAny = true;
              }
              if (block) block.style.display = hasAny ? '' : 'none';
            }
          }
          legalModal.classList.add('is-open');
          legalModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
          const closeBtn = legalModal.querySelector('[data-modal-close]');
          if (closeBtn) closeBtn.focus();
        }
      }

      const optOutTrigger = e.target.closest('[data-open-optout]');
      if (optOutTrigger && optOutModal) {
        lastTrigger = optOutTrigger;
        optOutModal.classList.add('is-open');
        optOutModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const closeBtn = optOutModal.querySelector('[data-modal-close]');
        if (closeBtn) closeBtn.focus();
      }

      if (e.target.closest('[data-modal-close]') || e.target.classList.contains('lp-modal-backdrop')) {
        closeModal(legalModal);
        closeModal(optOutModal);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(legalModal);
        closeModal(optOutModal);
      }
    });
  }

  function initPageVisuals() {
    if (!window.LEADPLAY_VIZ) return;
    window.LEADPLAY_VIZ.initHeroGlobe('lpHeroGlobe');
    window.LEADPLAY_VIZ.initPhilosophyCanvas('lpPhilosophyCanvas');
    window.LEADPLAY_VIZ.initWorldMap('lpWorldMapCanvas');
    window.LEADPLAY_VIZ.initNetworkCanvas('lpContactNetwork', 32);
    window.LEADPLAY_VIZ.initNetworkCanvas('lpFinalCtaCanvas', 40);
    window.LEADPLAY_VIZ.initTrackerBars();

    // Populate live appointment SVG slots
    document.querySelectorAll('[data-appointment-svg]').forEach((el) => {
      el.innerHTML = window.LEADPLAY_VIZ.createAppointmentSVG();
    });

    // Populate tech service animated visuals
    document.querySelectorAll('[data-tech-svg]').forEach((el) => {
      el.innerHTML = window.LEADPLAY_VIZ.getTechVisualSVG(el.dataset.techSvg);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initConfigInjection();
    initExpandables();
    initApproachJourney();
    initServiceRailScroll();
    initBantInteractive();
    initAutomationShowcase();
    initStickyChapterNav();
    initModals();
    initPageVisuals();
  });
})();
