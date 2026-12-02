// Credits (English): "Video edited by roniel227". One continuous move, in the language of the opening:
// a dot opens into a glass field, the username is typed key by key, Enter, and the field grows into his Discord profile
// while the typed name rises to become the headline. Then Add Friend is pressed. Timings (u = seconds after OUTRO) are
// shared with the sound effects.
import { E, clamp, lerp, prog, hash, rr, font, sora, txt, spaced, ICON } from './lib.js';
import { drawHandCursor } from './intro.js';

export const OUTRO = 91.25;                       // the end card starts leaving here
export const U = { dot: 0.30, open: 0.46, key0: 0.98, keyStep: 0.105, enter: 2.05, morph: 2.16, press: 3.95, done: 4.30 };
const NAME = 'roniel227';
const K = 0.72;                                   // size of the credits block
let AVATAR = null, BANNER = null, TAGICON = null;
export const setTagIcon = img => { TAGICON = img; };
export const setAvatar = img => { AVATAR = img; };
export const setBanner = img => { BANNER = img; };
const LAYER = document.createElement('canvas');
const spring = x => x <= 0 ? 0 : 1 - Math.exp(-8.5 * x) * (Math.cos(8 * x) + 1.0625 * Math.sin(8 * x));

// draws the end card, and once the credits begin lets it sink back out of focus as one picture
export function endCardWithExit(x, t, px, W, H, draw) {
  const out = E.inOut(prog(t, OUTRO, OUTRO + 0.46));
  if (out <= 0) { draw(x); return; }
  if (out >= 0.999) return;
  if (LAYER.width !== W || LAYER.height !== H) { LAYER.width = W; LAYER.height = H; }
  const c = LAYER.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.setTransform(px, 0, 0, px, 0, 0); c.save(); draw(c); c.restore();
  x.save(); x.globalAlpha = Math.pow(1 - out, 1.4); x.filter = `blur(${(26 * out * px).toFixed(1)}px)`;
  x.translate(960, 540); x.scale(1 - 0.22 * out, 1 - 0.22 * out); x.translate(-960, -540);
  x.drawImage(LAYER, 0, 0, 1920, 1080); x.restore();
}

export function drawOutro(x, t, px) {
  const u = t - OUTRO; if (u <= 0) return;
  const ease = (a, d = 0.55) => E.outQuint(prog(u, a, a + d));
  const blur = v => { if (v > 0.2) x.filter = `blur(${(v * px).toFixed(1)}px)`; };
  // a block arriving: rises a few pixels while it comes into focus
  const enter = (a, dy, draw, d = 0.55) => { const p = ease(a, d); if (p <= 0.003) return; x.save(); x.globalAlpha *= p; blur((1 - p) * 10); x.translate(0, (1 - p) * dy); draw(p); x.restore(); };

  // ---- the room: two slow lights, a breath when the field becomes the card
  const on = E.inOut(prog(u, 0.0, 0.9)), swell = Math.exp(-Math.pow((u - U.morph - 0.30) / 0.32, 2));
  [[560 + 120 * Math.sin(u * 0.55), 330 + 50 * Math.cos(u * 0.7), 700, '225,18,34', 0.15 + 0.13 * swell],
   [1400 + 100 * Math.cos(u * 0.5), 780 + 40 * Math.sin(u * 0.65), 660, '88,101,242', 0.12 + 0.07 * swell],
   [960, 640, 520, '255,255,255', 0.025 + 0.03 * swell]].forEach(([cx, cy, r, rgb, a]) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a * on})`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
  });

  // everything from here is drawn compact and centred, at the same visual weight as the rest of the video
  x.save(); x.translate(960, 540); x.scale(K, K); x.translate(-960, -553);

  const m = E.inOut(prog(u, U.morph, U.morph + 0.62)), grow = spring((u - U.morph - 0.13) * 1.1);
  const mn = E.outQuint(prog(u, U.morph - 0.04, U.morph + 0.34));          // the name leaves first, so the card never grows over it

  // ---- "VIDEO EDITED BY": sits over the field, then rides up with the name
  enter(U.open + 0.10, 20, () => {
    const y = lerp(424, 156, mn);
    font(x, 24, 800); const tag = 'VIDEO EDITED BY', tw = x.measureText(tag).width + [...tag].length * 6, w = tw + 46, l = 960 - w / 2;
    ICON(x, 'film', l, y - 15, 28, '#FF5A63', 2.1);
    font(x, 24, 800); x.fillStyle = '#E8E8EE'; x.textBaseline = 'middle'; spaced(x, tag, l + 46, y + 1, 6);
  });

  // ---- the shell: dot -> field -> profile card, one object the whole way
  const CX = 580, CY = 376, CW = 760, CH = 528;
  const pop = spring((u - U.dot) * 1.25), opened = spring(u - U.open), pressKey = u > U.enter && u < U.enter + 0.2 ? Math.sin((u - U.enter) / 0.2 * Math.PI) : 0;
  const fw = lerp(112, 700, opened) * (1 - 0.025 * pressKey), fh = 112 * (1 - 0.025 * pressKey);
  const sw = lerp(fw, CW, grow), sh = lerp(fh, CH, grow), mid = lerp(540, CY + CH / 2, m), sx = 960 - sw / 2, sy = mid - sh / 2, sr = lerp(fh / 2, 30, clamp(grow * 1.4));
  if (pop > 0.005) {
    x.save(); const ps = Math.min(pop, 1.08); x.translate(960, mid); x.scale(ps, ps); x.translate(-960, -mid);
    const keyFlash = u > U.key0 && u < U.key0 + NAME.length * U.keyStep ? Math.exp(-(((u - U.key0) % U.keyStep) * 22)) : 0;
    const glow = (1 - m) * (0.30 + 0.50 * pressKey + 0.22 * keyFlash);
    x.save(); x.shadowColor = glow > 0.02 ? `rgba(255,40,52,${glow})` : 'rgba(0,0,0,0.65)'; x.shadowBlur = (40 + 34 * m) * px; x.shadowOffsetY = (10 + 22 * m) * px;
    rr(x, sx, sy, sw, sh, sr); x.fillStyle = '#0D0D10'; x.fill(); x.restore();
    rr(x, sx + 0.75, sy + 0.75, sw - 1.5, sh - 1.5, sr - 0.75); x.strokeStyle = `rgba(255,255,255,${lerp(0.17, 0.12, m)})`; x.lineWidth = 1.5; x.stroke();

    // field contents: Discord mark, placeholder, Enter button
    const fa = clamp(prog(u, U.dot + 0.08, U.dot + 0.30)) * (1 - clamp((u - U.morph) * 9));
    if (fa > 0.01) {
      x.save(); rr(x, sx, sy, sw, sh, sr); x.clip(); x.globalAlpha = fa;
      ICON(x, 'discord', sx + 33, mid - 23, 46, '#7C88F8');
      const bk = ease(U.open + 0.18, 0.4);
      if (bk > 0.01) {
        const done = clamp((u - U.key0) / (U.keyStep * NAME.length)), kx = sx + sw - 56;
        x.save(); x.globalAlpha *= bk; x.translate(kx, mid); x.scale(1 - 0.14 * pressKey, 1 - 0.14 * pressKey);
        x.beginPath(); x.arc(0, 0, 38, 0, 7); x.fillStyle = `rgb(${Math.round(lerp(52, 227, done))},${Math.round(lerp(52, 18, done))},${Math.round(lerp(60, 30, done))})`; x.fill();
        ICON(x, 'arrow', -17, -17, 34, '#FFFFFF', 2.5); x.restore();
        if (u < U.key0) { x.save(); x.globalAlpha *= bk; txt(x, 'Add a friend', sx + 128, mid + 2, 34, '#6B6B75', 600); x.restore(); }
      }
      x.restore();
    }
    x.restore();
  }

  // ---- the name: typed into the field, then it lifts out of it and becomes the headline
  const typed = u < U.key0 ? 0 : Math.min(NAME.length, Math.floor((u - U.key0) / U.keyStep) + 1);
  if (typed > 0) {
    const size = lerp(58, 112, mn); sora(x, size, 800);
    const full = x.measureText(NAME).width, left = lerp(960 - 700 / 2 + 128, 960 - full / 2, mn), y = lerp(542, 262, mn);
    const red = clamp((mn - 0.35) * 2), tint = `rgb(${Math.round(lerp(247, 240, red))},${Math.round(lerp(245, 20, red))},${Math.round(lerp(246, 31, red))})`;
    x.save();
    for (let i = 0; i < typed; i++) {
      const p = ease(U.key0 + i * U.keyStep, 0.20);
      sora(x, size, 800); const off = x.measureText(NAME.slice(0, i)).width;
      x.save(); x.globalAlpha = clamp(0.25 + p * 1.4); blur((1 - p) * 7); sora(x, size, 800); x.textAlign = 'left'; x.textBaseline = 'middle';
      x.fillStyle = i < 6 ? '#F7F5F6' : tint; x.fillText(NAME[i], left + off, y + (1 - p) * 14); x.restore();
    }
    if (u < U.enter && (typed < NAME.length || Math.floor(u * 2.6) % 2 === 0)) { sora(x, size, 800); const cw = x.measureText(NAME.slice(0, typed)).width; x.fillStyle = '#FF2D38'; rr(x, left + cw + 6, y - 32, 4, 64, 2); x.fill(); }
    x.restore();
  }

  // ---- profile contents, one after another inside the grown shell
  const T = U.morph;
  const press = u > U.press && u < U.press + 0.24 ? Math.sin((u - U.press) / 0.24 * Math.PI) : 0;
  if (u > T + 0.12) {
    x.save(); rr(x, sx, sy, sw, sh, sr); x.clip();
    const BH = 172, bp = ease(T + 0.42, 0.65);
    if (bp > 0.003) {                                           // banner fades in and settles
      x.save(); x.globalAlpha *= bp;                           // whole banner fades up while it settles
      x.fillStyle = '#000000'; x.fillRect(CX, CY, CW, BH);
      const gl = x.createRadialGradient(960, CY + 80, 0, 960, CY + 80, 360); gl.addColorStop(0, 'rgba(255,255,255,0.11)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(CX, CY, CW, BH);
      if (BANNER) { const k = lerp(1.22, 1, ease(T + 0.42, 0.9)), w = 392 * k, h = w * BANNER.height / BANNER.width; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(BANNER, 968 - w / 2, CY + 74 - h / 2, w, h); }
      const gleam = prog(u, T + 0.95, T + 1.60);
      if (gleam > 0 && gleam < 1) { const X = lerp(CX - 200, CX + CW + 200, E.inOut(gleam)), g = x.createLinearGradient(X - 90, CY, X + 90, CY + 60); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${0.20 * Math.sin(Math.PI * gleam)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(CX, CY, CW, BH); }
      x.restore();
    }

    // avatar with the electric decoration
    const ax = CX + 118, ay = CY + 172, ap = spring((u - T - 0.54) * 1.15);
    if (ap > 0.005) {
      x.save(); x.translate(ax, ay); x.scale(ap, ap); x.translate(-ax, -ay);
      x.beginPath(); x.arc(ax, ay, 80, 0, 7); x.fillStyle = '#0D0D10'; x.fill();
      x.save(); x.beginPath(); x.arc(ax, ay, 64, 0, 7); x.clip(); x.fillStyle = '#10131B'; x.fillRect(ax - 64, ay - 64, 128, 128);
      if (AVATAR) { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(AVATAR, ax - 66, ay - 62, 132, 132); }
      x.restore();
      const draw = ease(T + 0.55, 0.6);
      x.save(); x.shadowColor = '#2F7BFF'; x.shadowBlur = 20 * px; x.strokeStyle = '#2E6CF0'; x.lineWidth = 6; x.beginPath(); x.arc(ax, ay, 71, -Math.PI / 2, -Math.PI / 2 + 6.2832 * draw); x.stroke();
      const beat = Math.floor(u * 12);
      for (let k = 0; k < 5; k++) {
        const from = k * 1.2566 + u * 1.5 + hash(beat + k * 9) * 0.4, span = (0.45 + hash(beat * 3 + k) * 0.4) * draw;
        x.beginPath();
        for (let i = 0; i <= 8; i++) { const an = from + span * i / 8, rad = 73 + (hash(beat * 7 + k * 31 + i) - 0.35) * (i % 8 ? 15 : 2); const X = ax + Math.cos(an) * rad, Y = ay + Math.sin(an) * rad; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }
        x.strokeStyle = k % 2 ? '#BFE2FF' : '#62A8FF'; x.lineWidth = 2.1; x.lineJoin = 'round'; x.stroke();
      }
      x.restore();
      x.beginPath(); x.arc(ax + 50, ay + 50, 21, 0, 7); x.fillStyle = '#0D0D10'; x.fill(); x.beginPath(); x.arc(ax + 50, ay + 50, 14.5, 0, 7); x.fillStyle = '#F23F43'; x.fill(); rr(x, ax + 41, ay + 47, 18, 6, 3); x.fillStyle = '#0D0D10'; x.fill();
      x.restore();
    }
    // status bubble
    const q = spring((u - T - 0.74) * 1.35);
    if (q > 0.01) {
      x.save(); x.translate(CX + 232, CY + 202); x.scale(q, q); x.fillStyle = '#222228';
      x.beginPath(); x.arc(-20, -8, 6, 0, 7); x.fill(); x.beginPath(); x.arc(-5, 4, 10, 0, 7); x.fill();
      font(x, 19, 600); const w = x.measureText('https://nexoauth2.com/').width + 44; rr(x, 0, -2, w, 50, 18); x.fill(); x.strokeStyle = 'rgba(255,255,255,0.10)'; x.lineWidth = 1.2; x.stroke();
      txt(x, 'https://nexoauth2.com/', 22, 24, 19, '#ECECEF', 600); x.restore();
    }
    enter(T + 0.56, 24, () => txt(x, '! RONIEL !57', CX + 48, CY + 292, 40, '#F7F5F6', 800, 'left', 'SORA'));
    enter(T + 0.64, 22, () => { const w = txt(x, 'roniel227  •  gg.mafiachinactr', CX + 48, CY + 332, 20, '#C9C9D1', 600); rr(x, CX + 62 + w, CY + 317, 82, 31, 9); x.fillStyle = '#222228'; x.fill(); if (TAGICON) { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(TAGICON, CX + 69 + w, CY + 320, 25, 25); } else ICON(x, 'sparkles', CX + 72 + w, CY + 323, 19, '#FF7AA8', 2.1); txt(x, 'MFC', CX + 98 + w, CY + 333, 16, '#ECECEF', 800); });
    const badge = spring((u - T - 0.84) * 1.3);
    if (badge > 0.01) {
      font(x, 17, 800); const tag = 'VIDEO EDITOR', tw = x.measureText(tag).width + 66, bx2 = CX + CW - 44 - tw;
      x.save(); x.translate(bx2 + tw / 2, CY + 291); x.scale(badge, badge); x.translate(-(bx2 + tw / 2), -(CY + 291));
      x.save(); x.shadowColor = 'rgba(255,30,45,0.55)'; x.shadowBlur = 22 * px; rr(x, bx2, CY + 270, tw, 42, 21); x.fillStyle = '#E3121E'; x.fill(); x.restore();
      ICON(x, 'film', bx2 + 17, CY + 280, 22, '#FFFFFF', 2.2); txt(x, tag, bx2 + 48, CY + 292, 17, '#FFFFFF', 800); x.restore();
    }
    ['https://mfcbio.vip/roniel227', 'https://nexoauth2.com/', 'https://mafiachinactr.com/'].forEach((l, i) => enter(T + 0.92 + i * 0.09, 14, () => {
      x.beginPath(); x.arc(CX + 54, CY + 370 + i * 24, 3, 0, 7); x.fillStyle = '#ECECEF'; x.fill(); txt(x, l, CX + 66, CY + 370 + i * 24, 18, '#4DA3FF', 700);
    }, 0.45));
    [['wand', 'Video editing'], ['sparkles', 'Motion graphics'], ['video', 'Promo videos']].forEach(([ic, label], i) => enter(T + 1.00 + i * 0.09, 14, () => {
      const X = CX + CW - 220, Y = CY + 356 + i * 25; ICON(x, ic, X + 22, Y + 5, 17, '#FF6A72', 2.1); txt(x, label, X + 48, Y + 14, 15.5, '#ECECEF', 700);
    }, 0.45));

    // Add Friend -> sending -> sent
    const wait = E.inOut(prog(u, U.press + 0.10, U.press + 0.22)) * (1 - E.inOut(prog(u, U.done - 0.06, U.done + 0.08))), sent = E.inOut(prog(u, U.done - 0.02, U.done + 0.26));
    enter(T + 0.78, 30, () => {
      const bx = CX + 44, by = CY + 446, bw = CW - 88, bh = 62;
      x.translate(960, by + bh / 2); x.scale(1 - 0.035 * press, 1 - 0.035 * press); x.translate(-960, -(by + bh / 2));
      x.save(); x.shadowColor = sent > 0.5 ? 'rgba(35,197,94,0.50)' : 'rgba(88,101,242,0.50)'; x.shadowBlur = 26 * px; x.shadowOffsetY = 7 * px;
      rr(x, bx, by, bw, bh, 16); x.fillStyle = `rgb(${Math.round(lerp(88, 28, sent))},${Math.round(lerp(101, 160, sent))},${Math.round(lerp(242, 82, sent))})`; x.fill(); x.restore();
      const rp = prog(u, U.press + 0.04, U.press + 0.52);
      if (rp > 0 && rp < 1) { x.save(); rr(x, bx, by, bw, bh, 16); x.clip(); x.beginPath(); x.arc(1090, by + 34, 560 * E.outQuint(rp), 0, 7); x.fillStyle = `rgba(255,255,255,${0.26 * (1 - rp)})`; x.fill(); x.restore(); }
      const label = (s2, icon, al, rise) => { if (al <= 0.01) return; x.save(); x.globalAlpha *= al; x.translate(0, rise); font(x, 23, 800); const w = x.measureText(s2).width, x0 = 960 - (w + 44) / 2; ICON(x, icon, x0, by + 17, 28, '#FFFFFF', 2.4); txt(x, s2, x0 + 44, by + bh / 2 + 1, 23, '#FFFFFF', 800); x.restore(); };
      label('Add Friend', 'userplus', 1 - clamp(Math.max(wait, sent) * 2), -14 * Math.max(wait, sent));
      if (wait > 0.01) { x.save(); x.globalAlpha *= wait; x.beginPath(); x.arc(960, by + bh / 2, 13, u * 11, u * 11 + 4.4); x.strokeStyle = '#FFFFFF'; x.lineWidth = 3.4; x.lineCap = 'round'; x.stroke(); x.restore(); }
      label('Friend request sent', 'check', clamp(sent * 2 - 0.6), 14 * (1 - sent));
    }, 0.6);
    x.restore();
  }

  // ---- how to find him
  enter(T + 1.22, 18, () => {
    const p1 = 'Video editor on Discord  ›  '; font(x, 24, 600); const w1 = x.measureText(p1).width; font(x, 24, 800); const w2 = x.measureText(NAME).width, x0 = 960 - (w1 + w2) / 2;
    x.textBaseline = 'middle'; x.textAlign = 'left'; font(x, 24, 600); x.fillStyle = '#A1A1AA'; x.fillText(p1, x0, 950); font(x, 24, 800); x.fillStyle = '#FFFFFF'; x.fillText(NAME, x0 + w1, 950);
  });

  // ---- the hand
  const come = E.inOut(prog(u, U.press - 0.74, U.press - 0.02)), go = E.inOut(prog(u, U.done + 0.34, U.done + 0.92)), ha = prog(u, U.press - 0.74, U.press - 0.52) * (1 - go);
  if (ha > 0.01) drawHandCursor(x, lerp(1600, 1090, come) + 140 * go, lerp(1040, 852, come) + 130 * go, press, ha);
  x.restore();
}
