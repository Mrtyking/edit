// Pricing act (English), Apple-style: the studio empties first, the headline comes into focus, four cards rise one after
// another, Business steps forward, and everything leaves before the end card begins. Nothing shares the screen.
import { C, E, clamp, lerp, prog, rr, rgba, font, sora, txt, spaced, spacedWidth, ICON } from './lib.js';

const PLANS = [
  { n: 'Free', icon: 'sparkles', v: 0, per: '/ month', sub: 'Free forever', btn: 'Start free', f: ['1 workspace · 1 bot · 1 server', 'Verification page templates', 'Core risk indicators', '7-day logs'] },
  { n: 'Pro', icon: 'zap', v: 10, per: '/ month', sub: '10% off billed yearly', btn: 'Choose Pro', f: ['3 workspaces · 5 bots', 'Embeds & verification log', 'Webhooks & migrations', '30-day logs'] },
  { n: 'Business', icon: 'crown', v: 20, per: '/ month', sub: '15% off billed yearly', btn: 'Choose Business', hot: true, f: ['Custom page builder', 'IP tracker & VPN checks', 'REST API & API keys', '90-day logs'] },
  { n: 'Lifetime', icon: 'trophy', v: 200, per: 'one-time', sub: 'Pay once, keep it forever', btn: 'Get Lifetime', f: ['Everything in Business', 'No limits on bots or seats', '365-day logs', 'One-time payment'] },
];
const CW = 390, CH = 586, GAP = 24, X0 = 960 - (CW * 4 + GAP * 3) / 2, Y0 = 298, M = 150, GROW = 18;
const LEAVE = [0, 1, 2, 0];                       // the outer cards go first, Business last
const BUF = PLANS.map(() => document.createElement('canvas'));
const spring = x => x <= 0 ? 0 : 1 - Math.exp(-8.5 * x) * (Math.cos(8 * x) + 1.0625 * Math.sin(8 * x));

// one card, drawn flat into its own buffer (so it can be blurred and scaled as a single object)
function card(c, i, t, born) {
  const P = PLANS[i], hot = !!P.hot, h = CH + (hot ? GROW * 2 : 0), top = hot ? -GROW : 0, ink = hot ? '#FFFFFF' : '#1D1D1F';
  c.save();
  c.shadowColor = hot ? 'rgba(227,18,30,0.38)' : 'rgba(20,20,40,0.10)'; c.shadowBlur = hot ? 64 : 46; c.shadowOffsetY = hot ? 24 : 20;
  rr(c, 0, top, CW, h, 34); c.fillStyle = hot ? '#120A0B' : '#FFFFFF'; c.fill(); c.restore();
  rr(c, 0, top, CW, h, 34);
  const g = c.createLinearGradient(0, top, 0, top + h);
  g.addColorStop(0, hot ? '#2A0D11' : '#FFFFFF'); g.addColorStop(0.55, hot ? '#151012' : '#FDFDFE'); g.addColorStop(1, hot ? '#0E0E10' : '#F6F6F9');
  c.fillStyle = g; c.fill();
  if (hot) { c.save(); rr(c, 0, top, CW, h, 34); c.clip(); const l = c.createRadialGradient(CW / 2, top - 40, 0, CW / 2, top - 40, 380); l.addColorStop(0, 'rgba(255,45,55,0.34)'); l.addColorStop(1, 'rgba(255,45,55,0)'); c.fillStyle = l; c.fillRect(0, top, CW, 340); c.restore(); }
  rr(c, 0.75, top + 0.75, CW - 1.5, h - 1.5, 33.5);
  if (hot) { const s = c.createLinearGradient(0, top, CW, top + h); s.addColorStop(0, '#FF6A70'); s.addColorStop(0.45, 'rgba(255,60,70,0.35)'); s.addColorStop(1, '#E3121E'); c.strokeStyle = s; c.lineWidth = 2; }
  else { c.strokeStyle = 'rgba(0,0,0,0.075)'; c.lineWidth = 1.5; }
  c.stroke();

  // plan mark and name
  rr(c, 32, 32, 52, 52, 16); c.fillStyle = hot ? '#E3121E' : '#FDECEE'; c.fill();
  ICON(c, P.icon, 45, 45, 26, hot ? '#FFFFFF' : '#E3121E', 2.1);
  txt(c, P.n, 100, 59, 27, ink, 700, 'left', 'SORA');

  // the price counts up as the card lands
  const k = E.outQuint(prog(t, born + 0.10, born + 0.72)), val = '$' + Math.round(P.v * k);
  sora(c, 76, 800); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; const full = c.measureText('$' + P.v).width;
  c.fillStyle = ink; c.fillText(val, 30, 182);
  font(c, 18, 600); c.fillStyle = hot ? '#A1A1AA' : '#86868B'; c.fillText(P.per, 42 + full, 181);
  txt(c, P.sub, 32, 220, 16.5, hot ? '#FF9A9F' : '#86868B', 600);
  c.fillStyle = hot ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)'; c.fillRect(32, 250, CW - 64, 1);

  P.f.forEach((f, j) => {
    const a = born + 0.28 + j * 0.065, p = E.outQuint(prog(t, a, a + 0.42)); if (p <= 0) return;
    const y = 296 + j * 52, pop = E.outBack(prog(t, a + 0.03, a + 0.34), 2.4);
    c.save(); c.globalAlpha *= p; c.translate((1 - p) * 18, 0);
    c.beginPath(); c.arc(43, y, 11.5 * Math.max(0, pop), 0, 7); c.fillStyle = hot ? '#E3121E' : '#FDECEE'; c.fill();
    if (pop > 0.2) ICON(c, 'check', 43 - 7.5, y - 7.5, 15, hot ? '#FFFFFF' : '#E3121E', 3.2);
    txt(c, f, 68, y + 1, 18, hot ? '#EDEDF0' : '#3A3A3C', 600);
    c.restore();
  });

  const bx = 30, by = CH - 90, bw = CW - 60, bh = 58;
  c.save();
  rr(c, bx, by, bw, bh, bh / 2);
  if (hot) { const r = c.createLinearGradient(0, by, 0, by + bh); r.addColorStop(0, '#FF3841'); r.addColorStop(1, '#D50F1B'); c.shadowColor = 'rgba(255,30,45,0.55)'; c.shadowBlur = 28; c.shadowOffsetY = 6; c.fillStyle = r; }
  else c.fillStyle = '#1D1D1F';
  c.fill(); c.restore();
  txt(c, P.btn, CW / 2, by + bh / 2 + 1, 18.5, '#FFFFFF', 700, 'center');
}

export function drawPricing(x, t, { p0, p1, px, ink, ink2 }) {
  if (t < p0 + 0.08 || t > p1 + 0.02) return;
  x.save();

  // ---- eyebrow and headline
  const gone = E.inOut(prog(t, p1 - 0.42, p1 - 0.10));
  if (gone < 0.999) {
    const k = E.outQuint(prog(t, p0 + 0.14, p0 + 0.62));
    if (k > 0) {
      x.save(); x.globalAlpha = k * (1 - gone); x.translate(0, (1 - k) * 14 - gone * 40);
      font(x, 17, 800); const w = spacedWidth(x, 'PRICING', 6) + 44;
      rr(x, 960 - w / 2, 114, w, 38, 19); x.fillStyle = rgba('#E3121E', 0.09); x.fill();
      x.fillStyle = '#E3121E'; x.textBaseline = 'middle'; spaced(x, 'PRICING', 960, 134, 6, 'center'); x.restore();
    }
    sora(x, 66, 700); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    const words = ['Simple', 'pricing', 'for', 'every', 'community.'], sp = x.measureText(' ').width, ws = words.map(w => x.measureText(w).width);
    let wx = 960 - (ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1)) / 2;
    words.forEach((w, i) => {
      const a = p0 + 0.17 + i * 0.065, p = E.outQuint(prog(t, a, a + 0.55));
      if (p > 0.004) {
        x.save(); x.globalAlpha = Math.pow(p, 1.2) * (1 - gone);
        const blur = (1 - p) * 13 + gone * 10; if (blur > 0.15) x.filter = `blur(${(blur * px).toFixed(1)}px)`;
        sora(x, 66, 700); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
        if (i >= 3) { const g = x.createLinearGradient(0, 176, 0, 244); g.addColorStop(0, '#FF4A50'); g.addColorStop(1, '#D50F1B'); x.fillStyle = g; } else x.fillStyle = ink;
        x.fillText(w, wx, 226 + (1 - p) * 26 - gone * 40); x.restore();
      }
      wx += ws[i] + sp;
    });
  }

  // ---- cards
  const focus = E.inOut(prog(t, p0 + 1.62, p0 + 2.12));        // Business steps forward once everything has landed
  PLANS.forEach((P, i) => {
    const born = p0 + 0.34 + i * 0.09, s = spring(t - born), a = E.outQuint(prog(t, born, born + 0.50));
    const lv = p1 - 0.50 + LEAVE[i] * 0.07, out = E.inOut(prog(t, lv, lv + 0.30));
    if (a <= 0.003 || out >= 0.999) return;
    const buf = BUF[i], bw = Math.round((CW + 2 * M) * px), bh = Math.round((CH + 2 * M) * px);
    if (buf.width !== bw || buf.height !== bh) { buf.width = bw; buf.height = bh; }
    const c = buf.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, bw, bh); c.setTransform(px, 0, 0, px, M * px, M * px);
    card(c, i, t, born);

    if (P.hot) {   // one pass of light across the highlighted plan
      const sh = prog(t, p0 + 1.74, p0 + 2.42);
      if (sh > 0 && sh < 1) { c.save(); rr(c, 0, -GROW, CW, CH + GROW * 2, 34); c.clip(); const sx = lerp(-260, CW + 260, E.inOut(sh)), g = c.createLinearGradient(sx - 120, 0, sx + 120, 90);
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,225,228,${0.17 * Math.sin(Math.PI * sh)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, -GROW, CW, CH + GROW * 2); c.restore(); }
    }

    const cx = X0 + i * (CW + GAP) + CW / 2, cy = Y0 + CH / 2;
    const sc = lerp(0.90, 1, s) * (P.hot ? 1 + 0.040 * focus : 1 - 0.012 * focus) * (1 - 0.09 * out);
    x.save(); x.globalAlpha = clamp(a * 1.15) * (1 - out) * (P.hot ? 1 : 1 - 0.14 * focus);
    const blur = (1 - a) * 15 + out * 12; if (blur > 0.15) x.filter = `blur(${(blur * px).toFixed(1)}px)`;
    x.translate(cx, cy + (1 - s) * 110 + out * 54 - (P.hot ? 6 * focus : 0)); x.scale(sc, sc);
    x.drawImage(buf, -CW / 2 - M, -CH / 2 - M, CW + 2 * M, CH + 2 * M);
    if (P.hot) {   // the badge sits on the top edge
      const bp = E.outBack(prog(t, born + 0.42, born + 0.82), 2.0);
      if (bp > 0) { x.translate(0, -CH / 2 - GROW); x.scale(bp, bp); font(x, 13, 800); const tw = spacedWidth(x, 'MOST POPULAR', 1.4) + 36;
        x.save(); x.shadowColor = 'rgba(255,30,45,0.55)'; x.shadowBlur = 20; x.shadowOffsetY = 4; rr(x, -tw / 2, -16, tw, 32, 16); x.fillStyle = C.redD; x.fill(); x.restore();
        x.fillStyle = '#FFFFFF'; x.textBaseline = 'middle'; spaced(x, 'MOST POPULAR', 0, 1, 1.4, 'center'); }
    }
    x.restore();
  });

  // ---- footnote
  const up = E.outQuint(prog(t, p0 + 1.30, p0 + 1.82)), fo = E.inOut(prog(t, p1 - 0.55, p1 - 0.28));
  if (up > 0 && fo < 0.999) {
    const label = 'Every plan includes unlimited verified members.';
    x.save(); x.globalAlpha = up * (1 - fo); x.translate(0, (1 - up) * 16 + fo * 24);
    font(x, 20, 600); const w = x.measureText(label).width + 96, y = 962;
    x.save(); x.shadowColor = 'rgba(20,20,40,0.09)'; x.shadowBlur = 26; x.shadowOffsetY = 8; rr(x, 960 - w / 2, y - 27, w, 54, 27); x.fillStyle = 'rgba(255,255,255,0.94)'; x.fill(); x.restore();
    ICON(x, 'usercheck', 960 - w / 2 + 28, y - 12, 24, '#E3121E', 2.2);
    font(x, 20, 600); x.fillStyle = ink2; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(label, 960 - w / 2 + 66, y + 1);
    x.restore();
  }
  x.restore();
}
