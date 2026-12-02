// End card (English), after the reference the user sent: two kinetic lines swing through in soft motion blur, the second
// one squeezes into a point of light, the light becomes the mark, and the mark glides to the left while the name slides
// out from behind it. A clean lockup and the address stay until the fade. Timed to the closing voice-over (85.85 s).
import { E, clamp, lerp, prog, rr, font, sora, spaced, spacedWidth, ICON, logoImage } from './lib.js';

const CY = 540;                                      // middle of the frame
const TOP = 426, UY = TOP + 166, K = 0.78;           // final height of the lockup, of the address, and the address scale
const LINES = [
  { words: ['Verification,', 'reimagined.'], accent: 1, inn: -0.04, out: 0.66 },
  { words: ['Protect', 'your', 'server', 'today'], accent: 2, inn: 0.96, out: null },
];
const SIZE = 90;
const SQ = 1.92, DOT = 2.14, MARK = 2.32, ROLL = 2.66;          // seconds after c0: squeeze, light, mark, roll into the lockup

// the official art, halved step by step so the fine bevels stay clean when it is shown small
const MIPS = [];
function mark(x, cx, cy, h) {
  const img = logoImage(); if (!img) return;
  if (!MIPS.length) { let src = img; MIPS.push(img); while (src.height > 220) { const c = document.createElement('canvas'); c.width = Math.round(src.width / 2); c.height = Math.round(src.height / 2); const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height); MIPS.push(c); src = c; } }
  const m = x.getTransform(), want = h * Math.hypot(m.a, m.b), pick = [...MIPS].reverse().find(c => c.height >= want) || img, s = h / img.height;
  x.save(); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(pick, cx - 275 * s, cy - 313 * s, img.width * s, img.height * s); x.restore();
}

// soft red light drifting in the dark; it swells at every change
function aurora(x, t, c0, a) {
  const u = t - c0, swell = k => Math.exp(-Math.pow((u - k) / 0.22, 2));
  const boost = 1 + 0.9 * swell(0.86) + 1.5 * swell(DOT + 0.12) + 0.35 * swell(ROLL + 0.35);
  [[600 + 150 * Math.sin(u * 0.9), 640 + 90 * Math.cos(u * 0.7), 620, '190,12,30', 0.20],
   [1420 + 120 * Math.cos(u * 0.8 + 1), 250 + 80 * Math.sin(u * 1.1), 540, '255,40,48', 0.13],
   [980 + 260 * Math.sin(u * 0.55 + 2), 520, 760, '150,8,22', 0.13]].forEach(([cx, cy, r, rgb, al]) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r), k = Math.min(0.62, al * a * boost);
    g.addColorStop(0, `rgba(${rgb},${k})`); g.addColorStop(0.55, `rgba(${rgb},${k * 0.38})`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
  });
}

// a line of words that swings in from below and leaves upwards, each word on its own beat
function kinetic(x, t, c0, L, px) {
  sora(x, SIZE, 700);
  const sp = x.measureText(' ').width, ws = L.words.map(w => x.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  let wx = -tot / 2;
  const n = L.words.length, u = t - c0;
  const squeeze = L.out === null ? E.in(prog(u, SQ, SQ + 0.30)) : 0;
  L.words.forEach((w, i) => {
    const centre = wx + ws[i] / 2; wx += ws[i] + sp;
    const state = v => {                                        // where this word is at time v
      const lag = (n - 1 - i) * 0.032, a = E.outExpo(prog(v, L.inn + lag, L.inn + lag + 0.48));
      const b = L.out === null ? 0 : E.in(prog(v, L.out + lag, L.out + lag + 0.30));
      return { a, b, y: (1 - a) * 300 - b * 330, rot: -0.10 * (1 - a) - 0.09 * b };
    };
    const s = state(u), prev = state(u - 0.022);
    if (s.a <= 0.002 || s.b >= 0.998 || squeeze >= 0.985) return;
    const speed = Math.abs(s.y - prev.y), alpha = clamp(s.a * 1.3) * (1 - s.b) * (1 - Math.pow(squeeze, 4));
    const narrow = 1 - 0.62 * squeeze, cx = centre * narrow, tilt = s.rot * (1 - squeeze);
    x.save(); x.translate(960, CY); x.rotate(tilt);
    const blur = Math.min(18, speed * 0.34) + squeeze * 24 + (1 - s.a) * 5;
    if (blur > 0.2) x.filter = `blur(${(blur * px).toFixed(1)}px)`;
    x.translate(cx, s.y + (centre * s.rot * 0.35)); x.scale(narrow, 1 - 0.12 * squeeze);
    sora(x, SIZE, 700); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = i === L.accent ? '#FF2A35' : '#F7F5F6';
    x.globalAlpha = alpha; x.fillText(w, 0, 0);
    x.restore();
  });
}

export function drawEndCard(x, t, { c0, dur, px }) {
  if (t < c0 - 0.2) return;
  const u = t - c0;
  const on = E.inOut(prog(t, c0 - 0.1, c0 + 0.8));
  aurora(x, t, c0, on);

  const push = 1 + 0.030 * E.inOut(prog(u, ROLL + 0.4, dur - c0));
  x.save(); x.translate(960, 540); x.scale(push, push); x.translate(-960, -540);

  for (const L of LINES) kinetic(x, t, c0, L, px);

  // ---- the squeezed line becomes a point of light
  const grow = E.out(prog(u, SQ + 0.18, DOT + 0.14)), die = E.inOut(prog(u, MARK - 0.02, MARK + 0.30)), la = prog(u, SQ + 0.16, SQ + 0.28) * (1 - die);
  if (la > 0.004) {
    const w = lerp(430, 150, grow), h = lerp(58, 150, grow) * (1 + 0.10 * Math.sin(Math.PI * grow));
    x.save(); x.translate(960, CY); x.globalCompositeOperation = 'lighter';
    [[2.6, 0.30, '200,0,24'], [1.35, 0.75, '255,30,48'], [0.78, 1, '255,120,128']].forEach(([k, al, rgb]) => {
      x.save(); x.scale(w * k / 2, h * k / 2); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, `rgba(${rgb},${al * la})`); g.addColorStop(0.55, `rgba(${rgb},${al * la * 0.8})`); g.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore();
    });
    x.restore();
  }

  // ---- the mark comes out of the light, then rolls into place while the name slides out from behind it
  const born = E.outQuint(prog(u, MARK - 0.04, MARK + 0.40));
  if (born > 0.003) {
    const roll = E.inOut(prog(u, ROLL, ROLL + 0.68));
    const H0 = 214, H1 = 132, gap = 26, wsize = 94, y = lerp(CY, TOP, roll);
    sora(x, wsize, 700); const nexo = x.measureText('NexO').width, word = nexo + x.measureText('Auth2').width;
    const w1 = H1 * 552 / 640, total = w1 + gap + word, left = 960 - total / 2;
    const mh = lerp(H0, H1, roll) * lerp(0.55, 1, born), mx = lerp(960, left + w1 / 2, roll);

    // a calm red halo behind, then the mark itself, upright and untouched
    const seen = clamp(born * 1.5), halo = x.createRadialGradient(mx, y, mh * 0.25, mx, y, mh * 1.15);
    halo.addColorStop(0, `rgba(255,36,48,${0.30 * seen * lerp(1.5, 1, roll)})`); halo.addColorStop(1, 'rgba(255,36,48,0)');
    x.fillStyle = halo; x.fillRect(mx - mh * 1.2, y - mh * 1.2, mh * 2.4, mh * 2.4);

    // name: only visible to the right of the mark
    const nw = E.inOut(prog(u, ROLL + 0.10, ROLL + 0.74));
    if (nw > 0.003) {
      x.save(); x.beginPath(); x.rect(mx + mh * 0.30, y - 100, 1920, 200); x.clip();
      x.globalAlpha = clamp(nw * 1.15); const b = (1 - nw) * 15; if (b > 0.2) x.filter = `blur(${(b * px).toFixed(1)}px)`;
      sora(x, wsize, 700); x.textAlign = 'left'; x.textBaseline = 'middle'; const tx = left + w1 + gap - (1 - nw) * 176;
      x.fillStyle = '#F7F5F6'; x.fillText('NexO', tx, y + 3); x.fillStyle = '#F0141F'; x.fillText('Auth2', tx + nexo, y + 3); x.restore();
    }

    x.save(); x.globalAlpha = seen; const soft = (1 - born) * 26 + 3 * Math.pow(Math.sin(Math.PI * roll), 2); if (soft > 0.2) x.filter = `blur(${(soft * px).toFixed(1)}px)`;
    mark(x, mx, y, mh); x.restore();
  }

  x.save(); x.translate(960, UY); x.scale(K, K); x.translate(-960, -702); address(x, u, px * K); x.restore();
  x.restore();
}

// the address as the voice says it: a porcelain capsule opens from its centre, then Discord and the free plan below
function address(x, u, px) {
  const T0 = ROLL + 0.48, a = prog(u, T0, T0 + 0.20);
  if (a > 0.003) {
    const url = 'nexoauth2.com', open = E.outQuint(prog(u, T0, T0 + 0.60)), words = E.outQuint(prog(u, T0 + 0.14, T0 + 0.62));
    font(x, 42, 800); const tw = spacedWidth(x, url, 1.5), W = tw + 206, H = 96, y = 702, w = lerp(H, W, open), left = 960 - w / 2;
    x.save(); x.globalAlpha = a; x.translate(0, (1 - open) * 22);
    x.save(); x.shadowColor = 'rgba(255,40,52,0.46)'; x.shadowBlur = 54 * px; x.shadowOffsetY = 12 * px;
    const g = x.createLinearGradient(0, y - H / 2, 0, y + H / 2); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#ECECF1');
    rr(x, left, y - H / 2, w, H, H / 2); x.fillStyle = g; x.fill(); x.restore();
    x.save(); rr(x, left, y - H / 2, w, H, H / 2); x.clip();
    x.globalAlpha = a * words;
    ICON(x, 'globe', 960 - W / 2 + 34, y - 17, 34, '#E3121E', 2.1);
    font(x, 42, 800); x.fillStyle = '#16161A'; x.textBaseline = 'middle'; spaced(x, url, 960 - W / 2 + 86 + (1 - words) * 18, y + 1, 1.5);
    const sweep = prog(u, T0 + 0.72, T0 + 1.34);
    if (sweep > 0 && sweep < 1) { const sx = lerp(left - 140, left + w + 140, E.inOut(sweep)), l = x.createLinearGradient(sx - 90, y - 40, sx + 90, y + 40);
      l.addColorStop(0, 'rgba(255,70,80,0)'); l.addColorStop(0.5, `rgba(255,70,80,${0.22 * Math.sin(Math.PI * sweep)})`); l.addColorStop(1, 'rgba(255,70,80,0)'); x.fillStyle = l; x.fillRect(left, y - H / 2, w, H); }
    x.restore();
    const knob = E.outBack(prog(u, T0 + 0.26, T0 + 0.66), 1.8);        // the red button rides the right end
    if (knob > 0) {
      const kx = 960 + w / 2 - H / 2; x.save(); x.translate(kx, y); x.scale(knob, knob);
      const r = x.createLinearGradient(0, -33, 0, 33); r.addColorStop(0, '#FF414A'); r.addColorStop(1, '#D20E1A');
      x.beginPath(); x.arc(0, 0, 33, 0, 7); x.fillStyle = r; x.fill(); ICON(x, 'arrowupright', -15, -15, 30, '#FFFFFF', 2.6); x.restore();
    }
    x.restore();
  }

  font(x, 23, 700);
  const chips = [
    { icon: 'discord', label: 'discord.gg/nexoauth2', fill: 'rgba(88,101,242,0.96)', rim: 'rgba(255,255,255,0.22)', mark: '#FFFFFF' },
    { icon: 'sparkles', label: 'Free plan available', fill: 'rgba(255,255,255,0.075)', rim: 'rgba(255,255,255,0.20)', mark: '#FF6269' },
  ];
  const ws = chips.map(c => x.measureText(c.label).width + 96), gap = 20;
  let cx = 960 - (ws[0] + ws[1] + gap) / 2;
  chips.forEach((c, i) => {
    const p = E.outQuint(prog(u, T0 + 0.30 + i * 0.09, T0 + 0.76 + i * 0.09)), wd = ws[i];
    if (p > 0.003) {
      x.save(); x.globalAlpha = p; x.translate(cx, 840 + (1 - p) * 30); if (p < 0.98) x.filter = `blur(${((1 - p) * 9 * px).toFixed(1)}px)`;
      rr(x, 0, -30, wd, 60, 30); x.fillStyle = c.fill; x.fill(); x.strokeStyle = c.rim; x.lineWidth = 1.4; x.stroke();
      ICON(x, c.icon, 28, -14, 28, c.mark, 2.1);
      font(x, 23, 700); x.fillStyle = '#F5F5F7'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(c.label, 68, 1);
      x.restore();
    }
    cx += wd + gap;
  });
}
