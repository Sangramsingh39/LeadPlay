/* ==========================================================================
   LEADPLAY — Volumetric 3D Animated Tech Diorama Renderer (tech-dioramas.js)
   Renders lush, self-explanatory, GIF-like animated scenes for all 10
   Technology & AI service cards, blended with subtle 3D studio backdrops.
   ========================================================================== */

(function () {
  'use strict';

  const DIORAMAS = {
    web: {
      chip: 'Responsive',
      chipCls: 'is-blue',
      bg: 'assets/images/industries/saas.jpg',
      html: `
        <div class="dio-web">
          <div class="dio-browser dio-glass-panel">
            <div class="dio-win-bar"><span class="dio-dot-r"></span><span class="dio-dot-y"></span><span class="dio-dot-g"></span><span class="dio-url-pill"></span></div>
            <div class="dio-web-canvas">
              <div class="dio-web-hero">
                <div class="dio-web-hero-lines"><b></b><span></span><em></em></div>
                <div class="dio-web-hero-orb"></div>
              </div>
              <div class="dio-web-cols">
                <div class="dio-web-card"><i></i><span></span></div>
                <div class="dio-web-card"><i></i><span></span></div>
                <div class="dio-web-card"><i></i><span></span></div>
              </div>
            </div>
          </div>
          <div class="dio-web-tablet dio-glass-panel"><div class="dio-web-tablet-scr"><b></b><span></span><em></em></div></div>
          <div class="dio-web-phone"><div class="dio-web-phone-scr"><b></b><span></span><em></em></div></div>
          <svg class="dio-cursor" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#0B0B0F" stroke-width="1.5"><path d="M5 3l14 9-6 1.5L9.5 20 5 3z"/></svg>
        </div>`
    },

    webapp: {
      chip: 'Live App',
      chipCls: 'is-green',
      bg: 'assets/images/services/market-intel.jpg',
      html: `
        <div class="dio-webapp">
          <div class="dio-app-win dio-glass-panel">
            <div class="dio-app-side"><i class="is-red"></i><i class="is-blue"></i><i class="is-green"></i><i></i></div>
            <div class="dio-app-main">
              <div class="dio-app-top"><b></b><div class="dio-app-toggle"></div></div>
              <div class="dio-kanban">
                <div class="dio-kb-col"><div class="dio-kb-card"></div><div class="dio-kb-card is-y"></div></div>
                <div class="dio-kb-col"><div class="dio-kb-card is-r"></div><div class="dio-kb-card"></div></div>
                <div class="dio-kb-col"><div class="dio-kb-card is-g"></div><div class="dio-kb-card is-g"></div></div>
              </div>
              <div class="dio-app-chart">
                <svg viewBox="0 0 160 32" width="100%" height="100%" preserveAspectRatio="none">
                  <path d="M0 26 C26 22, 38 10, 64 14 C92 18, 114 4, 160 8" fill="none" stroke="#60A5FA" stroke-width="2.2" class="anim-svg-flow"/>
                  <path d="M0 28 C34 26, 56 18, 86 20 C118 22, 134 12, 160 14" fill="none" stroke="#FF4D58" stroke-width="1.8" opacity="0.8"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="dio-gear-badge"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></div>
          <div class="dio-float-pill-sm">● Synced</div>
        </div>`
    },

    mobile: {
      chip: 'iOS & Android',
      chipCls: '',
      bg: 'assets/images/illustrations/tech-ecosystem.jpg',
      html: `
        <div class="dio-mobile">
          <div class="dio-phone-frame dio-phone-left">
            <div class="dio-phone-screen">
              <div class="dio-phone-notch"></div>
              <div class="dio-app-grid">
                <div class="dio-app-tile c1"></div><div class="dio-app-tile c2"></div>
                <div class="dio-app-tile c3"></div><div class="dio-app-tile c4"></div>
              </div>
              <div style="height:26px;border-radius:6px;background:rgba(255,255,255,0.08);margin-top:auto;"></div>
            </div>
          </div>
          <div class="dio-phone-frame dio-phone-right">
            <div class="dio-phone-screen">
              <div class="dio-phone-notch"></div>
              <div class="dio-phone-hero"></div>
              <div style="height:7px;width:80%;border-radius:3px;background:rgba(255,255,255,0.65);"></div>
              <div style="height:5px;width:58%;border-radius:3px;background:rgba(161,161,170,0.45);"></div>
              <div class="dio-phone-cta"></div>
            </div>
          </div>
          <div class="dio-mob-toast"><i></i><span>Push Live</span></div>
          <div class="dio-mob-badge-r">60 FPS UI</div>
        </div>`
    },

    portal: {
      chip: 'Secure Access',
      chipCls: 'is-green',
      bg: 'assets/images/services/lead-gen.jpg',
      html: `
        <div class="dio-portal">
          <div class="dio-portal-card dio-glass-panel">
            <div class="dio-portal-scan"></div>
            <div class="dio-vault-shield">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            </div>
            <div class="dio-portal-bar"></div>
            <div class="dio-portal-btn">PORTAL VERIFIED</div>
          </div>
          <div class="dio-keycard"><div class="dio-keycard-av"></div><div class="dio-keycard-lines"><b></b><span></span></div></div>
        </div>`
    },

    dashboard: {
      chip: 'Analytics',
      chipCls: 'is-amber',
      bg: 'assets/images/services/survey.jpg',
      html: `
        <div class="dio-dash">
          <div class="dio-dash-board dio-glass-panel">
            <div class="dio-dash-kpis">
              <div class="dio-mini-kpi is-r"><span></span><b>LIVE</b></div>
              <div class="dio-mini-kpi is-b"><span></span><b>KPI</b></div>
              <div class="dio-mini-kpi is-g"><span></span><b>SYNC</b></div>
            </div>
            <div class="dio-bars-3d">
              <div class="dio-bar-col b1"></div><div class="dio-bar-col b2"></div>
              <div class="dio-bar-col b3"></div><div class="dio-bar-col b4"></div>
              <div class="dio-bar-col b5"></div><div class="dio-bar-col b6"></div>
            </div>
          </div>
          <div class="dio-donut-fab">
            <svg width="42" height="42" viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="15" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
              <circle cx="21" cy="21" r="15" fill="none" stroke="#FF4D58" stroke-width="5" stroke-dasharray="42 95" stroke-linecap="round" transform="rotate(-90 21 21)"/>
              <circle cx="21" cy="21" r="15" fill="none" stroke="#34D399" stroke-width="5" stroke-dasharray="28 95" stroke-dashoffset="-45" stroke-linecap="round" transform="rotate(-90 21 21)"/>
            </svg>
          </div>
        </div>`
    },

    ai: {
      chip: 'Neural AI',
      chipCls: '',
      bg: 'assets/images/illustrations/tech-ecosystem.jpg',
      html: `
        <div class="dio-ai">
          <svg viewBox="0 0 280 162" style="position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;">
            <path d="M58 34 C96 34, 102 81, 140 81" fill="none" stroke="#60A5FA" stroke-width="2" class="anim-svg-flow-fast"/>
            <path d="M58 128 C96 128, 102 81, 140 81" fill="none" stroke="#34D399" stroke-width="2" class="anim-svg-flow-fast"/>
            <path d="M222 34 C184 34, 178 81, 140 81" fill="none" stroke="#FBBF24" stroke-width="2" class="anim-svg-flow-fast"/>
            <path d="M222 128 C184 128, 178 81, 140 81" fill="none" stroke="#A78BFA" stroke-width="2" class="anim-svg-flow-fast"/>
          </svg>
          <div class="dio-ai-ring"></div>
          <div class="dio-ai-core"><strong>AI</strong><span>Engine</span></div>
          <div class="dio-ai-node n1">CRM</div>
          <div class="dio-ai-node n2">DATA</div>
          <div class="dio-ai-node n3">MAIL</div>
          <div class="dio-ai-node n4">APPS</div>
        </div>`
    },

    automation: {
      chip: 'Workflow',
      chipCls: 'is-green',
      bg: 'assets/images/illustrations/ai-automation.jpg',
      html: `
        <div class="dio-auto">
          <svg viewBox="0 0 280 158" style="position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;">
            <line x1="72" y1="79" x2="208" y2="79" stroke="rgba(255,255,255,0.22)" stroke-width="3" stroke-dasharray="6 6" class="anim-svg-flow-fast"/>
          </svg>
          <div class="dio-auto-packet"></div>
          <div class="dio-auto-packet p2"></div>
          <div class="dio-auto-box is-in">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#93C5FD" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span>Input</span>
          </div>
          <div class="dio-auto-box is-ai">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            <span>AI Flow</span>
          </div>
          <div class="dio-auto-box is-out">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>Done</span>
          </div>
        </div>`
    },

    software: {
      chip: 'Full Stack',
      chipCls: 'is-blue',
      bg: 'assets/images/industries/tech-hardware.jpg',
      html: `
        <div class="dio-code">
          <div class="dio-ide dio-glass-panel">
            <div class="dio-win-bar"><span class="dio-dot-r"></span><span class="dio-dot-y"></span><span class="dio-dot-g"></span><span class="dio-url-pill"></span></div>
            <div class="dio-ide-lines">
              <div class="dio-cl"><i class="t-r" style="width:28%;"></i><i class="t-b" style="width:36%;"></i></div>
              <div class="dio-cl l2"><i class="t-g" style="width:44%;"></i><i class="t-w" style="width:22%;"></i></div>
              <div class="dio-cl l3"><i class="t-y" style="width:34%;"></i><i class="t-b" style="width:28%;"></i></div>
              <div class="dio-cl l3"><i class="t-r" style="width:48%;"></i></div>
              <div class="dio-cl l2"><i class="t-g" style="width:52%;"></i></div>
              <div class="dio-cl"><i class="t-w" style="width:24%;"></i></div>
            </div>
          </div>
          <div class="dio-stack">
            <div class="dio-slab s1">UI</div>
            <div class="dio-slab s2">API</div>
            <div class="dio-slab s3">CORE</div>
            <div class="dio-slab s4">DB</div>
          </div>
        </div>`
    },

    api: {
      chip: 'Connected',
      chipCls: 'is-green',
      bg: 'assets/images/services/bd-outreach.jpg',
      html: `
        <div class="dio-api">
          <svg viewBox="0 0 280 158" style="position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;">
            <path d="M82 68 H198" stroke="#60A5FA" stroke-width="2.6" class="anim-svg-flow-fast"/>
            <path d="M198 90 H82" stroke="#34D399" stroke-width="2.6" class="anim-svg-flow-rev"/>
          </svg>
          <div class="dio-api-box left">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>
            <span>APP A</span>
          </div>
          <div class="dio-api-hub">API</div>
          <div class="dio-api-box right">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
            <span>APP B</span>
          </div>
        </div>`
    },

    optimize: {
      chip: 'High Speed',
      chipCls: 'is-green',
      bg: 'assets/images/illustrations/digital-marketing.jpg',
      html: `
        <div class="dio-opt">
          <div class="dio-gauge-card dio-glass-panel">
            <svg viewBox="0 0 110 80" width="98" height="72" style="margin-top:-12px;">
              <path d="M14 66 A42 42 0 1 1 96 66" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="10" stroke-linecap="round"/>
              <path d="M14 66 A42 42 0 1 1 96 66" fill="none" stroke="url(#optGrad)" stroke-width="10" stroke-linecap="round" stroke-dasharray="152 200"/>
              <defs>
                <linearGradient id="optGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#FF3B47"/>
                  <stop offset="50%" stop-color="#FBBF24"/>
                  <stop offset="100%" stop-color="#34D399"/>
                </linearGradient>
              </defs>
            </svg>
            <div class="dio-gauge-val">A+</div>
            <div class="dio-gauge-sub">Optimized</div>
          </div>
          <div class="dio-vitals-stack">
            <div class="dio-vital"><div class="dio-vital-top"><span>Speed</span><span style="color:#34D399;">Fast</span></div><div class="dio-vital-bar"><i style="width:94%;"></i></div></div>
            <div class="dio-vital"><div class="dio-vital-top"><span>UX</span><span style="color:#60A5FA;">Smooth</span></div><div class="dio-vital-bar is-b"><i style="width:90%;"></i></div></div>
            <div class="dio-vital"><div class="dio-vital-top"><span>Mobile</span><span style="color:#FF7B83;">Ready</span></div><div class="dio-vital-bar is-r"><i style="width:96%;"></i></div></div>
          </div>
        </div>`
    }
  };

  function initTechDioramas() {
    document.querySelectorAll('[data-tech-diorama]').forEach((el) => {
      const key = el.dataset.techDiorama;
      const d = DIORAMAS[key];
      if (!d) return;
      el.classList.add('lp-diorama-stage');
      el.innerHTML = `
        <img src="${d.bg}" class="lp-dio-bg" alt="" loading="lazy" aria-hidden="true">
        <div class="lp-dio-vignette" aria-hidden="true"></div>
        <div class="lp-dio-floor" aria-hidden="true"></div>
        <span class="lp-dio-chip ${d.chipCls}"><i></i>${d.chip}</span>
        <div class="lp-dio-scene">${d.html}</div>
      `;
    });
  }

  document.addEventListener('DOMContentLoaded', initTechDioramas);
})();
