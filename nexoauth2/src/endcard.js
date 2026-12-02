// End card (English), after the reference the user sent: two kinetic lines swing through in soft motion blur, the second
// one squeezes into a point of light, the light becomes the mark, and the mark rolls to the left while the name slides
// out from behind it. A clean lockup and the address stay until the fade. Timed to the closing voice-over (85.85 s).
import { E, clamp, lerp, prog, font, sora, spaced, logo } from './lib.js';

const CY = 510;
const LINES = [
  { words: ['Verification,', 'reimagined.'], accent: 1, inn: -0.04, out: 0.66 },
  { words: ['Protect', 'your', 'server', 'today'], accent: 2, inn: 0.96, out: null },
];
const SIZE = 90;
const SQ = 1.92, DOT = 2.14, MARK = 2.32, ROLL = 2.66;          // seconds after c0: squeeze, light, mark, roll into the lockup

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

export function drawEndCard(x, t, { c0, dur, px, ink, ink2, lit }) {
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
    const H0 = 250, H1 = 178, gap = 36, wsize = 124;
    sora(x, wsize, 700); const nexo = x.measureText('NexO').width, word = nexo + x.measureText('Auth2').width;
    const w1 = H1 * 552 / 640, total = w1 + gap + word, left = 960 - total / 2;
    const mh = lerp(H0, H1, roll) * lerp(0.55, 1, born), mx = lerp(960, left + w1 / 2, roll), ang = -Math.PI / 2 * (1 - E.inOut(prog(u, ROLL - 0.12, ROLL + 0.72)));

    // name: only visible to the right of the mark
    const nw = E.inOut(prog(u, ROLL + 0.10, ROLL + 0.74));
    if (nw > 0.003) {
      x.save(); x.beginPath(); x.rect(mx + mh * 0.30, CY - 130, 1920, 260); x.clip();
      x.globalAlpha = clamp(nw * 1.15); const b = (1 - nw) * 15; if (b > 0.2) x.filter = `blur(${(b * px).toFixed(1)}px)`;
      sora(x, wsize, 700); x.textAlign = 'left'; x.textBaseline = 'middle'; const tx = left + w1 + gap - (1 - nw) * 230;
      x.fillStyle = '#F7F5F6'; x.fillText('NexO', tx, CY + 4); x.fillStyle = '#F0141F'; x.fillText('Auth2', tx + nexo, CY + 4); x.restore();
    }

    const shine = prog(u, ROLL + 0.85, ROLL + 1.75), s2 = prog(u, ROLL + 2.1, ROLL + 2.9);
    lit(x, c => {
      c.globalAlpha = clamp(born * 1.5); const b = (1 - born) * 26 + 7 * Math.sin(Math.PI * roll); if (b > 0.2) c.filter = `blur(${(b * px).toFixed(1)}px)`;
      c.translate(mx, CY); c.rotate(ang); c.translate(-mx, -CY);
      logo(c, mx, CY, mh, { shine: shine > 0 && shine < 1 ? shine : s2, glow: born * lerp(1.25, 0.8, roll) });
    }, 0.28 + 0.8 * (1 - born), 28);
  }

  // ---- the address, as the voice says it
  const a = E.outQuint(prog(u, ROLL + 0.62, ROLL + 1.12));
  if (a > 0.003) {
    x.save(); x.globalAlpha = a; x.translate(0, (1 - a) * 26); if (a < 0.98) x.filter = `blur(${((1 - a) * 10 * px).toFixed(1)}px)`;
    font(x, 36, 800); x.fillStyle = ink; x.textBaseline = 'middle'; spaced(x, 'nexoauth2.com', 960, 686, 3, 'center'); x.restore();
  }
  const f = E.outQuint(prog(u, ROLL + 0.82, ROLL + 1.32));
  if (f > 0.003) { x.save(); x.globalAlpha = f; x.translate(0, (1 - f) * 20); font(x, 22, 600); x.fillStyle = ink2; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Free plan available  ·  discord.gg/nexoauth2', 960, 740); x.restore(); }
  x.restore();
}
