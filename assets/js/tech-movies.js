/* ==========================================================================
   LEADPLAY — Real-Life Animated Story Mini-Movies (tech-movies.js)
   Renders razor-sharp, GIF-like looping visual stories on high-DPI HTML5
   Canvas — showing CONCRETE real-world Before -> AI/Tech -> Result examples
   (including the full Gas Meter Photo -> AI Digit Detection -> Auto Bill).
   ========================================================================== */

(function () {
  'use strict';

  const reduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  }

  function pill(ctx, x, y, w, h, fill, stroke, text, textColor = '#FFFFFF', size = 10) {
    roundRect(ctx, x, y, w, h, h / 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.font = `700 ${size}px "Space Grotesk", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
    ctx.textAlign = 'left';
  }

  function stepBanner(ctx, W, H, stepIdx, labels) {
    const bw = W - 28;
    const x0 = 14;
    const y0 = H - 34;
    roundRect(ctx, x0, y0, bw, 24, 12);
    ctx.fillStyle = 'rgba(11, 11, 15, 0.86)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const segW = bw / labels.length;
    labels.forEach((lbl, i) => {
      const sx = x0 + i * segW;
      if (i === stepIdx) {
        roundRect(ctx, sx + 3, y0 + 3, segW - 6, 18, 9);
        ctx.fillStyle = 'rgba(255,59,71,0.28)';
        ctx.fill();
        ctx.strokeStyle = '#FF4D58';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.font = `${i === stepIdx ? '700' : '500'} 9.5px "Space Grotesk", sans-serif`;
      ctx.fillStyle = i === stepIdx ? '#FFFFFF' : (i < stepIdx ? '#A1A1AA' : '#64748B');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, sx + segW / 2, y0 + 12.5);
    });
    ctx.textAlign = 'left';
  }

  function drawMeterUnit(ctx, x, y, w, h, scanProg, digits = '04827') {
    // Realistic brushed metal gas meter body
    const bodyGrad = ctx.createLinearGradient(x, y, x, y + h);
    bodyGrad.addColorStop(0, '#3D4250');
    bodyGrad.addColorStop(0.5, '#252934');
    bodyGrad.addColorStop(1, '#181A22');
    roundRect(ctx, x, y, w, h, 14);
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Top steel pipes
    ctx.fillStyle = '#4B5563';
    roundRect(ctx, x + w * 0.16, y - 14, 14, 16, 3); ctx.fill();
    roundRect(ctx, x + w * 0.72, y - 14, 14, 16, 3); ctx.fill();

    // Label strip
    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 8px "Space Grotesk", sans-serif';
    ctx.fillText('GAS METER  •  m³', x + 12, y + 20);

    // Recessed glass counter window
    const dx = x + 12;
    const dy = y + 32;
    const dw = w - 24;
    const dh = 42;
    roundRect(ctx, dx, dy, dw, dh, 7);
    ctx.fillStyle = '#090A0E';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const cellW = (dw - 12) / digits.length;
    for (let i = 0; i < digits.length; i++) {
      const cx = dx + 6 + i * cellW;
      const isLast = i === digits.length - 1;
      roundRect(ctx, cx + 1, dy + 6, cellW - 3, dh - 12, 4);
      ctx.fillStyle = isLast ? '#7F1D26' : '#1E222D';
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${Math.round(dh * 0.5)}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(digits[i], cx + cellW / 2 - 0.5, dy + dh / 2 + 1);

      // AI bounding box detection when laser sweeps
      if (scanProg > 0.05 && scanProg >= i * 0.16) {
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 1.8;
        roundRect(ctx, cx + 0.5, dy + 5, cellW - 2, dh - 10, 4);
        ctx.stroke();
      }
    }
    ctx.textAlign = 'left';

    // Bottom spec bar & brass screw details
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, x + 14, y + h - 22, w * 0.44, 5, 2.5); ctx.fill();
    ctx.fillStyle = '#D97706';
    ctx.beginPath(); ctx.arc(x + w - 18, y + h - 19, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 14, y + h - 19, 0, 0, 0); ctx.fill();

    // Sweeping crimson AI optical scanner laser
    if (scanProg > 0 && scanProg < 1) {
      const ly = dy + scanProg * dh;
      const lg = ctx.createLinearGradient(dx, ly - 10, dx, ly + 10);
      lg.addColorStop(0, 'rgba(255,59,71,0)');
      lg.addColorStop(0.5, 'rgba(255,59,71,0.85)');
      lg.addColorStop(1, 'rgba(255,59,71,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(dx - 4, ly - 10, dw + 8, 20);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(dx - 6, ly); ctx.lineTo(dx + dw + 6, ly); ctx.stroke();
    }
  }

  /* ========================================================================
     10 CONCRETE REAL-LIFE MINI-MOVIES (p = 0..1 loop over ~9 seconds)
     ======================================================================== */
  const SCENES = {
    /* 01 Corporate Website: Wireframe -> Branded Build -> Desktop + Mobile Live */
    web: (ctx, W, H, p) => {
      const step = p < 0.33 ? 0 : (p < 0.68 ? 1 : 2);
      const tBuild = easeOutCubic((p - 0.18) / 0.34);
      const tMob = easeOutCubic((p - 0.60) / 0.25);

      const bx = 42 - tMob * 14, by = 38, bw = 270 - tMob * 24, bh = 166;
      roundRect(ctx, bx, by, bw, bh, 12);
      ctx.fillStyle = '#151722'; ctx.fill();
      ctx.strokeStyle = step === 2 ? 'rgba(52,211,153,0.65)' : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.4; ctx.stroke();

      // Browser bar
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      roundRect(ctx, bx, by, bw, 22, 12); ctx.fill();
      ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => {
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(bx + 14 + i * 11, by + 11, 3.2, 0, Math.PI * 2); ctx.fill();
      });

      // Wireframe -> Finished Hero Block
      const hx = bx + 12, hy = by + 32, hw = bw - 24, hh = 64;
      roundRect(ctx, hx, hy, hw, hh, 8);
      if (tBuild < 0.15) {
        ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      } else {
        const g = ctx.createLinearGradient(hx, hy, hx + hw, hy + hh);
        g.addColorStop(0, `rgba(184,29,36,${tBuild})`);
        g.addColorStop(1, `rgba(255,77,88,${tBuild * 0.85})`);
        ctx.fillStyle = g; ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${tBuild})`;
        roundRect(ctx, hx + 12, hy + 14, hw * 0.48, 8, 4); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${tBuild * 0.6})`;
        roundRect(ctx, hx + 12, hy + 28, hw * 0.34, 5, 2.5); ctx.fill();
        roundRect(ctx, hx + 12, hy + 41, 56, 14, 7);
        ctx.fillStyle = '#FFFFFF'; ctx.fill();
        // Right preview graphic
        roundRect(ctx, hx + hw - 64, hy + 12, 50, 40, 7);
        ctx.fillStyle = `rgba(96,165,250,${tBuild * 0.85})`; ctx.fill();
      }

      // 3 Cards snap in
      const cols = ['#60A5FA', '#34D399', '#FBBF24'];
      const cw = (hw - 14) / 3;
      for (let i = 0; i < 3; i++) {
        const cx = hx + i * (cw + 7);
        const cy = hy + 76 + (1 - easeOutCubic((p - 0.25 - i * 0.08) / 0.25)) * 18;
        roundRect(ctx, cx, cy, cw, 46, 6);
        ctx.fillStyle = tBuild > 0.2 ? 'rgba(255,255,255,0.08)' : 'transparent'; ctx.fill();
        ctx.strokeStyle = tBuild > 0.2 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1; ctx.stroke();
        if (tBuild > 0.3) {
          roundRect(ctx, cx + 6, cy + 7, cw - 12, 16, 4);
          ctx.fillStyle = cols[i]; ctx.fill();
          roundRect(ctx, cx + 6, cy + 29, cw * 0.72, 4, 2);
          ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fill();
        }
      }

      // Phone pops in showing responsive live site
      if (tMob > 0.02) {
        const px = 294 + (1 - tMob) * 40, py = 74, pw = 66, ph = 128;
        roundRect(ctx, px, py, pw, ph, 12);
        ctx.fillStyle = '#0E1017'; ctx.fill();
        ctx.strokeStyle = '#FF4D58'; ctx.lineWidth = 1.8; ctx.stroke();
        roundRect(ctx, px + 7, py + 16, pw - 14, 34, 6); ctx.fillStyle = '#E63946'; ctx.fill();
        roundRect(ctx, px + 7, py + 56, pw - 14, 20, 4); ctx.fillStyle = '#60A5FA'; ctx.fill();
        roundRect(ctx, px + 7, py + 82, pw - 14, 20, 4); ctx.fillStyle = '#34D399'; ctx.fill();
        pill(ctx, px - 14, py - 18, 66, 17, '#065F46', '#34D399', 'LIVE ✓', '#ECFDF5', 8.5);
      }

      stepBanner(ctx, W, H, step, ['1. Wireframe', '2. Build UI', '3. Live Responsive']);
    },

    /* 02 Web Application: Messy Sheet -> Interactive Workflow App -> Approved */
    webapp: (ctx, W, H, p) => {
      const step = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
      const tApp = easeOutCubic((p - 0.28) / 0.28);

      // Left Before: Messy Spreadsheet Rows
      const lx = 24, ly = 44, lw = 352, lh = 152;
      if (tApp < 0.98) {
        ctx.save(); ctx.globalAlpha = 1 - tApp;
        roundRect(ctx, lx, ly, lw, lh, 10);
        ctx.fillStyle = '#181A24'; ctx.fill(); ctx.strokeStyle = 'rgba(251,191,36,0.45)'; ctx.stroke();
        ctx.fillStyle = '#FCD34D'; ctx.font = '700 10px "Space Grotesk", sans-serif';
        ctx.fillText('MANUAL SPREADSHEET  •  ERRORS FOUND', lx + 14, ly + 22);
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 4; c++) {
            const x = lx + 14 + c * 82, y = ly + 36 + r * 21;
            roundRect(ctx, x, y, 76, 16, 3);
            ctx.fillStyle = (r === 1 && c === 2) || (r === 3 && c === 1) ? 'rgba(255,59,71,0.38)' : 'rgba(255,255,255,0.08)';
            ctx.fill();
            if ((r === 1 && c === 2) || (r === 3 && c === 1)) {
              ctx.strokeStyle = '#FF4D58'; ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // After: Clean Interactive Web App
      if (tApp > 0.02) {
        ctx.save(); ctx.globalAlpha = tApp;
        roundRect(ctx, lx, ly, lw, lh, 12);
        ctx.fillStyle = '#141621'; ctx.fill(); ctx.strokeStyle = 'rgba(96,165,250,0.45)'; ctx.lineWidth = 1.4; ctx.stroke();
        // Top app bar
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        roundRect(ctx, lx, ly, lw, 28, 12); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 10px "Space Grotesk", sans-serif';
        ctx.fillText('ORDER WORKFLOW APP', lx + 14, ly + 18);
        pill(ctx, lx + lw - 92, ly + 6, 80, 16, '#065F46', '#34D399', step === 2 ? 'APPROVED ✓' : 'LIVE SYNC', '#ECFDF5', 8);

        const rows = [
          { n: 'REQ-401', s: step === 2 ? 'DONE' : 'REVIEW', c: step === 2 ? '#10B981' : '#F59E0B' },
          { n: 'REQ-402', s: 'ACTIVE', c: '#3B82F6' },
          { n: 'REQ-403', s: 'DONE', c: '#10B981' }
        ];
        rows.forEach((row, i) => {
          const ry = ly + 42 + i * 33;
          roundRect(ctx, lx + 14, ry, lw - 28, 25, 7);
          ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
          ctx.fillStyle = '#E4E4E7'; ctx.font = '700 9.5px ui-monospace, monospace';
          ctx.fillText(row.n, lx + 26, ry + 16);
          roundRect(ctx, lx + 96, ry + 9, 120, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
          roundRect(ctx, lx + 96, ry + 9, i === 0 && step === 2 ? 120 : 80 + i * 16, 7, 3.5);
          ctx.fillStyle = row.c; ctx.fill();
          pill(ctx, lx + lw - 92, ry + 4.5, 64, 16, `${row.c}33`, row.c, row.s, '#FFFFFF', 7.5);
        });
        ctx.restore();
      }

      stepBanner(ctx, W, H, step, ['1. Raw Sheet', '2. Clean Web App', '3. Instant Approve']);
    },

    /* 03 Mobile Application: Tap App -> Live Route Map -> Booking Confirmed */
    mobile: (ctx, W, H, p) => {
      const step = p < 0.32 ? 0 : (p < 0.66 ? 1 : 2);
      const px = W / 2 - 58, py = 20, pw = 116, ph = 186;
      roundRect(ctx, px, py, pw, ph, 18);
      ctx.fillStyle = '#11131B'; ctx.fill();
      ctx.strokeStyle = step === 2 ? '#34D399' : '#FF4D58'; ctx.lineWidth = 2; ctx.stroke();
      // notch
      roundRect(ctx, px + 36, py + 7, 44, 6, 3); ctx.fillStyle = '#262936'; ctx.fill();

      if (step === 0) {
        // Home app grid + tap ripple
        const colors = ['#FF4D58', '#60A5FA', '#34D399', '#FBBF24', '#A78BFA', '#94A3B8'];
        for (let i = 0; i < 6; i++) {
          const cx = px + 18 + (i % 2) * 46, cy = py + 34 + Math.floor(i / 2) * 44;
          roundRect(ctx, cx, cy, 34, 34, 9); ctx.fillStyle = colors[i]; ctx.fill();
        }
        const r = ((p / 0.32) % 1) * 26;
        ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(px + 35, py + 51, r, 0, Math.PI * 2); ctx.stroke();
      } else {
        // Live tracking map
        roundRect(ctx, px + 9, py + 24, pw - 18, 92, 10);
        ctx.fillStyle = '#1A2030'; ctx.fill();
        ctx.strokeStyle = 'rgba(96,165,250,0.35)'; ctx.stroke();
        // Route path
        ctx.strokeStyle = '#FF4D58'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(px + 22, py + 96); ctx.quadraticCurveTo(px + 54, py + 44, px + 92, py + 56); ctx.stroke();
        const tp = easeOutCubic((p - 0.32) / 0.34);
        const mx = (1 - tp) * (1 - tp) * (px + 22) + 2 * (1 - tp) * tp * (px + 54) + tp * tp * (px + 92);
        const my = (1 - tp) * (1 - tp) * (py + 96) + 2 * (1 - tp) * tp * (py + 44) + tp * tp * (py + 56);
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#34D399'; ctx.beginPath(); ctx.arc(px + 92, py + 56, 5, 0, Math.PI * 2); ctx.fill();

        // Bottom order card
        roundRect(ctx, px + 9, py + 124, pw - 18, 48, 8);
        ctx.fillStyle = step === 2 ? 'rgba(16,185,129,0.22)' : 'rgba(255,255,255,0.08)'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 9px "Space Grotesk", sans-serif';
        ctx.fillText(step === 2 ? 'CONFIRMED ✓' : 'TRACKING LIVE', px + 18, py + 144);
        ctx.fillStyle = '#A1A1AA'; ctx.font = '500 8px "Space Grotesk", sans-serif';
        ctx.fillText(step === 2 ? 'Receipt Sent' : 'Updating GPS...', px + 18, py + 159);
      }

      if (step === 2) {
        pill(ctx, 20, 44, 108, 22, '#065F46', '#34D399', 'PUSH ALERT ✓', '#ECFDF5', 8.5);
        pill(ctx, W - 124, 128, 104, 22, '#1E3A8A', '#60A5FA', 'iOS + ANDROID', '#EFF6FF', 8.5);
      }

      stepBanner(ctx, W, H, step, ['1. Open App', '2. Live Map', '3. Push Confirm']);
    },

    /* 04 Custom Business Portals: Scattered Emails -> Lock Shield -> Unified Portal */
    portal: (ctx, W, H, p) => {
      const step = p < 0.34 ? 0 : (p < 0.66 ? 1 : 2);
      if (step === 0) {
        const msgs = [
          { x: 26, y: 48, t: '✉  "Where is invoice?"', c: '#F59E0B' },
          { x: 162, y: 92, t: '✉  "Re: Updated PDF v4"', c: '#FF4D58' },
          { x: 48, y: 138, t: '✉  "Need project status"', c: '#60A5FA' }
        ];
        msgs.forEach((m, i) => {
          const dy = Math.sin(p * 18 + i) * 5;
          roundRect(ctx, m.x, m.y + dy, 198, 32, 9);
          ctx.fillStyle = '#181A25'; ctx.fill();
          ctx.strokeStyle = m.c; ctx.lineWidth = 1.4; ctx.stroke();
          ctx.fillStyle = '#FFFFFF'; ctx.font = '600 10px "Space Grotesk", sans-serif';
          ctx.fillText(m.t, m.x + 14, m.y + dy + 20);
        });
      } else if (step === 1) {
        const cx = W / 2, cy = 112;
        ctx.fillStyle = 'rgba(255,59,71,0.18)'; ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fill();
        roundRect(ctx, cx - 32, cy - 30, 64, 62, 16);
        ctx.fillStyle = '#E63946'; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 11px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center'; ctx.fillText('SSO', cx, cy - 2); ctx.fillText('SECURE', cx, cy + 13); ctx.textAlign = 'left';
        // Converging dots
        for (let i = 0; i < 3; i++) {
          const tp = easeOutCubic((p - 0.34) / 0.28);
          const x = 40 + tp * (cx - 72), y = 66 + i * 44 + tp * (cy - (66 + i * 44));
          ctx.fillStyle = '#60A5FA'; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        roundRect(ctx, 36, 40, W - 72, 146, 12);
        ctx.fillStyle = '#141722'; ctx.fill(); ctx.strokeStyle = '#34D399'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 11px "Space Grotesk", sans-serif';
        ctx.fillText('CLIENT PORTAL  •  1 LOGIN', 54, 64);
        const cards = [
          { t: 'Invoices', v: 'Paid ✓', c: '#34D399' },
          { t: 'Files', v: 'Synced', c: '#60A5FA' },
          { t: 'Status', v: 'Live', c: '#FF4D58' }
        ];
        cards.forEach((k, i) => {
          const kx = 54 + i * 102;
          roundRect(ctx, kx, 82, 90, 84, 9);
          ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
          ctx.strokeStyle = k.c; ctx.lineWidth = 1.3; ctx.stroke();
          ctx.fillStyle = '#A1A1AA'; ctx.font = '600 9px "Space Grotesk", sans-serif'; ctx.fillText(k.t, kx + 12, 108);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 12px "Space Grotesk", sans-serif'; ctx.fillText(k.v, kx + 12, 134);
        });
      }
      stepBanner(ctx, W, H, step, ['1. Scattered Emails', '2. Secure Login', '3. One Portal']);
    },

    /* 05 Dashboards & Reporting: Raw Logs -> Scan -> Visual Report */
    dashboard: (ctx, W, H, p) => {
      const step = p < 0.32 ? 0 : (p < 0.66 ? 1 : 2);
      const t = easeOutCubic((p - 0.30) / 0.35);
      if (step === 0) {
        ctx.fillStyle = '#141620'; roundRect(ctx, 26, 38, W - 52, 148, 10); ctx.fill();
        ctx.font = '600 9.5px ui-monospace, monospace';
        const lines = [
          'log_01: 142 | active | region_us | ok',
          'log_02: 218 | reply  | region_au | ok',
          'log_03: 089 | booked | region_sg | ok',
          'log_04: 304 | active | region_us | ok',
          'log_05: 196 | qual   | region_au | ok'
        ];
        lines.forEach((l, i) => {
          ctx.fillStyle = i % 2 === 0 ? '#94A3B8' : '#64748B';
          ctx.fillText(l, 44, 68 + i * 24 - ((p * 28) % 10));
        });
      } else {
        roundRect(ctx, 26, 36, W - 52, 152, 12);
        ctx.fillStyle = '#141621'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
        const bars = [
          { h: 42, c: '#60A5FA' }, { h: 68, c: '#FBBF24' }, { h: 56, c: '#94A3B8' },
          { h: 98, c: '#FF4D58' }, { h: 80, c: '#34D399' }, { h: 112, c: '#E63946' }
        ];
        bars.forEach((b, i) => {
          const bh = b.h * (step === 1 ? t : 1);
          const bx = 48 + i * 50, by = 166 - bh;
          roundRect(ctx, bx, by, 34, bh, 6);
          ctx.fillStyle = b.c; ctx.fill();
        });
        if (step === 2) {
          pill(ctx, W - 156, 46, 118, 22, '#065F46', '#34D399', 'REPORT READY ✓', '#ECFDF5', 8.5);
        }
      }
      stepBanner(ctx, W, H, step, ['1. Raw Logs', '2. Aggregate', '3. Visual Report']);
    },

    /* 06 AI Integration: Customer Message -> AI Understands -> Auto Reply + CRM */
    ai: (ctx, W, H, p) => {
      const step = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
      // Customer email card
      roundRect(ctx, 18, 52, 146, 86, 10);
      ctx.fillStyle = '#191C28'; ctx.fill(); ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.fillStyle = '#93C5FD'; ctx.font = '700 8px "Space Grotesk", sans-serif';
      ctx.fillText('INCOMING EMAIL', 30, 72);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '500 9px "Space Grotesk", sans-serif';
      ctx.fillText('"Share pricing & book', 30, 94);
      ctx.fillText('a product demo please"', 30, 109);

      // AI Engine hub
      const cx = 204, cy = 96;
      if (step >= 1) {
        roundRect(ctx, cx - 22, cy - 22, 44, 44, 12);
        ctx.fillStyle = '#E63946'; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 13px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center'; ctx.fillText('AI', cx, cy + 5); ctx.textAlign = 'left';
        ctx.strokeStyle = '#FF4D58'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(164, 96); ctx.lineTo(cx - 22, cy); ctx.stroke(); ctx.setLineDash([]);
      }

      if (step === 2) {
        ctx.strokeStyle = '#34D399'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx + 22, cy - 8); ctx.lineTo(256, 70); ctx.stroke();
        ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx + 22, cy + 8); ctx.lineTo(256, 138); ctx.stroke();

        roundRect(ctx, 256, 40, 126, 58, 9);
        ctx.fillStyle = '#064E3B'; ctx.fill(); ctx.strokeStyle = '#34D399'; ctx.stroke();
        ctx.fillStyle = '#A7F3D0'; ctx.font = '700 8.5px "Space Grotesk", sans-serif'; ctx.fillText('CRM UPDATED ✓', 266, 60);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '600 9px "Space Grotesk", sans-serif'; ctx.fillText('Intent: Demo', 266, 78);

        roundRect(ctx, 256, 112, 126, 58, 9);
        ctx.fillStyle = '#1E3A8A'; ctx.fill(); ctx.strokeStyle = '#60A5FA'; ctx.stroke();
        ctx.fillStyle = '#BFDBFE'; ctx.font = '700 8.5px "Space Grotesk", sans-serif'; ctx.fillText('REPLY DRAFTED ✓', 266, 132);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '600 9px "Space Grotesk", sans-serif'; ctx.fillText('Calendar Link Ready', 266, 150);
      }

      stepBanner(ctx, W, H, step, ['1. Read Message', '2. AI Extracts', '3. Reply + CRM']);
    },

    /* 07 AI AUTOMATION: REAL-LIFE EXAMPLE — GAS METER -> AI OCR -> USER BILL */
    automation: (ctx, W, H, p) => {
      const step = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
      const scanProg = step === 1 ? ((p - 0.34) / 0.34) : (step === 2 ? 1.1 : 0);

      // Left: Realistic Gas Meter
      drawMeterUnit(ctx, 24, 52, 148, 122, scanProg, '04827');

      // Camera viewfinder corners during Step 0
      if (step === 0) {
        const fx = 16, fy = 44, fw = 164, fh = 138;
        ctx.strokeStyle = '#FF4D58'; ctx.lineWidth = 2.4;
        const cl = 18;
        [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]].forEach(([x, y, sx, sy]) => {
          ctx.beginPath(); ctx.moveTo(x, y + sy * cl); ctx.lineTo(x, y); ctx.lineTo(x + sx * cl, y); ctx.stroke();
        });
        pill(ctx, 56, 20, 88, 18, '#E63946', '#FFFFFF', 'SNAP PHOTO', '#FFFFFF', 8);
      }

      // Arrow stream
      if (step >= 1) {
        ctx.strokeStyle = step === 2 ? '#34D399' : '#FF4D58';
        ctx.lineWidth = 2.4; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(178, 112); ctx.lineTo(222, 112); ctx.stroke(); ctx.setLineDash([]);
      }

      // Right: Extracted Digits -> Generated Utility Bill
      if (step === 1) {
        roundRect(ctx, 226, 56, 152, 112, 12);
        ctx.fillStyle = '#141824'; ctx.fill(); ctx.strokeStyle = '#34D399'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#34D399'; ctx.font = '700 9px "Space Grotesk", sans-serif'; ctx.fillText('AI READING DETECTED', 240, 80);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 22px ui-monospace, Menlo, monospace'; ctx.fillText('04827 m³', 240, 118);
        pill(ctx, 240, 134, 112, 20, 'rgba(52,211,153,0.18)', '#34D399', 'AUTO VALIDATED', '#A7F3D0', 7.5);
      } else if (step === 2) {
        const bx = 226, by = 40, bw = 152, bh = 144;
        roundRect(ctx, bx, by, bw, bh, 12);
        ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = '#34D399'; ctx.lineWidth = 2; ctx.stroke();
        roundRect(ctx, bx, by, bw, 32, 12); ctx.fillStyle = '#18181D'; ctx.fill();
        ctx.fillStyle = '#FF4D58'; ctx.font = '800 10px "Space Grotesk", sans-serif'; ctx.fillText('AUTO GAS BILL', bx + 12, by + 20);
        ctx.fillStyle = '#111827'; ctx.font = '600 9px "Space Grotesk", sans-serif';
        ctx.fillText('Prev:  4,690 m³', bx + 12, by + 54);
        ctx.fillText('Curr:  4,827 m³', bx + 12, by + 72);
        ctx.fillStyle = '#E63946'; ctx.font = '800 11px "Space Grotesk", sans-serif';
        ctx.fillText('Used:    137 m³', bx + 12, by + 94);
        pill(ctx, bx + 12, by + 108, bw - 24, 24, '#10B981', '#059669', 'BILL SENT TO USER ✓', '#FFFFFF', 8);
      } else {
        roundRect(ctx, 226, 68, 152, 92, 12);
        ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#71717A'; ctx.font = '600 9.5px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center'; ctx.fillText('Awaiting Capture...', 302, 118); ctx.textAlign = 'left';
      }

      stepBanner(ctx, W, H, step, ['1. Meter Photo', '2. AI OCR 04827', '3. Bill Generated']);
    },

    /* 08 Custom Software: Paper Stack -> Code Build -> Running Custom Suite */
    software: (ctx, W, H, p) => {
      const step = p < 0.34 ? 0 : (p < 0.66 ? 1 : 2);
      if (step === 0) {
        for (let i = 0; i < 4; i++) {
          roundRect(ctx, 98 + i * 16, 46 + i * 12, 160, 100, 8);
          ctx.fillStyle = i === 3 ? '#F3F4F6' : '#CBD5E1'; ctx.fill();
          ctx.strokeStyle = '#94A3B8'; ctx.stroke();
        }
        ctx.fillStyle = '#111827'; ctx.font = '700 10px "Space Grotesk", sans-serif';
        ctx.fillText('MANUAL PAPER FORMS', 162, 116);
        pill(ctx, 130, 146, 136, 20, '#991B22', '#FF4D58', 'TIME CONSUMING', '#FFFFFF', 8);
      } else if (step === 1) {
        roundRect(ctx, 42, 42, W - 84, 140, 12);
        ctx.fillStyle = '#121520'; ctx.fill(); ctx.strokeStyle = '#60A5FA'; ctx.stroke();
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.fillStyle = '#FF5C67'; ctx.fillText('build custom_erp()', 62, 74);
        ctx.fillStyle = '#60A5FA'; ctx.fillText('  + Orders Module', 62, 98);
        ctx.fillStyle = '#34D399'; ctx.fillText('  + Billing Engine', 62, 120);
        roundRect(ctx, 62, 140, W - 124, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
        roundRect(ctx, 62, 140, (W - 124) * easeOutCubic((p - 0.34) / 0.3), 12, 6);
        ctx.fillStyle = '#34D399'; ctx.fill();
      } else {
        roundRect(ctx, 32, 38, W - 64, 148, 12);
        ctx.fillStyle = '#141724'; ctx.fill(); ctx.strokeStyle = '#34D399'; ctx.lineWidth = 1.6; ctx.stroke();
        ['ORDERS', 'BILLING', 'STAFF'].forEach((lbl, i) => {
          const x = 50 + i * 104;
          roundRect(ctx, x, 60, 92, 102, 9);
          ctx.fillStyle = ['#1E3A8A', '#7F1D26', '#065F46'][i]; ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 10px "Space Grotesk", sans-serif';
          ctx.textAlign = 'center'; ctx.fillText(lbl, x + 46, 104);
          ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '600 9px "Space Grotesk", sans-serif';
          ctx.fillText('ONLINE ✓', x + 46, 128); ctx.textAlign = 'left';
        });
      }
      stepBanner(ctx, W, H, step, ['1. Paper Forms', '2. Custom Build', '3. Unified Software']);
    },

    /* 09 API Integration: Online Order -> API Sync -> CRM + Invoice + Dispatch */
    api: (ctx, W, H, p) => {
      const step = p < 0.30 ? 0 : (p < 0.66 ? 1 : 2);
      // Left Order source
      roundRect(ctx, 20, 74, 96, 76, 12);
      ctx.fillStyle = '#1E3A8A'; ctx.fill(); ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#BFDBFE'; ctx.font = '700 8px "Space Grotesk", sans-serif'; ctx.fillText('NEW ORDER', 34, 98);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 15px "Space Grotesk", sans-serif'; ctx.fillText('#1042', 34, 122);

      // Center API Bridge
      roundRect(ctx, 162, 82, 64, 60, 30);
      ctx.fillStyle = '#E63946'; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 12px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center'; ctx.fillText('API', 194, 116); ctx.textAlign = 'left';

      // Moving dot
      if (step >= 1) {
        ctx.strokeStyle = '#60A5FA'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(116, 112); ctx.lineTo(162, 112); ctx.stroke();
      }

      const targets = [
        { y: 40, lbl: 'CRM SYNCED ✓', c: '#34D399' },
        { y: 94, lbl: 'INVOICE SENT ✓', c: '#FBBF24' },
        { y: 148, lbl: 'SHIPPING SET ✓', c: '#A78BFA' }
      ];
      targets.forEach((tg, i) => {
        const lit = step === 2 || (step === 1 && p > 0.36 + i * 0.1);
        ctx.strokeStyle = lit ? tg.c : 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(226, 112); ctx.lineTo(266, tg.y + 18); ctx.stroke();
        roundRect(ctx, 266, tg.y, 114, 36, 9);
        ctx.fillStyle = lit ? '#181C28' : '#111218'; ctx.fill();
        ctx.strokeStyle = lit ? tg.c : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = lit ? '#FFFFFF' : '#71717A'; ctx.font = '700 8.5px "Space Grotesk", sans-serif';
        ctx.fillText(lit ? tg.lbl : 'WAITING...', 278, tg.y + 22);
      });

      stepBanner(ctx, W, H, step, ['1. Order Event', '2. API Routes', '3. All Apps Synced']);
    },

    /* 10 Website Optimization: Slow 4.8s Before vs Fast 0.9s After */
    optimize: (ctx, W, H, p) => {
      const step = p < 0.38 ? 0 : (p < 0.68 ? 1 : 2);
      // Left: Slow Before
      roundRect(ctx, 20, 42, 166, 142, 11);
      ctx.fillStyle = '#181418'; ctx.fill(); ctx.strokeStyle = '#FF4D58'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#FCA5A5'; ctx.font = '700 9px "Space Grotesk", sans-serif'; ctx.fillText('BEFORE  •  SLOW', 34, 62);
      roundRect(ctx, 34, 74, 138, 12, 4); ctx.fillStyle = 'rgba(255,255,255,0.09)'; ctx.fill();
      roundRect(ctx, 34, 94, 98, 12, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      // Spinning loader
      ctx.save(); ctx.translate(103, 134); ctx.rotate(p * 18);
      ctx.strokeStyle = '#FF4D58'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 1.4); ctx.stroke(); ctx.restore();
      pill(ctx, 64, 158, 78, 18, '#7F1D26', '#FF4D58', '4.8s LOAD', '#FFFFFF', 8);

      // Right: Fast After
      const ready = step >= 1;
      roundRect(ctx, 214, 42, 166, 142, 11);
      ctx.fillStyle = ready ? '#101C1B' : '#121318'; ctx.fill();
      ctx.strokeStyle = ready ? '#34D399' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = ready ? '#6EE7B7' : '#71717A'; ctx.font = '700 9px "Space Grotesk", sans-serif';
      ctx.fillText('AFTER  •  OPTIMIZED', 228, 62);
      if (ready) {
        roundRect(ctx, 228, 74, 138, 42, 7); ctx.fillStyle = '#E63946'; ctx.fill();
        roundRect(ctx, 228, 124, 65, 26, 5); ctx.fillStyle = '#3B82F6'; ctx.fill();
        roundRect(ctx, 301, 124, 65, 26, 5); ctx.fillStyle = '#10B981'; ctx.fill();
        pill(ctx, 254, 158, 86, 18, '#065F46', '#34D399', '0.9s FAST ✓', '#ECFDF5', 8);
      }

      stepBanner(ctx, W, H, step, ['1. Slow Load', '2. Optimize', '3. Instant UX']);
    }
  };

  /* ========================================================================
     HEROIC B2B AI AUTOMATION SHOWCASE (3 Switchable Real-Life B2B Workflows)
     ======================================================================== */
  const B2B_FLOWS = {
    inbound: {
      title: 'Inbound Lead → Meeting Booked',
      steps: [
        { num: 'STEP 01', title: 'Lead Enquiry Arrives', desc: 'A prospect submits a website form or sends a B2B email enquiry.' },
        { num: 'STEP 02', title: 'AI Researches Account', desc: 'Context, role, company focus, and intent signals are enriched automatically.' },
        { num: 'STEP 03', title: 'CRM & Smart Routing', desc: 'CRM record updates, owner is assigned, and tailored reply drafts itself.' },
        { num: 'STEP 04', title: 'Meeting & Brief Ready', desc: 'Calendar slot confirmed with a concise executive prep brief for your team.' }
      ],
      labels: ['1. Inbound Enquiry', '2. AI Account Research', '3. CRM + Reply Draft', '4. Meeting Confirmed ✓'],
      render(ctx, W, H, activeStage, p) {
        // STAGE 1: Inbound Lead Form/Email
        roundRect(ctx, 42, 92, 198, 192, 15);
        ctx.fillStyle = activeStage >= 0 ? '#161A26' : '#111218'; ctx.fill();
        ctx.strokeStyle = activeStage === 0 ? '#FF4D58' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.stroke();
        pill(ctx, 58, 108, 108, 20, 'rgba(96,165,250,0.2)', '#60A5FA', 'NEW B2B LEAD', '#BFDBFE', 8.5);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 13px "Space Grotesk", sans-serif'; ctx.fillText('VP Operations', 58, 154);
        ctx.fillStyle = '#A1A1AA'; ctx.font = '500 10.5px "Space Grotesk", sans-serif'; ctx.fillText('Enterprise SaaS Co.', 58, 174);
        roundRect(ctx, 58, 194, 166, 46, 8); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
        ctx.fillStyle = '#E4E4E7'; ctx.font = '500 9.5px "Space Grotesk", sans-serif';
        ctx.fillText('"Looking to scale outbound', 68, 214);
        ctx.fillText('pipeline for Q2 launch."', 68, 229);
        if (activeStage === 0) {
          pill(ctx, 58, 250, 126, 20, '#E63946', '#FFFFFF', 'CAPTURED INSTANTLY', '#FFFFFF', 8);
        }

        // Connector 1 -> 2
        ctx.strokeStyle = activeStage >= 1 ? '#FF4D58' : 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(242, 188); ctx.lineTo(278, 188); ctx.stroke(); ctx.setLineDash([]);

        // STAGE 2: AI Account Enrichment & Scoring
        const s2 = activeStage >= 1;
        roundRect(ctx, 280, 92, 208, 192, 15);
        ctx.fillStyle = s2 ? '#161A26' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = activeStage === 1 ? '#FF4D58' : (s2 ? 'rgba(255,77,88,0.45)' : 'rgba(255,255,255,0.12)');
        ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#FF7B83'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('AI RESEARCH & ENRICH', 298, 118);
        if (s2) {
          const items = [
            { k: 'Role', v: 'Decision-Maker ✓', c: '#34D399' },
            { k: 'Sector', v: 'B2B Cloud / SaaS', c: '#60A5FA' },
            { k: 'Region', v: 'APAC · Europe · MENA', c: '#CBD5E1' },
            { k: 'Intent', v: 'High Relevance', c: '#FBBF24' }
          ];
          items.forEach((it, i) => {
            const ry = 138 + i * 32;
            roundRect(ctx, 296, ry, 176, 25, 6); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
            ctx.fillStyle = '#94A3B8'; ctx.font = '600 9px "Space Grotesk", sans-serif'; ctx.fillText(it.k, 306, ry + 16);
            ctx.fillStyle = it.c; ctx.font = '700 9px "Space Grotesk", sans-serif'; ctx.textAlign = 'right';
            ctx.fillText(it.v, 462, ry + 16); ctx.textAlign = 'left';
          });
          if (activeStage === 1) {
            const ly = 132 + (((p - 0.25) / 0.25) % 1) * 130;
            ctx.strokeStyle = 'rgba(255,77,88,0.85)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(290, ly); ctx.lineTo(478, ly); ctx.stroke();
          }
        }

        // Connector 2 -> 3
        ctx.strokeStyle = activeStage >= 2 ? '#60A5FA' : 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(490, 188); ctx.lineTo(524, 188); ctx.stroke(); ctx.setLineDash([]);

        // STAGE 3: CRM Auto-Sync & Tailored Reply Draft
        const s3 = activeStage >= 2;
        roundRect(ctx, 526, 92, 198, 192, 15);
        ctx.fillStyle = s3 ? '#151E30' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = activeStage === 2 ? '#60A5FA' : (s3 ? 'rgba(96,165,250,0.45)' : 'rgba(255,255,255,0.12)');
        ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#93C5FD'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('CRM + SMART ROUTING', 544, 118);
        if (s3) {
          roundRect(ctx, 542, 136, 166, 48, 8); ctx.fillStyle = 'rgba(52,211,153,0.14)'; ctx.fill();
          ctx.strokeStyle = '#34D399'; ctx.lineWidth = 1.2; ctx.stroke();
          ctx.fillStyle = '#A7F3D0'; ctx.font = '700 9px "Space Grotesk", sans-serif'; ctx.fillText('CRM RECORD CREATED ✓', 554, 156);
          ctx.fillStyle = '#E4E4E7'; ctx.font = '500 9px "Space Grotesk", sans-serif'; ctx.fillText('Assigned → Enterprise Team', 554, 173);

          roundRect(ctx, 542, 196, 166, 68, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 9px "Space Grotesk", sans-serif'; ctx.fillText('TAILORED REPLY DRAFTED', 554, 216);
          ctx.fillStyle = '#CBD5E1'; ctx.font = '500 8.5px "Space Grotesk", sans-serif';
          ctx.fillText('Includes solution summary', 554, 234);
          ctx.fillText('+ live scheduling link ✓', 554, 249);
        }

        // Connector 3 -> 4
        ctx.strokeStyle = activeStage >= 3 ? '#34D399' : 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(726, 188); ctx.lineTo(754, 188); ctx.stroke(); ctx.setLineDash([]);

        // STAGE 4: Confirmed Meeting & Brief
        const s4 = activeStage >= 3;
        roundRect(ctx, 756, 86, 184, 204, 16);
        ctx.fillStyle = s4 ? '#0E1F1B' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = s4 ? '#34D399' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2.4; ctx.stroke();
        roundRect(ctx, 756, 86, 184, 44, 16); ctx.fillStyle = s4 ? '#065F46' : '#20232E'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px "Space Grotesk", sans-serif'; ctx.fillText('MEETING BOOKED', 776, 113);
        if (s4) {
          ctx.fillStyle = '#A7F3D0'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('Calendar Invite Sent', 774, 156);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 13px "Space Grotesk", sans-serif'; ctx.fillText('Tue • 10:30 AM', 774, 182);
          ctx.fillStyle = '#CBD5E1'; ctx.font = '500 9.5px "Space Grotesk", sans-serif';
          ctx.fillText('✓ Context Brief Attached', 774, 212);
          ctx.fillText('✓ Zero Manual Entry', 774, 230);
          pill(ctx, 774, 246, 148, 28, '#10B981', '#059669', 'READY TO MEET ✓', '#FFFFFF', 9.5);
        }
      }
    },

    salescall: {
      title: 'Sales Call → CRM & Follow-Up',
      steps: [
        { num: 'STEP 01', title: 'Discovery Call Ends', desc: 'Recorded B2B meeting audio concludes with prospect stakeholders.' },
        { num: 'STEP 02', title: 'AI Extracts Key Points', desc: 'Identifies business needs, timeline, decision-makers, and next steps.' },
        { num: 'STEP 03', title: 'CRM Updates Itself', desc: 'Opportunity notes, tasks, and follow-up dates populate cleanly.' },
        { num: 'STEP 04', title: 'Recap Ready to Send', desc: 'Personalised executive follow-up email prepared for one-click review.' }
      ],
      labels: ['1. Call Completed', '2. AI Transcript & Notes', '3. Auto CRM Tasks', '4. Follow-Up Ready ✓'],
      render(ctx, W, H, activeStage, p) {
        // Stage 1: Waveform Call Card
        roundRect(ctx, 42, 92, 198, 192, 15);
        ctx.fillStyle = '#161A26'; ctx.fill();
        ctx.strokeStyle = activeStage === 0 ? '#FF4D58' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.stroke();
        pill(ctx, 58, 108, 114, 20, 'rgba(255,59,71,0.2)', '#FF4D58', 'DISCOVERY CALL', '#FCA5A5', 8);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 13px "Space Grotesk", sans-serif'; ctx.fillText('Client Sync Call', 58, 154);
        // Live waveform bars
        for (let i = 0; i < 16; i++) {
          const bh = 12 + Math.abs(Math.sin(p * 18 + i * 0.7)) * 42;
          roundRect(ctx, 58 + i * 10, 210 - bh / 2, 6, bh, 3);
          ctx.fillStyle = activeStage === 0 ? '#FF4D58' : '#64748B'; ctx.fill();
        }
        ctx.fillStyle = '#A1A1AA'; ctx.font = '600 9px "Space Grotesk", sans-serif'; ctx.fillText('Audio Captured • Ready', 58, 260);

        ctx.strokeStyle = activeStage >= 1 ? '#FF4D58' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(242, 188); ctx.lineTo(278, 188); ctx.stroke(); ctx.setLineDash([]);

        // Stage 2: AI Key Insights
        const s2 = activeStage >= 1;
        roundRect(ctx, 280, 92, 208, 192, 15);
        ctx.fillStyle = s2 ? '#161A26' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = activeStage === 1 ? '#FF4D58' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#FF7B83'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('AI EXTRACTS CONTEXT', 298, 118);
        if (s2) {
          ['• Need: Pipeline Visibility', '• Timeline: Next Quarter', '• Action: Send Proposal', '• Stakeholders: Mapped'].forEach((t, i) => {
            roundRect(ctx, 296, 138 + i * 32, 176, 25, 6); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
            ctx.fillStyle = '#E4E4E7'; ctx.font = '600 9.5px "Space Grotesk", sans-serif'; ctx.fillText(t, 306, 154 + i * 32);
          });
        }

        ctx.strokeStyle = activeStage >= 2 ? '#60A5FA' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(490, 188); ctx.lineTo(524, 188); ctx.stroke(); ctx.setLineDash([]);

        // Stage 3: CRM Auto-Updated
        const s3 = activeStage >= 2;
        roundRect(ctx, 526, 92, 198, 192, 15);
        ctx.fillStyle = s3 ? '#151E30' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = activeStage === 2 ? '#60A5FA' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#93C5FD'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('AUTO CRM UPDATES', 544, 118);
        if (s3) {
          pill(ctx, 542, 142, 166, 28, 'rgba(96,165,250,0.18)', '#60A5FA', 'DEAL STAGE UPDATED ✓', '#DBEAFE', 8.5);
          pill(ctx, 542, 182, 166, 28, 'rgba(52,211,153,0.18)', '#34D399', 'CALL NOTES LOGGED ✓', '#A7F3D0', 8.5);
          pill(ctx, 542, 222, 166, 28, 'rgba(251,191,36,0.18)', '#FBBF24', 'TASK REMINDER SET ✓', '#FEF3C7', 8.5);
        }

        ctx.strokeStyle = activeStage >= 3 ? '#34D399' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(726, 188); ctx.lineTo(754, 188); ctx.stroke(); ctx.setLineDash([]);

        // Stage 4: Follow-Up Email Draft
        const s4 = activeStage >= 3;
        roundRect(ctx, 756, 86, 184, 204, 16);
        ctx.fillStyle = s4 ? '#0E1F1B' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = s4 ? '#34D399' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2.4; ctx.stroke();
        roundRect(ctx, 756, 86, 184, 44, 16); ctx.fillStyle = s4 ? '#065F46' : '#20232E'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px "Space Grotesk", sans-serif'; ctx.fillText('FOLLOW-UP EMAIL', 772, 113);
        if (s4) {
          ctx.fillStyle = '#E4E4E7'; ctx.font = '600 9.5px "Space Grotesk", sans-serif';
          ctx.fillText('Subject: Next Steps Recap', 772, 158);
          roundRect(ctx, 772, 174, 152, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fill();
          roundRect(ctx, 772, 190, 126, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
          roundRect(ctx, 772, 206, 140, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
          pill(ctx, 774, 240, 148, 30, '#10B981', '#059669', 'ONE-CLICK SEND ✓', '#FFFFFF', 9.5);
        }
      }
    },

    invoice: {
      title: 'PDF Invoice → AI ERP Sync',
      steps: [
        { num: 'STEP 01', title: 'Vendor Invoice Arrives', desc: 'PDF invoice lands in your finance inbox or upload portal.' },
        { num: 'STEP 02', title: 'AI Extracts Line Items', desc: 'OCR detects vendor name, invoice ID, tax, total, and due date.' },
        { num: 'STEP 03', title: 'Automated Validation', desc: 'System checks duplicates and cross-matches purchase orders.' },
        { num: 'STEP 04', title: 'Synced to Accounting', desc: 'Structured entry posted cleanly with approval alert dispatched.' }
      ],
      labels: ['1. PDF Received', '2. AI Extracts Fields', '3. Rule Check & Match', '4. ERP Synced ✓'],
      render(ctx, W, H, activeStage, p) {
        // Stage 1: PDF Invoice
        roundRect(ctx, 48, 86, 186, 204, 14);
        ctx.fillStyle = '#F8FAFC'; ctx.fill();
        ctx.strokeStyle = activeStage === 0 ? '#FF4D58' : '#94A3B8'; ctx.lineWidth = 2.2; ctx.stroke();
        roundRect(ctx, 48, 86, 186, 40, 14); ctx.fillStyle = '#18181D'; ctx.fill();
        ctx.fillStyle = '#FF4D58'; ctx.font = '800 10px "Space Grotesk", sans-serif'; ctx.fillText('PDF INVOICE #8841', 64, 110);
        ['Vendor: Supply Tech', 'Date:   Dec 2026', 'PO Ref: #PO-209', 'Status: Unprocessed'].forEach((l, i) => {
          ctx.fillStyle = i === 3 ? '#B91C1C' : '#334155'; ctx.font = '600 9.5px "Space Grotesk", sans-serif';
          ctx.fillText(l, 64, 152 + i * 24);
        });
        roundRect(ctx, 64, 246, 154, 26, 7); ctx.fillStyle = '#E2E8F0'; ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = '800 11px "Space Grotesk", sans-serif'; ctx.fillText('Total: Sample Amt', 76, 263);
        if (activeStage === 1) {
          const ly = 132 + (((p - 0.25) / 0.25) % 1) * 140;
          ctx.strokeStyle = '#FF3B47'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(52, ly); ctx.lineTo(230, ly); ctx.stroke();
        }

        ctx.strokeStyle = activeStage >= 1 ? '#FF4D58' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(238, 188); ctx.lineTo(278, 188); ctx.stroke(); ctx.setLineDash([]);

        // Stage 2: AI Field Extraction
        const s2 = activeStage >= 1;
        roundRect(ctx, 280, 92, 208, 192, 15);
        ctx.fillStyle = s2 ? '#161A26' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = activeStage === 1 ? '#FF4D58' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#FF7B83'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('AI DOCUMENT OCR', 298, 118);
        if (s2) {
          ['ID: #8841  [OK]', 'PO: #PO-209 [OK]', 'Vendor Verified', 'Due Date Parsed'].forEach((t, i) => {
            roundRect(ctx, 296, 138 + i * 32, 176, 25, 6); ctx.fillStyle = 'rgba(52,211,153,0.10)'; ctx.fill();
            ctx.strokeStyle = 'rgba(52,211,153,0.45)'; ctx.lineWidth = 1; ctx.stroke();
            ctx.fillStyle = '#A7F3D0'; ctx.font = '700 9px ui-monospace, monospace'; ctx.fillText(t, 306, 154 + i * 32);
          });
        }

        ctx.strokeStyle = activeStage >= 2 ? '#60A5FA' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(490, 188); ctx.lineTo(524, 188); ctx.stroke(); ctx.setLineDash([]);

        // Stage 3: Validation Engine
        const s3 = activeStage >= 2;
        roundRect(ctx, 526, 92, 198, 192, 15);
        ctx.fillStyle = s3 ? '#151E30' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = activeStage === 2 ? '#60A5FA' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#93C5FD'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('VALIDATION CHECK', 544, 118);
        if (s3) {
          pill(ctx, 542, 144, 166, 28, 'rgba(52,211,153,0.16)', '#34D399', 'NO DUPLICATES ✓', '#A7F3D0', 8.5);
          pill(ctx, 542, 184, 166, 28, 'rgba(96,165,250,0.16)', '#60A5FA', 'PO MATCHED ✓', '#DBEAFE', 8.5);
          pill(ctx, 542, 224, 166, 28, 'rgba(251,191,36,0.16)', '#FBBF24', 'READY TO POST', '#FEF3C7', 8.5);
        }

        ctx.strokeStyle = activeStage >= 3 ? '#34D399' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(726, 188); ctx.lineTo(754, 188); ctx.stroke(); ctx.setLineDash([]);

        // Stage 4: Synced to Accounting ERP
        const s4 = activeStage >= 3;
        roundRect(ctx, 756, 86, 184, 204, 16);
        ctx.fillStyle = s4 ? '#0E1F1B' : 'rgba(20,22,28,0.55)'; ctx.fill();
        ctx.strokeStyle = s4 ? '#34D399' : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2.4; ctx.stroke();
        roundRect(ctx, 756, 86, 184, 44, 16); ctx.fillStyle = s4 ? '#065F46' : '#20232E'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px "Space Grotesk", sans-serif'; ctx.fillText('ERP & FINANCE', 776, 113);
        if (s4) {
          ctx.fillStyle = '#A7F3D0'; ctx.font = '700 10px "Space Grotesk", sans-serif'; ctx.fillText('Ledger Entry Posted', 774, 160);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 12px "Space Grotesk", sans-serif'; ctx.fillText('Invoice #8841', 774, 186);
          ctx.fillStyle = '#CBD5E1'; ctx.font = '500 9.5px "Space Grotesk", sans-serif'; ctx.fillText('✓ Approval Alert Sent', 774, 214);
          pill(ctx, 774, 244, 148, 28, '#10B981', '#059669', 'SYNC COMPLETE ✓', '#FFFFFF', 9.5);
        }
      }
    }
  };

  function initHeroMeterMovie() {
    const canvas = document.getElementById('lpMeterMovieCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const toggleBtn = document.getElementById('lpMeterPlayToggle');
    const tabBtns = Array.from(document.querySelectorAll('[data-b2b-flow]'));
    const stepCards = Array.from(document.querySelectorAll('.lp-auto-step'));

    let currentKey = 'inbound';
    let paused = false;
    const duration = 10000;
    let elapsed = 0;
    let last = performance.now();

    function syncStepCards(activeStage) {
      const flow = B2B_FLOWS[currentKey];
      if (!flow) return;
      stepCards.forEach((card, i) => {
        card.classList.toggle('is-active', i === activeStage);
        const s = flow.steps[i];
        if (!s) return;
        const num = card.querySelector('.lp-auto-step-num');
        const t = card.querySelector('.lp-auto-step-title');
        const d = card.querySelector('.lp-auto-step-desc');
        if (num) num.textContent = s.num;
        if (t) t.textContent = s.title;
        if (d) d.textContent = s.desc;
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentKey = btn.dataset.b2bFlow;
        elapsed = 0;
        tabBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        syncStepCards(0);
      });
    });

    stepCards.forEach((card, i) => {
      card.addEventListener('click', () => {
        elapsed = i * (duration / 4) + 200;
        syncStepCards(i);
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        paused = !paused;
        toggleBtn.textContent = paused ? 'Play Movie' : 'Pause';
      });
    }

    const W = 980, H = 392;
    canvas.width = W; canvas.height = H;

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.05 }).observe(canvas);
    }

    let lastStage = -1;
    function drawFrame(p) {
      const flow = B2B_FLOWS[currentKey] || B2B_FLOWS.inbound;
      const safeP = Number.isFinite(p) ? Math.max(0, Math.min(0.9999, p)) : 0;
      const activeStage = Math.max(0, Math.min(3, Math.floor(safeP * 4)));
      if (activeStage !== lastStage) {
        lastStage = activeStage;
        syncStepCards(activeStage);
      }

      ctx.clearRect(0, 0, W, H);
      const spotX = [142, 384, 626, 848][activeStage];
      const sp = ctx.createRadialGradient(spotX, 186, 20, spotX, 186, 250);
      sp.addColorStop(0, activeStage === 3 ? 'rgba(52,211,153,0.20)' : 'rgba(255,59,71,0.20)');
      sp.addColorStop(1, 'transparent');
      ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);

      flow.render(ctx, W, H, activeStage, safeP);

      stepBanner(ctx, W, H - 10, activeStage, flow.labels);
    }

    function loop(now) {
      requestAnimationFrame(loop);
      const dt = Math.max(0, Math.min(now - last, 60));
      last = now;
      if (!paused && !document.hidden && visible && !reduced()) {
        elapsed = (elapsed + dt) % duration;
      }
      drawFrame(elapsed / duration);
    }
    syncStepCards(0);
    drawFrame(0.35);
    requestAnimationFrame(loop);
  }

  function initTechMovies() {
    const stages = Array.from(document.querySelectorAll('[data-tech-movie]'));
    if (stages.length) {
      const instances = stages.map((el, idx) => {
        const key = el.dataset.techMovie;
        const bg = el.dataset.movieBg || '';
        const tag = el.dataset.movieTag || 'Real-Life Example';
        el.classList.add('lp-movie-stage');
        el.innerHTML = `
          ${bg ? `<img src="${bg}" class="lp-movie-bg" alt="" loading="lazy" aria-hidden="true">` : ''}
          <div class="lp-movie-chrome-top">
            <span class="lp-movie-badge"><i></i>LIVE DEMO</span>
            <span class="lp-movie-badge is-tag">${tag}</span>
          </div>
          <canvas width="400" height="250" aria-label="Animated example for ${key}"></canvas>
        `;
        const canvas = el.querySelector('canvas');
        return { el, key, canvas, ctx: canvas.getContext('2d'), visible: true, offset: idx * 0.17 };
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            const inst = instances.find((i) => i.el === e.target);
            if (inst) inst.visible = e.isIntersecting;
          });
        }, { threshold: 0.05 });
        instances.forEach((i) => obs.observe(i.el));
      }

      const period = 9000;
      let start = performance.now();
      const renderAll = (now) => {
        requestAnimationFrame(renderAll);
        if (document.hidden) return;
        const base = ((now - start) % period) / period;
        instances.forEach((inst) => {
          if (!inst.visible) return;
          const drawFn = SCENES[inst.key];
          if (!drawFn) return;
          const p = reduced() ? 0.8 : (base + inst.offset) % 1;
          inst.ctx.clearRect(0, 0, inst.canvas.width, inst.canvas.height);
          drawFn(inst.ctx, inst.canvas.width, inst.canvas.height, p);
        });
      };
      requestAnimationFrame(renderAll);
    }

    initHeroMeterMovie();
  }

  document.addEventListener('DOMContentLoaded', initTechMovies);
})();
