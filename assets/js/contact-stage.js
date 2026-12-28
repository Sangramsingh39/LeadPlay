/* ==========================================================================
   LEADPLAY — Contact Page Interactive Animated Stage (contact-stage.js)
   High-DPI White + Red + Black B2B Engagement Constellation replacing the
   static logo box. Features subtle orbital rings, flowing conversation arcs,
   live pulse particles, cursor magnetism, and clickable journey step pills.
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('lpContactStageCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const stage = canvas.closest('.lp-contact-live-stage');
  const stepBtns = Array.from(document.querySelectorAll('[data-contact-step]'));
  const captionEl = document.getElementById('lpContactStepCaption');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = [
    { label: 'Understand', caption: 'We listen to your goals, offering, and ideal customer profile first.' },
    { label: 'Research', caption: 'Relevant organisations and decision-makers mapped before outreach.' },
    { label: 'Connect', caption: 'Thoughtful, human-led conversations opened across target markets.' },
    { label: 'Opportunity', caption: 'Qualified context and scheduled discussions ready for your team.' }
  ];

  // Surrounding decision-maker / hub nodes in normalized coordinates
  const NODES = [
    { x: 0.19, y: 0.28, label: 'Founder', sub: 'Strategy', color: '#0F0F0F', r: 22, phase: 0.4 },
    { x: 0.81, y: 0.25, label: 'CTO', sub: 'Tech Fit', color: '#E63946', r: 22, phase: 1.5 },
    { x: 0.16, y: 0.70, label: 'VP Sales', sub: 'Pipeline', color: '#B81D24', r: 21, phase: 2.8 },
    { x: 0.82, y: 0.69, label: 'IT Lead', sub: 'Needs', color: '#27272A', r: 21, phase: 4.1 },
    { x: 0.50, y: 0.14, label: 'Research', sub: 'Context', color: '#FF3B47', r: 17, phase: 5.0 }
  ];

  let activeStep = 0;
  let userPinned = false;
  let hover = { x: 0.5, y: 0.5, active: false };
  let width = 600, height = 340, dpr = 1;
  let start = performance.now();
  let lastStepSwitch = performance.now();
  let visible = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function setActiveStep(idx, byUser = false) {
    activeStep = idx % STEPS.length;
    if (byUser) {
      userPinned = true;
      lastStepSwitch = performance.now();
    }
    stepBtns.forEach((btn, i) => {
      const on = i === activeStep;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (captionEl) captionEl.textContent = STEPS[activeStep].caption;
  }

  stepBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => setActiveStep(i, true));
  });

  if (stage) {
    stage.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      hover.x = (e.clientX - rect.left) / rect.width;
      hover.y = (e.clientY - rect.top) / rect.height;
      hover.active = true;
    });
    stage.addEventListener('pointerleave', () => {
      hover.active = false;
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.05 }).observe(canvas);
  }

  function drawRoundedCard(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawFrame(now) {
    requestAnimationFrame(drawFrame);
    if (document.hidden || !visible) return;

    const t = reduced ? 2.2 : (now - start) / 1000;
    if (!reduced && now - lastStepSwitch > (userPinned ? 8000 : 3400)) {
      userPinned = false;
      lastStepSwitch = now;
      setActiveStep((activeStep + 1) % STEPS.length, false);
    }

    ctx.clearRect(0, 0, width, height);

    // Subtle soft studio background tint
    const bg = ctx.createRadialGradient(width * 0.5, height * 0.48, 18, width * 0.5, height * 0.48, width * 0.62);
    bg.addColorStop(0, 'rgba(255, 59, 71, 0.11)');
    bg.addColorStop(0.55, 'rgba(255, 59, 71, 0.03)');
    bg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle dot matrix
    ctx.fillStyle = 'rgba(15, 15, 15, 0.055)';
    const gap = 26;
    for (let x = 16; x < width; x += gap) {
      for (let y = 16; y < height; y += gap) {
        ctx.beginPath();
        ctx.arc(x, y, 1.05, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const compact = width < 420;
    const cx = width * 0.5 + (hover.active ? (hover.x - 0.5) * 14 : 0);
    const cy = height * (compact ? 0.56 : 0.51) + (hover.active ? (hover.y - 0.5) * 10 : 0);

    // Rotating orbital rings
    [0.24, 0.36, 0.48].forEach((frac, i) => {
      const rx = Math.min(width, height * 1.65) * frac;
      const ry = rx * (i === 1 ? 0.56 : 0.64);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i % 2 === 0 ? 1 : -1) * t * (0.10 + i * 0.04) + i * 0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = i === 0 ? 'rgba(255, 59, 71, 0.28)' : 'rgba(15, 15, 15, 0.09)';
      ctx.lineWidth = i === 0 ? 1.4 : 1;
      if (i > 0) ctx.setLineDash([5, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    });

    // Expanding heartbeat ripples from central hub
    for (let r = 0; r < 2; r++) {
      const rp = ((t * 0.42 + r * 0.5) % 1);
      const rad = 36 + rp * (compact ? 86 : 118);
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 59, 71, ${(1 - rp) * 0.28})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Compute live node positions with subtle breathing + pointer magnetism
    const activeNodes = compact ? NODES.slice(0, 4) : NODES;
    const pts = activeNodes.map((n, i) => {
      const dx = Math.sin(t * 1.15 + n.phase) * (compact ? 4 : 7);
      const dy = Math.cos(t * 0.95 + n.phase) * (compact ? 4 : 6);
      const ny = compact ? (i < 2 ? 0.31 : 0.80) : n.y;
      let px = n.x * width + dx;
      let py = ny * height + dy;
      if (hover.active) {
        const mx = hover.x * width - px;
        const my = hover.y * height - py;
        const dist = Math.hypot(mx, my);
        if (dist < 140) {
          const pull = (1 - dist / 140) * 10;
          px += (mx / (dist || 1)) * pull;
          py += (my / (dist || 1)) * pull;
        }
      }
      return { ...n, px, py, highlighted: i === activeStep || (activeStep === 3 && i < 4) };
    });

    // Curved connection paths + traveling crimson signal dots
    pts.forEach((n, i) => {
      const midX = (cx + n.px) / 2;
      const midY = (cy + n.py) / 2 + (i % 2 === 0 ? -24 : 24);
      ctx.beginPath();
      ctx.moveTo(n.px, n.py);
      ctx.quadraticCurveTo(midX, midY, cx, cy);
      ctx.strokeStyle = n.highlighted ? 'rgba(255, 59, 71, 0.72)' : 'rgba(15, 15, 15, 0.14)';
      ctx.lineWidth = n.highlighted ? 2.2 : 1.25;
      ctx.stroke();

      // Traveling signal sphere along quadratic Bezier
      const sp = ((t * (0.44 + (i % 3) * 0.08) + i * 0.21) % 1);
      const u = 1 - sp;
      const sx = u * u * n.px + 2 * u * sp * midX + sp * sp * cx;
      const sy = u * u * n.py + 2 * u * sp * midY + sp * sp * cy;
      ctx.beginPath();
      ctx.arc(sx, sy, n.highlighted ? 4.4 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = n.highlighted ? '#FF3B47' : '#52525B';
      ctx.fill();
      if (n.highlighted) {
        ctx.beginPath();
        ctx.arc(sx, sy, 9, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 59, 71, 0.20)';
        ctx.fill();
      }
    });

    // Floating glassmorphic node badges
    pts.forEach((n) => {
      const cw = 92;
      const ch = 40;
      const x = n.px - cw / 2;
      const y = n.py - ch / 2;

      ctx.save();
      ctx.shadowColor = n.highlighted ? 'rgba(255, 59, 71, 0.22)' : 'rgba(15, 15, 15, 0.09)';
      ctx.shadowBlur = n.highlighted ? 22 : 14;
      ctx.shadowOffsetY = 6;
      drawRoundedCard(x, y, cw, ch, 12);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fill();
      ctx.restore();

      drawRoundedCard(x, y, cw, ch, 12);
      ctx.strokeStyle = n.highlighted ? '#FF3B47' : 'rgba(15, 15, 15, 0.11)';
      ctx.lineWidth = n.highlighted ? 1.6 : 1;
      ctx.stroke();

      // Status dot
      ctx.beginPath();
      ctx.arc(x + 15, y + ch / 2, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = n.highlighted ? '#FF3B47' : n.color;
      ctx.fill();

      ctx.fillStyle = '#0F0F0F';
      ctx.font = '700 10.5px "Space Grotesk", sans-serif';
      ctx.textBaseline = 'top';
      ctx.fillText(n.label, x + 28, y + 8);

      ctx.fillStyle = '#71717A';
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.fillText(n.sub, x + 28, y + 22);
    });

    // Central LEADPLAY Conversation Hub Orb
    const orbR = 42 + Math.sin(t * 2.1) * 2.2;
    const og = ctx.createRadialGradient(cx - 10, cy - 12, 6, cx, cy, orbR);
    og.addColorStop(0, '#FF5C66');
    og.addColorStop(0.55, '#FF3B47');
    og.addColorStop(1, '#B81D24');

    ctx.save();
    ctx.shadowColor = 'rgba(255, 59, 71, 0.38)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
    ctx.fillStyle = og;
    ctx.fill();
    ctx.restore();

    // Inner white play/arrow glyph inside central orb
    ctx.save();
    ctx.translate(cx + 1, cy);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-10, -13);
    ctx.lineTo(14, 0);
    ctx.lineTo(-10, 13);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Crisp rim ring
    ctx.beginPath();
    ctx.arc(cx, cy, orbR + 7, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 59, 71, 0.30)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  resize();
  setActiveStep(0, false);
  window.addEventListener('resize', resize);
  requestAnimationFrame(drawFrame);
})();
