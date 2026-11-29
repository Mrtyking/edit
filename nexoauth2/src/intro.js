// Premium Cinema Intro (0.00s – 5.42s) — Inspired by @stepan.straufvfx:
//   1. Pure OLED black (#000000) + sweeping HDR crimson eclipse crescent rings that wipe-reveal [Emblem] NexOAuth2
//   2. Left-to-right vaporization of [Emblem] NexOAuth2 into 7 blazing HDR golden-crimson comet orbs ("bolitas")
//   3. 3D swirling volumetric fiery comet ribbons while the dark frosted-glass prompt card + velvet crimson silk horizon rise
//   4. Each comet orb dives onto its exact word inside the glass prompt box, igniting "I need secure verification for my Discord."
//   5. [Emblem] "Good evening, Alex" + capability pills + 3D macro push-in to the Shield selector & glowing [↑] trigger → BAM!
import * as THREE from 'three';
import { C, E, clamp, lerp, prog, hash, rr, rgba, font, sora, mono, txt, ICON, logo } from './lib.js';
import { cursor } from './ui.js';
import { TL } from './timeline.js';

export const IW = 1920, IH = 1080;

// Exact sub-timings inside 0.00s .. 5.42s (TL.intro.bam = 5.42)
export const IT = {
  emblemIn: [0.10, 0.52],
  wipe: [0.30, 0.94],        // crimson eclipse ring sweeps left → right revealing "NexOAuth2"
  holdEnd: 1.66,             // lockup begins peeling left-to-right into 7 blazing comet orbs
  peelEnd: 2.06,
  boxRise: [2.24, 2.86],     // dark-glass prompt box & bottom crimson silk aurora rise
  greet: [3.18, 3.72],       // [Emblem] "Good evening, Alex" wipes in above prompt box
  pills: 3.34,               // 4 capability pills stagger in below prompt box
  menuOpen: [3.92, 4.24],    // floating dark-glass Shield tier popover unfolds during 3D camera push-in
  menuPick: 4.58,            // selects "Ultra Shield 2.0"
  menuClose: [4.74, 4.96],   // popover closes cleanly
  sendClick: 5.08,           // cursor clicks glowing [↑] button → crimson shockwave → 5.42 BAM
  bam: 5.42,
};

// Layout of [Emblem] NexOAuth2 on the 1920×1080 lockup panel
const LK = { cy: 520, logoH: 118, fontSize: 98, gap: 30 };

// Layout of the Dark Frosted-Glass Prompt Card on the 1920×1080 prompt panel
const BOX = { x: 470, y: 462, w: 980, h: 184, r: 24 };
const WORDS = ['I', 'need', 'secure', 'verification', 'for', 'my', 'Discord.'];

// Cached exact pixel positions of lockup chunks & prompt words (populated once fonts are ready)
let LAYOUT = null;
function ensureLayout(ctx) {
  if (LAYOUT) return LAYOUT;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  // 1. Measure lockup chunks: [Emblem, "Ne", "xO", "Au", "th", "2"]
  sora(ctx, LK.fontSize, 700);
  const fullWord = 'NexOAuth2';
  const ww = ctx.measureText(fullWord).width;
  const lw = LK.logoH * (552 / 640);
  const totalW = lw + LK.gap + ww;
  const left = 960 - totalW / 2;
  const textX = left + lw + LK.gap;
  const slices = ['Ne', 'xO', 'Au', 'th', '2'];
  const origins = [
    { x: left + lw * 0.5, y: LK.cy }, // 0: Emblem center
  ];
  let acc = '';
  for (const sl of slices) {
    const x0 = textX + ctx.measureText(acc).width;
    const w = ctx.measureText(sl).width;
    origins.push({ x: x0 + w * 0.5, y: LK.cy });
    acc += sl;
  }
  // 7th harmonic core spark right at the tail of "Auth2"
  origins.push({ x: textX + ww - 12, y: LK.cy });

  // 2. Measure exact word centers inside BOX
  font(ctx, 27, 600);
  const sp = ctx.measureText(' ').width;
  let wx = BOX.x + 34;
  const wy = BOX.y + 52;
  const wordBoxes = WORDS.map((w, idx) => {
    const width = ctx.measureText(w).width;
    const item = { word: w, x: wx, cx: wx + width * 0.5, y: wy, w: width, idx };
    wx += width + sp;
    return item;
  });

  // Map each of the 7 comets (launched left-to-right from lockup) to a dynamic non-sequential word target
  // matching @stepan.straufvfx ("I" -> "secure" -> "Discord." -> "need" -> "verification" -> "for" -> "my")
  const targetOrder = [0, 2, 6, 1, 3, 4, 5];
  const comets = origins.map((orig, ci) => {
    const wIdx = targetOrder[ci];
    const wb = wordBoxes[wIdx];
    const t0 = 1.66 + ci * 0.062;
    const t1 = 2.74 + ci * 0.086;
    return { ci, orig, target: { x: wb.cx, y: wb.y }, wIdx, t0, t1 };
  });

  // Lookup impact time per word index
  const wordImpact = new Array(WORDS.length).fill(2.9);
  for (const c of comets) wordImpact[c.wIdx] = c.t1;

  LAYOUT = { left, lw, textX, ww, right: textX + ww, wordBoxes, comets, wordImpact };
  return LAYOUT;
}

// ============================================================================
// 1. LOCKUP PANEL (0.08s – 2.18s): [Emblem] NexOAuth2 with Eclipse Wipe & Comet Peel
// ============================================================================
let LK_BUF = null;
export function drawLockupPanel(ctx, t) {
  if (t < 0.08 || t > IT.peelEnd + 0.16) return;
  const L = ensureLayout(ctx);

  // Synced with the sweeping right crimson eclipse arc (xEdge moves from -0.32 to +0.42 over 0.16s..0.96s)
  const sweep = E.inOut(prog(t, 0.16, 0.96));
  const wipeX = lerp(960 - 0.34 * 1080, 960 + 0.44 * 1080, sweep);

  // Smooth left-to-right comet peel front (1.66s .. 2.06s)
  const pp = prog(t, IT.holdEnd, IT.peelEnd);
  const peelX = pp <= 0 ? -400 : lerp(L.left - 55, L.right + 85, E.inOut(pp));
  if (wipeX <= peelX - 40) return;

  if (!LK_BUF) {
    LK_BUF = document.createElement('canvas');
    LK_BUF.width = IW;
    LK_BUF.height = IH;
  }
  const b = LK_BUF.getContext('2d');
  b.setTransform(1, 0, 0, 1, 0, 0);
  b.clearRect(0, 0, IW, IH);

  const emIn = E.outQuint(prog(t, 0.12, 0.56));
  const shine = prog(t, 0.88, 1.58);
  const settle = lerp(0.96, 1.0, emIn);

  b.save();
  b.translate(960, LK.cy);
  b.scale(settle, settle);
  b.translate(-960, -LK.cy);

  logo(b, L.left + L.lw * 0.5, LK.cy, LK.logoH, {
    glow: 0.95 * emIn,
    shine: shine > 0 && shine < 1 ? shine : -1,
    alpha: clamp(emIn * 1.4),
  });

  sora(b, LK.fontSize, 700);
  b.textBaseline = 'middle';
  b.textAlign = 'left';
  const nexoW = b.measureText('NexO').width;

  const gWhite = b.createLinearGradient(0, LK.cy - 48, 0, LK.cy + 48);
  gWhite.addColorStop(0, '#FFFFFF');
  gWhite.addColorStop(1, '#DFDCE0');
  b.fillStyle = gWhite;
  b.fillText('NexO', L.textX, LK.cy + 3);

  const gRed = b.createLinearGradient(0, LK.cy - 48, 0, LK.cy + 48);
  gRed.addColorStop(0, '#FF4D54');
  gRed.addColorStop(1, '#E01522');
  b.fillStyle = gRed;
  b.fillText('Auth2', L.textX + nexoW, LK.cy + 3);
  b.restore();

  // Feathered soft-alpha mask on BOTH edges (eclipse reveal on right, comet peel on left — zero hard vertical line!)
  b.globalCompositeOperation = 'destination-in';
  const maskG = b.createLinearGradient(0, 0, IW, 0);
  const p0 = clamp((peelX - 24) / IW), p1 = clamp((peelX + 42) / IW);
  const w0 = clamp((wipeX - 58) / IW), w1 = clamp((wipeX + 22) / IW);
  if (pp > 0.001) {
    maskG.addColorStop(0, 'rgba(0,0,0,0)');
    maskG.addColorStop(p0, 'rgba(0,0,0,0)');
    maskG.addColorStop(Math.max(p0 + 0.001, Math.min(p1, w0)), 'rgba(0,0,0,1)');
  } else {
    maskG.addColorStop(0, 'rgba(0,0,0,1)');
  }
  maskG.addColorStop(Math.max(p1 + 0.002, w0), 'rgba(0,0,0,1)');
  maskG.addColorStop(Math.max(p1 + 0.003, w1), 'rgba(0,0,0,0)');
  maskG.addColorStop(1, 'rgba(0,0,0,0)');
  b.fillStyle = maskG;
  b.fillRect(0, 0, IW, IH);
  b.globalCompositeOperation = 'source-over';

  ctx.drawImage(LK_BUF, 0, 0);

  // Soft crimson optical flare riding along the eclipse reveal front
  if (sweep > 0.02 && sweep < 0.98) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const k = Math.sin(sweep * Math.PI);
    const rg = ctx.createRadialGradient(wipeX - 18, LK.cy, 0, wipeX - 18, LK.cy, 110);
    rg.addColorStop(0, `rgba(255, 150, 125, ${0.42 * k})`);
    rg.addColorStop(0.45, `rgba(255, 36, 46, ${0.26 * k})`);
    rg.addColorStop(1, 'rgba(255, 20, 30, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(wipeX - 130, LK.cy - 110, 220, 220);
    ctx.restore();
  }
}

// ============================================================================
// 2. DARK FROSTED-GLASS PROMPT PANEL (2.22s – 5.42s)
// ============================================================================
const PILLS = [
  ['shieldcheck', 'OAuth2 Verify'],
  ['radar', 'Anti-VPN & Alt'],
  ['wand', 'Page Builder'],
  ['users', 'Member Recovery'],
];
const TIERS = [
  ['Ultra Shield 2.0', 'Full OAuth2, VPN/Alt block & member recovery'],
  ['Standard Verify', 'Instant OAuth2 role assignment & logs'],
  ['Silent Audit', 'Background risk scoring with zero friction'],
];

// Selector & Send button rects (on the 1920×1080 prompt panel)
const SEND_BTN = [BOX.x + BOX.w - 62, BOX.y + BOX.h - 60, 44, 44];
const SEL_BTN = [BOX.x + BOX.w - 246, BOX.y + BOX.h - 56, 172, 36];
const MENU_RECT = { x: BOX.x + BOX.w - 376, y: BOX.y - 166, w: 358, h: 224 };

const INTRO_CURSOR = [
  [3.78, 1340, 740],
  [3.94, SEL_BTN[0] + 100, SEL_BTN[1] + 18, true, 0.34],
  [IT.menuPick, MENU_RECT.x + 210, MENU_RECT.y + 44, true, 0.42],
  [IT.sendClick, SEND_BTN[0] + 22, SEND_BTN[1] + 22, true, 0.36],
  [5.40, SEND_BTN[0] + 22, SEND_BTN[1] + 22],
];

export function drawPromptPanel(ctx, t) {
  if (t < IT.boxRise[0] - 0.05 || t > IT.bam + 0.1) return;
  const L = ensureLayout(ctx);
  const boxIn = E.outQuint(prog(t, IT.boxRise[0], IT.boxRise[1]));

  // ---- A. Greeting Header above the prompt box: [Emblem] "Good evening, Alex"
  if (t >= IT.greet[0]) {
    const gp = E.outQuint(prog(t, IT.greet[0], IT.greet[1]));
    const gy = BOX.y - 68;
    sora(ctx, 44, 600);
    const gStr1 = 'Good evening, ', gStr2 = 'Alex';
    const w1 = ctx.measureText(gStr1).width, w2 = ctx.measureText(gStr2).width;
    const markH = 46, markW = markH * (552 / 640), gap = 18;
    const tot = markW + gap + w1 + w2;
    const gx0 = 960 - tot / 2;
    const wipeW = (tot + 80) * E.inOut(prog(t, IT.greet[0], IT.greet[1]));

    ctx.save();
    ctx.beginPath();
    ctx.rect(gx0 - 30, gy - 50, wipeW, 100);
    ctx.clip();
    ctx.globalAlpha = clamp(gp * 1.4);
    ctx.translate(0, (1 - gp) * 10);

    logo(ctx, gx0 + markW * 0.5, gy, markH, { glow: 0.75 });
    sora(ctx, 44, 600);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F4F1F2';
    ctx.fillText(gStr1, gx0 + markW + gap, gy + 2);
    const ag = ctx.createLinearGradient(0, gy - 22, 0, gy + 22);
    ag.addColorStop(0, '#FFFFFF');
    ag.addColorStop(1, '#FF9E9E');
    ctx.fillStyle = ag;
    ctx.fillText(gStr2, gx0 + markW + gap + w1, gy + 2);
    ctx.restore();
  }

  // ---- B. Sleek Dark Frosted-Glass Prompt Container
  ctx.save();
  ctx.globalAlpha = clamp(boxIn * 1.35);

  // Soft crimson bottom reflection shadow from the horizon aurora
  ctx.save();
  ctx.shadowColor = 'rgba(255, 24, 38, 0.28)';
  ctx.shadowBlur = 54;
  ctx.shadowOffsetY = 14;
  rr(ctx, BOX.x, BOX.y, BOX.w, BOX.h, BOX.r);
  ctx.fillStyle = 'rgba(15, 13, 16, 0.92)';
  ctx.fill();
  ctx.restore();

  // Frosted obsidian body gradient
  const bg = ctx.createLinearGradient(BOX.x, BOX.y, BOX.x, BOX.y + BOX.h);
  bg.addColorStop(0, 'rgba(26, 24, 28, 0.92)');
  bg.addColorStop(0.65, 'rgba(16, 14, 17, 0.94)');
  bg.addColorStop(1, 'rgba(28, 12, 15, 0.95)');
  rr(ctx, BOX.x, BOX.y, BOX.w, BOX.h, BOX.r);
  ctx.fillStyle = bg;
  ctx.fill();

  // Specular 1.25px directional glass border (cool top rim, warm crimson bottom rim)
  const rim = ctx.createLinearGradient(BOX.x, BOX.y, BOX.x + BOX.w * 0.4, BOX.y + BOX.h);
  rim.addColorStop(0, 'rgba(255, 255, 255, 0.20)');
  rim.addColorStop(0.5, 'rgba(255, 255, 255, 0.08)');
  rim.addColorStop(1, 'rgba(255, 68, 76, 0.34)');
  rr(ctx, BOX.x + 0.6, BOX.y + 0.6, BOX.w - 1.2, BOX.h - 1.2, BOX.r - 0.5);
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // ---- C. Words formed inside the box as each blazing comet orb impacts!
  L.wordBoxes.forEach((wb, i) => {
    const ti = L.wordImpact[i];
    if (t < ti - 0.01) return;
    const p = prog(t, ti, ti + 0.34);
    const ep = E.outQuint(p);
    const heat = Math.exp(-(t - ti) * 6.5); // 1.0 on impact → cools smoothly to 0
    const isAccent = wb.word === 'secure';

    ctx.save();
    ctx.globalAlpha *= clamp(p * 3.2);
    if (p < 0.85) ctx.filter = `blur(${((1 - ep) * 5.5).toFixed(1)}px)`;
    const sc = lerp(1.14, 1.0, ep);
    ctx.translate(wb.cx, wb.y);
    ctx.scale(sc, sc);
    ctx.translate(-wb.cx, -wb.y);

    font(ctx, 27, 600);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    if (heat > 0.04) {
      ctx.save();
      ctx.shadowColor = `rgba(255, 120, 40, ${0.85 * heat})`;
      ctx.shadowBlur = 22 * heat;
      ctx.fillStyle = heat > 0.55 ? '#FFF3D1' : '#FF944D';
      ctx.fillText(wb.word, wb.x, wb.y);
      ctx.restore();
    }

    ctx.globalAlpha *= clamp(1 - heat * 0.55);
    if (isAccent) {
      const wg = ctx.createLinearGradient(0, wb.y - 14, 0, wb.y + 14);
      wg.addColorStop(0, '#FF6E74');
      wg.addColorStop(1, '#FF2E38');
      ctx.fillStyle = wg;
    } else {
      ctx.fillStyle = '#F5F4F6';
    }
    ctx.fillText(wb.word, wb.x, wb.y);
    ctx.restore();
  });

  // Subtle blinking crimson caret after the last word once all comets have landed
  if (t >= 3.30 && t < IT.sendClick + 0.05) {
    const lastW = L.wordBoxes[L.wordBoxes.length - 1];
    if (Math.floor((t - 3.30) / 0.42) % 2 === 0) {
      ctx.fillStyle = '#FF3B42';
      ctx.fillRect(lastW.x + lastW.w + 6, lastW.y - 15, 2.4, 30);
    }
  }

  // ---- D. Bottom Toolbar inside Prompt Box (+ icon, workspace tag, Shield selector, glowing [↑] button)
  const tbA = E.outQuint(prog(t, 3.22, 3.68));
  if (tbA > 0) {
    ctx.save();
    ctx.globalAlpha *= tbA;
    const by = BOX.y + BOX.h - 38;

    // Left '+' button + subtle server pill
    ICON(ctx, 'plus', BOX.x + 30, by - 11, 22, 'rgba(244,242,243,0.58)', 2.1);
    rr(ctx, BOX.x + 66, by - 15, 168, 30, 9);
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ICON(ctx, 'discord', BOX.x + 78, by - 8, 15, '#9A9AA4');
    mono(ctx, 12.5, 600);
    ctx.fillStyle = '#B8B8C2';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('nova-arcade', BOX.x + 101, by + 0.5);

    // Right: Shield Tier Selector
    const upgraded = t >= IT.menuPick;
    const selLabel = upgraded ? 'Ultra Shield 2.0' : 'Shield 1.6';
    const selHot = t >= 3.88 && t < IT.menuClose[1];
    rr(ctx, ...SEL_BTN, 10);
    ctx.fillStyle = selHot ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.025)';
    ctx.fill();
    if (upgraded) {
      ctx.strokeStyle = 'rgba(255, 82, 88, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    font(ctx, 15.5, upgraded ? 700 : 600);
    ctx.fillStyle = upgraded ? '#FF7A7E' : '#C8C8D0';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(selLabel, SEL_BTN[0] + SEL_BTN[2] - 28, SEL_BTN[1] + 18.5);
    ICON(ctx, 'chevD', SEL_BTN[0] + SEL_BTN[2] - 21, SEL_BTN[1] + 12, 13, upgraded ? '#FF7A7E' : '#9A9AA3', 2.2);

    // Rightmost: Glowing Crimson/Terracotta [↑] Send Button
    const [sx, sy, sw, sh] = SEND_BTN;
    const prs = t >= IT.sendClick && t < IT.sendClick + 0.22 ? Math.sin(((t - IT.sendClick) / 0.22) * Math.PI) : 0;
    const fired = prog(t, IT.sendClick, IT.bam);
    ctx.save();
    ctx.translate(sx + sw / 2, sy + sh / 2);
    ctx.scale(1 - 0.09 * prs, 1 - 0.09 * prs);
    ctx.translate(-(sx + sw / 2), -(sy + sh / 2));

    ctx.save();
    ctx.shadowColor = `rgba(255, 52, 42, ${0.45 + 0.45 * fired})`;
    ctx.shadowBlur = 20 + 26 * fired;
    rr(ctx, sx, sy, sw, sh, 11);
    const sg = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
    sg.addColorStop(0, upgraded ? '#FF473D' : '#D94838');
    sg.addColorStop(1, upgraded ? '#C81422' : '#9E241C');
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.restore();

    rr(ctx, sx + 0.6, sy + 0.6, sw - 1.2, sh - 1.2, 10.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Crisp upward arrow ↑
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const ax = sx + sw / 2, ay = sy + sh / 2;
    ctx.beginPath();
    ctx.moveTo(ax, ay + 8);
    ctx.lineTo(ax, ay - 8);
    ctx.moveTo(ax - 6.5, ay - 2);
    ctx.lineTo(ax, ay - 8.5);
    ctx.lineTo(ax + 6.5, ay - 2);
    ctx.stroke();
    ctx.restore();

    // Expanding crimson ring pulse on [↑] click!
    if (fired > 0) {
      ctx.save();
      const rp = E.outExpo(fired);
      ctx.beginPath();
      ctx.arc(sx + sw / 2, sy + sh / 2, 22 + 190 * rp, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 95, 85, ${(1 - rp) * 0.85})`;
      ctx.lineWidth = 3 * (1 - rp) + 0.8;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }
  ctx.restore();

  // ---- E. 4 Sleek Capability Pills underneath the Prompt Box
  if (t >= IT.pills) {
    font(ctx, 15, 600);
    const pillWidths = PILLS.map(([, lbl]) => ctx.measureText(lbl).width + 52);
    const gap = 12;
    const totW = pillWidths.reduce((a, b) => a + b, 0) + gap * (PILLS.length - 1);
    let px = 960 - totW / 2;
    const py = BOX.y + BOX.h + 24;

    PILLS.forEach(([ic, lbl], i) => {
      const p = E.outQuint(prog(t, IT.pills + i * 0.065, IT.pills + 0.42 + i * 0.065));
      const w = pillWidths[i];
      if (p > 0) {
        ctx.save();
        ctx.globalAlpha = p;
        ctx.translate(0, (1 - p) * 12);
        rr(ctx, px, py, w, 38, 11);
        ctx.fillStyle = 'rgba(18, 15, 18, 0.78)';
        ctx.fill();
        rr(ctx, px + 0.5, py + 0.5, w - 1, 37, 10.5);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ICON(ctx, ic, px + 14, py + 10, 17, '#FF686E', 2);
        txt(ctx, lbl, px + 38, py + 19.5, 14.5, '#E4E2E6', 600);
        ctx.restore();
      }
      px += w + gap;
    });
  }

  // ---- F. Floating Frosted-Glass Shield Tier Selector Popover (3.92s – 4.96s, during 3D macro push-in!)
  const mOpen = E.outBack(prog(t, IT.menuOpen[0], IT.menuOpen[1]), 1.25);
  const mClose = E.inOut(prog(t, IT.menuClose[0], IT.menuClose[1]));
  const mVis = clamp(mOpen * 1.3) * (1 - mClose);
  if (mVis > 0.01) {
    const M = MENU_RECT;
    ctx.save();
    ctx.globalAlpha = mVis;
    const sc = lerp(0.92, 1.0, mOpen) - 0.04 * mClose;
    ctx.translate(M.x + M.w * 0.7, M.y + M.h);
    ctx.scale(sc, sc);
    ctx.translate(-(M.x + M.w * 0.7), -(M.y + M.h));

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 16;
    rr(ctx, M.x, M.y, M.w, M.h, 18);
    ctx.fillStyle = 'rgba(20, 18, 22, 0.96)';
    ctx.fill();
    ctx.restore();

    rr(ctx, M.x + 0.6, M.y + 0.6, M.w - 1.2, M.h - 1.2, 17.5);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const picked = t >= IT.menuPick ? 0 : 1;
    const hoverIdx = t >= 4.28 && t < IT.menuPick ? 0 : -1;

    TIERS.forEach(([title, sub], idx) => {
      const ry = M.y + 12 + idx * 68;
      const isSel = idx === picked;
      const isHov = idx === hoverIdx || (idx === 0 && t >= IT.menuPick);
      if (isHov) {
        rr(ctx, M.x + 10, ry, M.w - 20, 62, 12);
        ctx.fillStyle = idx === 0 && t >= IT.menuPick ? 'rgba(255, 52, 60, 0.15)' : 'rgba(255, 255, 255, 0.065)';
        ctx.fill();
      }
      font(ctx, 17, 700);
      ctx.fillStyle = idx === 0 && t >= IT.menuPick ? '#FFFFFF' : '#F0EEF2';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, M.x + 24, ry + 22);

      font(ctx, 12.5, 500);
      ctx.fillStyle = '#9A98A2';
      ctx.fillText(sub, M.x + 24, ry + 44);

      if (isSel) {
        ICON(ctx, 'check', M.x + M.w - 40, ry + 22, 19, idx === 0 ? '#FF5A60' : '#D4D4D8', 2.5);
      }
    });
    ctx.restore();
  }

  // Crisp cursor for the macro push-in interaction
  cursor(ctx, t, INTRO_CURSOR);
}

// ============================================================================
// 3. HDR WEBGL SHADER BACKDROP + 3D VOLUMETRIC COMET ORBS & RIBBONS
// ============================================================================
export function createIntroRig(scene, lockupP, promptP) {
  // Fullscreen pass rendered into HalfFloat HDR rtScene:
  // - Pure #000000 OLED black sky
  // - Concentric sweeping HDR crimson eclipse crescent arcs (0.05s – 2.35s)
  // - Undulating deep-crimson velvet silk horizon aurora (2.25s – 5.42s)
  const bgMat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1920, 1080) },
      uAlpha: { value: 1 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      precision highp float;
      uniform float uTime, uAlpha;
      uniform vec2 uRes;
      varying vec2 vUv;

      float sat(float x){ return clamp(x, 0.0, 1.0); }
      float easeOut(float x){ x = sat(x); return 1.0 - pow(1.0 - x, 3.0); }
      float easeInOut(float x){ x = sat(x); return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0)*0.5; }

      // Crescent eclipse ring helper: razor-sharp HDR core + multi-octave optical crimson corona
      vec3 eclipseArc(vec2 p, vec2 c, float r, float targetAng, float spread, float intensity) {
        vec2 q = p - c;
        float d = abs(length(q) - r);
        float a = atan(q.y, q.x);
        float da = abs(atan(sin(a - targetAng), cos(a - targetAng)));
        float mask = pow(sat(1.0 - da / spread), 1.85);
        float core = exp(-d * 185.0) * 2.55;
        float mid  = exp(-d * 36.0)  * 0.85;
        float halo = exp(-d * 8.5)   * 0.32;
        vec3 col = core * vec3(1.0, 0.22, 0.16)
                 + mid  * vec3(0.95, 0.045, 0.055)
                 + halo * vec3(0.72, 0.012, 0.025);
        return col * mask * intensity;
      }

      void main() {
        if (uAlpha <= 0.001) discard;
        float t = uTime;
        vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
        vec2 p = (vUv - 0.5) * aspect;

        // Base: pure OLED pitch black (#000000)
        vec3 col = vec3(0.0);

        // ---- A. Concentric Sweeping Crimson Eclipse Rings (0.06s .. 2.38s)
        float ringIn  = easeOut((t - 0.06) / 0.38);
        float ringOut = 1.0 - easeInOut((t - 1.70) / 0.68);
        float rVis = ringIn * ringOut;
        if (rVis > 0.001) {
          float sweep = easeInOut((t - 0.16) / 0.80);
          float expand = 1.0 + 0.18 * easeInOut((t - 1.66) / 0.72);

          // Left crescent frames left side; right crescent sweeps from left (-0.74 + 0.40 = -0.34) across lockup to right (+0.02 + 0.41 = +0.43)
          float r1 = mix(0.39, 0.41, sweep) * expand;
          vec2 cLeft  = vec2(mix(-0.08, 0.0, sweep), 0.015);
          vec2 cRight = vec2(mix(-0.74, 0.02, sweep), 0.015);
          col += eclipseArc(p, cLeft,  r1, 3.08 - t * 0.14, 1.50, rVis * 1.08);
          col += eclipseArc(p, cRight, r1, -0.10 - t * 0.10, 1.32, rVis * easeOut((t - 0.14) / 0.30) * 1.12);

          // Outer large atmospheric counter-rotating eclipse ring (matching @stepan.straufvfx corners)
          float r2 = mix(0.52, 0.58, sweep) * expand;
          float outerVis = rVis * easeOut((t - 0.28) / 0.52);
          col += eclipseArc(p, vec2(0.0, 0.01), r2, 0.52 + t * 0.10, 1.62, outerVis * 0.76);
          col += eclipseArc(p, vec2(0.0, 0.01), r2 * 1.02, -2.55 + t * 0.10, 1.48, outerVis * 0.66);

          // Subtle center emblem ember glow
          float cd = length(p - vec2(-0.26, 0.02));
          col += vec3(0.85, 0.05, 0.06) * exp(-cd * 6.5) * 0.20 * rVis;
        }

        // ---- B. Warm atmospheric glow during aerial comet swirl (1.85s .. 3.30s)
        float swirlGlow = sin(sat((t - 1.80) / 1.55) * 3.14159265);
        if (swirlGlow > 0.001) {
          float dTop = length(p - vec2(0.02 * sin(t * 2.0), 0.15));
          col += vec3(0.85, 0.14, 0.06) * exp(-dTop * 3.4) * 0.14 * swirlGlow;
        }

        // ---- C. Velvet Crimson Silk Horizon Aurora at the bottom (2.25s .. 5.42s)
        float aurIn = easeInOut((t - 2.22) / 0.88);
        if (aurIn > 0.001) {
          float x = vUv.x;
          float y = vUv.y; // 0 = bottom, 1 = top
          float crest = (0.27 + 0.052 * sin(x * 3.7 - t * 0.72 + sin(x * 2.2 + t * 0.45) * 0.75)
                              + 0.026 * cos(x * 6.8 + t * 0.58)) * aurIn;
          float body = smoothstep(crest + 0.15, crest - 0.15, y);
          // Deep dramatic silk folds inside the crimson wave (rich dark ruby valleys + luminous crimson ridges)
          float ridge1 = 0.5 + 0.5 * sin(x * 5.2 - y * 7.8 + t * 0.65);
          float ridge2 = 0.5 + 0.5 * cos(x * 8.4 + y * 5.0 - t * 0.48);
          float silk = pow(ridge1, 1.9) * 0.65 + pow(ridge2, 2.3) * 0.35;

          vec3 deepRuby = vec3(0.22, 0.003, 0.008);
          vec3 richCrimson = vec3(0.96, 0.022, 0.026);
          vec3 crestSheen = vec3(1.18, 0.065, 0.045) * exp(-abs(y - crest * 0.68) * 16.0) * 0.35;
          col += (mix(deepRuby, richCrimson, silk * smoothstep(-0.04, crest, y + 0.05)) * body + crestSheen * body) * aurIn;
        }

        gl_FragColor = vec4(col, uAlpha);
      }
    `,
  });
  const bgScene = new THREE.Scene();
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  // ---- D. 7 Volumetric 3D HDR Comet Ribbons + Blazing Orb Heads + Word Impact Flashes
  const SEG = 44; // 44 smooth subdivisions along each comet's curved tail
  const cometGroup = new THREE.Group();
  cometGroup.renderOrder = 25;
  scene.add(cometGroup);

  const ribbonMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      varying float vAlpha;
      attribute float aAlpha;
      void main() {
        vUv = uv;
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;     // x: 0 (head) .. 1 (tail), y: 0 .. 1 across width
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.001) discard;
        float along = vUv.x;
        float side = abs(vUv.y - 0.5) * 2.0; // 0 at center spine, 1 at outer edge
        float lenFade = pow(1.0 - along, 1.55) * smoothstep(0.0, 0.03, along + 0.02);

        // Multi-layer HDR blackbody cross-section: white-gold spine → molten orange → crimson halo
        float core = exp(-side * side * 26.0);
        float mid  = exp(-side * side * 6.5);
        float halo = exp(-side * side * 1.8) * (1.0 - side * side);

        vec3 cCore = mix(vec3(4.6, 3.2, 1.55), vec3(2.4, 0.9, 0.2), along);
        vec3 cMid  = mix(vec3(3.1, 0.95, 0.14), vec3(1.7, 0.22, 0.08), along);
        vec3 cHalo = vec3(1.25, 0.07, 0.07);

        vec3 col = (core * cCore + mid * cMid + halo * cHalo) * lenFade * vAlpha;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const orbMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {},
    vertexShader: `
      varying vec2 vUv;
      varying float vInt;
      attribute float aInt;
      void main() {
        vUv = uv;
        vInt = aInt;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      varying float vInt;
      void main() {
        if (vInt <= 0.001) discard;
        vec2 q = (vUv - 0.5) * 2.0;
        float r2 = dot(q, q);
        if (r2 > 1.0) discard;
        float fall = (1.0 - r2) * (1.0 - r2);
        vec3 col = exp(-r2 * 30.0) * vec3(5.2, 3.8, 2.0)
                 + exp(-r2 * 7.5)  * vec3(3.2, 1.05, 0.16)
                 + exp(-r2 * 2.2)  * fall * vec3(1.4, 0.09, 0.08);
        gl_FragColor = vec4(col * vInt, 1.0);
      }
    `,
  });

  const ribbons = [];
  for (let i = 0; i < 7; i++) {
    const verts = (SEG + 1) * 2;
    const pos = new Float32Array(verts * 3);
    const uvs = new Float32Array(verts * 2);
    const alp = new Float32Array(verts);
    const idx = [];
    for (let s = 0; s <= SEG; s++) {
      const u = s / SEG;
      uvs[s * 4 + 0] = u; uvs[s * 4 + 1] = 0;
      uvs[s * 4 + 2] = u; uvs[s * 4 + 3] = 1;
      if (s < SEG) {
        const a = s * 2, b = a + 1, c = a + 2, d = a + 3;
        idx.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alp, 1));
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, ribbonMat);
    mesh.frustumCulled = false;
    cometGroup.add(mesh);

    // Orb quad ("la bolita") + impact burst quad
    const makeQuad = () => {
      const qg = new THREE.PlaneGeometry(1, 1);
      const ai = new Float32Array(4).fill(0);
      qg.setAttribute('aInt', new THREE.BufferAttribute(ai, 1));
      const qm = new THREE.Mesh(qg, orbMat);
      qm.frustumCulled = false;
      cometGroup.add(qm);
      return { mesh: qm, attr: qg.getAttribute('aInt') };
    };
    ribbons.push({ geo, pos, alp, head: makeQuad(), flash: makeQuad() });
  }

  // Wide, graceful, large-radius C2 Bezier orbital arcs per comet (zero sharp kinks or self-overlap!)
  const SWIRL = [
    [[-4.2, 2.6, 1.1], [-2.8, 3.1, 1.4]],
    [[-2.2, 3.4, 1.4], [ 1.8, 2.7, 1.1]],
    [[ 0.4, 3.5, 1.2], [ 4.1, 2.4, 1.3]],
    [[-0.8, 2.7, 1.5], [-3.2, 2.3, 1.0]],
    [[ 2.4, 3.3, 1.2], [-0.2, 2.9, 1.5]],
    [[ 3.9, 2.8, 1.3], [ 1.4, 2.4, 1.1]],
    [[ 2.8, 2.2, 1.6], [ 2.2, 3.0, 1.2]],
  ];

  const vA = new THREE.Vector3(), vD = new THREE.Vector3();
  const samplePts = Array.from({ length: SEG + 1 }, () => new THREE.Vector3());
  const tmpTan = new THREE.Vector3(), tmpView = new THREE.Vector3(), tmpSide = new THREE.Vector3();

  function evalCometPos(ci, u, p0, p3, out) {
    const [c1, c2] = SWIRL[ci];
    const s = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    const m = lerp(u, s, 0.42);
    const w = 1 - m;
    const b0 = w * w * w, b1 = 3 * w * w * m, b2 = 3 * w * m * m, b3 = m * m * m;
    out.set(
      b0 * p0.x + b1 * c1[0] + b2 * c2[0] + b3 * p3.x,
      b0 * p0.y + b1 * c1[1] + b2 * c2[1] + b3 * p3.y,
      b0 * p0.z + b1 * c1[2] + b2 * c2[2] + b3 * p3.z
    );
    return out;
  }

  function updateSubFrame(t, camera) {
    const active = t < IT.bam + 0.08;
    const fadeOut = 1 - E.in(prog(t, IT.bam - 0.05, IT.bam + 0.05));
    bgMat.uniforms.uTime.value = t;
    bgMat.uniforms.uAlpha.value = active ? fadeOut : 0;

    cometGroup.visible = t >= 1.62 && t <= 3.68;
    if (!cometGroup.visible) return;
    const L = ensureLayout(null);

    for (let i = 0; i < 7; i++) {
      const cm = L.comets[i];
      const rb = ribbons[i];
      const dur = cm.t1 - cm.t0;
      const tailSpan = 0.38; // long silky calligraphic trail behind the orb

      // Exact live 3D world start (on lockupP) & target word (on rising promptP)
      vA.copy(lockupP.local(cm.orig.x, cm.orig.y, 0.05));
      vD.copy(promptP.local(cm.target.x, cm.target.y, 0.05));

      const afterHit = Math.max(0, t - cm.t1);
      const alive = t >= cm.t0 - 0.01 && afterHit < tailSpan + 0.06;

      rb.geo.attributes.position.needsUpdate = true;
      rb.geo.attributes.aAlpha.needsUpdate = true;

      if (!alive) {
        rb.alp.fill(0);
        rb.head.attr.array.fill(0); rb.head.attr.needsUpdate = true;
      } else {
        for (let s = 0; s <= SEG; s++) {
          const ts = t - (s / SEG) * tailSpan;
          const us = clamp((ts - cm.t0) / dur, 0, 1);
          evalCometPos(i, us, vA, vD, samplePts[s]);
        }
        const visFade = clamp((t - cm.t0) / 0.05) * clamp(1 - afterHit / tailSpan);
        for (let s = 0; s <= SEG; s++) {
          const f = s / SEG;
          const pt = samplePts[s];
          if (s === 0) tmpTan.subVectors(samplePts[0], samplePts[1]);
          else if (s === SEG) tmpTan.subVectors(samplePts[SEG - 1], samplePts[SEG]);
          else tmpTan.subVectors(samplePts[s - 1], samplePts[s + 1]);
          if (tmpTan.lengthSq() < 1e-8) tmpTan.set(0, 1, 0);
          tmpTan.normalize();

          tmpView.subVectors(camera.position, pt).normalize();
          tmpSide.crossVectors(tmpTan, tmpView);
          if (tmpSide.lengthSq() < 1e-6) tmpSide.set(1, 0, 0);
          tmpSide.normalize();

          // Sleek calligraphic fiery width (zero folding, razor-crisp golden core + crimson halo)
          const halfW = lerp(0.115, 0.012, Math.pow(f, 0.70));
          const pArr = rb.pos;
          pArr[s * 6 + 0] = pt.x - tmpSide.x * halfW;
          pArr[s * 6 + 1] = pt.y - tmpSide.y * halfW;
          pArr[s * 6 + 2] = pt.z - tmpSide.z * halfW;
          pArr[s * 6 + 3] = pt.x + tmpSide.x * halfW;
          pArr[s * 6 + 4] = pt.y + tmpSide.y * halfW;
          pArr[s * 6 + 5] = pt.z + tmpSide.z * halfW;

          const segBorn = clamp((t - (s / SEG) * tailSpan - cm.t0) / 0.025);
          rb.alp[s * 2] = rb.alp[s * 2 + 1] = visFade * segBorn;
        }

        // Crisp glowing spherical orb head ("la bolita") while in flight (t0 .. t1)
        const orbVis = t >= cm.t0 && t <= cm.t1 + 0.025
          ? clamp((t - cm.t0) / 0.04) * (1 - prog(t, cm.t1 - 0.02, cm.t1 + 0.025))
          : 0;
        rb.head.mesh.position.copy(samplePts[0]);
        rb.head.mesh.quaternion.copy(camera.quaternion);
        rb.head.mesh.scale.setScalar(0.38);
        rb.head.attr.array.fill(orbVis * 1.15);
        rb.head.attr.needsUpdate = true;
      }

      // Golden-crimson impact flash right on the word when comet lands at t = cm.t1!
      const imp = t >= cm.t1 && t < cm.t1 + 0.34 ? Math.exp(-(t - cm.t1) * 10.5) : 0;
      rb.flash.mesh.position.copy(vD);
      rb.flash.mesh.quaternion.copy(camera.quaternion);
      rb.flash.mesh.scale.set(0.85 + (1 - imp) * 0.35, 0.45 + (1 - imp) * 0.20, 1);
      rb.flash.attr.array.fill(imp * 1.0);
      rb.flash.attr.needsUpdate = true;
    }
  }

  return { bgScene, bgMat, updateSubFrame };
}

// ============================================================================
// 4. DEDICATED 3D CAMERA CHOREOGRAPHY FOR THE INTRO (0.00s – 5.42s)
//    1:1 screen distance at fov=30 is D0 = 5.4 / tan(15°) ≈ 20.153074
// ============================================================================
const D0 = 5.4 / Math.tan(15 * Math.PI / 180);
function IK(t, [px, py], dist, yaw = 0, pitch = 0, ap = 0, fov = 30) {
  const l = [(px - 960) / 100, (540 - py) / 100, 0];
  const a = yaw * Math.PI / 180, b = pitch * Math.PI / 180;
  return {
    t,
    l,
    p: [l[0] + dist * Math.sin(a) * Math.cos(b), l[1] + dist * Math.sin(b), dist * Math.cos(a) * Math.cos(b)],
    fov,
    ap,
  };
}

export const INTRO_KEYS = [
  IK(0.00, [960, 525], D0 * 1.12,  0.0,  0.0, 0.0),
  IK(0.95, [960, 525], D0 * 1.00,  0.0,  0.0, 0.0),
  IK(1.75, [960, 525], D0 * 0.98,  0.0,  0.5, 0.0),
  IK(2.70, [960, 535], D0 * 1.00,  0.0,  0.5, 0.0),
  IK(3.68, [960, 540], D0 * 0.98, -0.8,  0.8, 0.0),
  // Signature @stepan.straufvfx macro push-in onto the glass prompt selector & menu!
  IK(4.25, [1195, 505], D0 * 0.56, -4.5, 2.2, 2.2),
  IK(4.76, [1215, 515], D0 * 0.55, -3.5, 1.8, 2.2),
  // Pull slightly onto glowing [↑] click, then punch through into the 5.42s white studio flash!
  IK(5.12, [1260, 565], D0 * 0.62, -2.0, 1.2, 1.8),
  IK(5.42, [1180, 555], D0 * 0.28,  0.0, 0.0, 1.0),
];
