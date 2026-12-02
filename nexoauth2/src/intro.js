// Kinetic 3D intro (0.00s – 5.20s), tailored 100% for Discord verification (zero AI-chat / search bars):
//   Act 1 (0.06s – 1.22s): Pure OLED studio with soft corner glow + pixel-exact neon silhouette trace of
//                          the official NexOAuth2 emblem → solid metallic mark + luminous wipe of "NexOAuth2"
//   Act 2 (1.22s – 2.82s): [Emblem] & "NexOAuth2" part cleanly as 5 incandescent bars expand and cool into
//                          sleek frosted-glass Discord feature pills; white hand cursor clicks "Verify"
//   Act 3 (2.82s – 5.20s): Kinetic 3D whip-zoom into a rim-lit Discord Verification Gate ("Nova Arcade"):
//                          live OAuth2, Anti-VPN & Anti-Alt checks snap to green Passed → "@Verified" role
//                          assigned → seamless 5.20s studio flash into the 3D nexoauth2.com browser window.
import * as THREE from 'three';
import { C, E, clamp, lerp, prog, rr, rgba, font, sora, mono, txt, spaced, ICON, logo } from './lib.js';
import { DEMO, serverIcon, okCircle, checkMark } from './ui.js';

export const IW = 1920, IH = 1080;

export const IT = {
  trace: [0.18, 0.54],       // bi-directional Trim Paths neon trace from bottom-left (7:30) meeting at top-right (1:30)
  solidEmblem: [0.57, 0.84], // hollow neon outline holds cleanly, then fills smoothly into solid NexOAuth2 emblem
  leadSpark: [0.37, 0.63],   // soft ghost crescent -> bright glowing white '(' morphing into 'N'
  wordIn: [0.56, 0.98],      // blurred-edge optical focus wipe of "NexOAuth2" while lockup glides left
  lockSlide: [0.36, 0.98],   // entire [Emblem + Wordmark] glides smoothly from center to balanced lockup
  splitStart: 1.24,          // 5 incandescent pills expand between [Emblem] and "NexOAuth2"
  splitSpan: [1.24, 1.84],   // row expands pushing [Emblem] left & "NexOAuth2" right off-screen
  pillCool: 1.78,            // molten bars cool CENTER-OUT into sleek rim-lit frosted glass pills
  handIn: [1.98, 2.42],      // crisp white hand pointer rises onto center "Verify" pill
  pillClick: 2.46,           // hand clicks "Verify" → warm crimson-amber ignition wave
  whipMacro: 2.82,           // smooth Apple-style 3D cut to Titanium Dynamic Capsule!
  ringLock: 3.38,            // Apple-Pay style concentric security ring snaps to ✓ Verified
  headIn: 3.48,              // brushed-silver Apple Keynote headline rises cleanly
  pillsIn: 3.72,             // 3 minimal brushed-titanium capability pills glide in
  pushOut: 5.08,             // 3D camera pushes smoothly into the 5.42s white studio flash
  bam: 5.42,                 // white studio flash opening onto the floating "nexoauth2" search bar
};

const LK = { cy: 540, logoH: 124, fontSize: 102, gap: 32 };
const PILL_ITEMS = [
  ['wand', 'Builder'],
  ['bot', 'Custom Bots'],
  ['shieldcheck', 'Verify'],
  ['radar', 'Anti-VPN'],
  ['users', 'Recovery'],
];
const PILL_W = 256, PILL_H = 86, PILL_GAP = 22;

// Clean white gloved hand pointer (like @mythiqmotion)
const HAND_PATH = new Path2D(
  'M 0 0 L 0 13.5 L -3.4 10.6 C -4.6 9.6 -6.4 10.2 -6.8 11.7 C -7.1 12.7 -6.7 13.7 -5.9 14.4 L 1.2 21.8 C 2.7 23.3 4.8 24.2 7.0 24.2 L 12.6 24.2 C 16.4 24.2 19.4 21.2 19.4 17.4 L 19.4 9.8 C 19.4 8.3 18.2 7.1 16.7 7.1 C 16.0 7.1 15.4 7.4 14.9 7.8 C 14.6 6.5 13.5 5.6 12.1 5.6 C 11.4 5.6 10.7 5.9 10.2 6.4 C 9.9 5.1 8.8 4.2 7.4 4.2 C 6.6 4.2 5.9 4.5 5.4 5.1 L 5.4 0 C 5.4 -1.5 4.2 -2.7 2.7 -2.7 C 1.2 -2.7 0 -1.5 0 0 Z'
);

function drawHandCursor(ctx, x, y, prs = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const sc = 1.68 * (1 - 0.11 * prs);
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.translate(-2.7, 2.0);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.68)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#FFFFFF';
  ctx.fill(HAND_PATH);
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = '#0D0B0C';
  ctx.lineWidth = 1.7;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke(HAND_PATH);
  ctx.restore();
}

// ============================================================================
// Exact Vector Trim-Paths Contours of Official NexOAuth2 Emblem (552×640 space)
//   Replicates @mythiqmotion's exact After Effects Trim Paths reveal:
//   - Starts at bottom-left (7:30) with two glowing tips racing CW and CCW
//   - Draws all 6 beveled hexagon bars + all 3 inner N2 shapes as crisp closed
//     vector neon loops, meeting & closing at top-right (1:30) at t = 0.53s
//   - Holds the hollow glowing neon outline briefly before filling solid!
// ============================================================================
const LOGO_SHAPES = [
  // Clockwise wave from bottom-left (7:30 -> 9:00 -> 10:30 -> 1:30):
  { t0: 0.00, t1: 0.36, pts: [[268, 634], [14, 468], [76, 424], [268, 535], [268, 634]] },                                   // BL bar
  { t0: 0.14, t1: 0.52, pts: [[4, 449], [4, 165], [68, 203], [68, 412], [4, 449]] },                                         // L bar
  { t0: 0.18, t1: 0.60, pts: [[95, 405], [95, 205], [136, 178], [246, 304], [206, 332], [150, 265], [150, 438], [95, 405]] },// Inner N
  { t0: 0.36, t1: 0.76, pts: [[16, 150], [267, 4], [267, 81], [75, 192], [16, 150]] },                                       // TL bar

  // Counter-clockwise wave from bottom-left (7:00 -> 4:30 -> center -> 3:00 -> 1:30):
  { t0: 0.03, t1: 0.40, pts: [[284, 634], [538, 468], [476, 424], [284, 535], [284, 634]] },                                 // BR bar
  { t0: 0.20, t1: 0.72, pts: [                                                                                               // Inner 2
    [276, 512], [178, 452], [182, 404], [212, 360], [284, 302], [302, 272], [290, 246], [264, 242],
    [242, 264], [212, 234], [252, 207], [298, 210], [335, 235], [348, 274], [336, 316], [294, 356],
    [230, 418], [342, 418], [373, 448], [276, 512],
  ] },
  { t0: 0.30, t1: 0.68, pts: [[548, 449], [548, 165], [484, 203], [484, 412], [548, 449]] },                                 // R bar
  { t0: 0.44, t1: 0.88, pts: [                                                                                               // Inner Bracket
    [398, 440], [312, 372], [350, 342], [394, 376], [394, 232], [276, 162], [196, 208],
    [158, 165], [276, 114], [455, 205], [455, 405], [398, 440],
  ] },

  // Final closing bar at top-right (1:30) where both waves meet & close the emblem!
  { t0: 0.62, t1: 1.00, pts: [[285, 4], [536, 150], [477, 192], [285, 81], [285, 4]] },                                      // TR bar
].map(sh => {
  const segs = [];
  let total = 0;
  for (let i = 0; i < sh.pts.length - 1; i++) {
    const [x0, y0] = sh.pts[i], [x1, y1] = sh.pts[i + 1];
    const len = Math.hypot(x1 - x0, y1 - y0);
    segs.push({ x0, y0, x1, y1, len });
    total += len;
  }
  return { ...sh, segs, total };
});

function strokeTrimmedShapes(ctx, traceP) {
  for (const sh of LOGO_SHAPES) {
    const u = E.inOut(prog(traceP, sh.t0, sh.t1));
    if (u <= 0.004) continue;
    let rem = u * sh.total;
    ctx.beginPath();
    ctx.moveTo(sh.segs[0].x0, sh.segs[0].y0);
    for (const seg of sh.segs) {
      if (rem <= 0) break;
      if (rem >= seg.len) {
        ctx.lineTo(seg.x1, seg.y1);
        rem -= seg.len;
      } else {
        const f = rem / seg.len;
        ctx.lineTo(lerp(seg.x0, seg.x1, f), lerp(seg.y0, seg.y1, f));
        rem = 0;
      }
    }
    ctx.stroke();
  }
}

function drawExactEmblemTrace(ctx, cx, cy, h, traceP, fadeOut) {
  const alpha = clamp(traceP * 6.5) * (1 - fadeOut);
  if (alpha <= 0.004) return;

  const scale = h / 640;
  ctx.save();
  // Match lib.js logo() center alignment (LC = 275, 313 inside 552×640)
  ctx.translate(cx - 275 * scale, cy - 313 * scale);
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'lighter';

  // Pass 1: Rich HDR pure NexOAuth2 crimson bloom aura (neutral G≈B so zero orange & zero pink!)
  ctx.save();
  ctx.shadowColor = `rgba(245, 18, 26, ${0.95 * alpha})`;
  ctx.shadowBlur = 28;
  ctx.strokeStyle = `rgba(220, 16, 24, ${0.68 * alpha})`;
  ctx.lineWidth = 16.0;
  strokeTrimmedShapes(ctx, traceP);
  ctx.restore();

  // Pass 2: Vibrant pure NexOAuth2 crimson neon body (#FF262C)
  ctx.save();
  ctx.shadowColor = `rgba(255, 34, 42, ${0.92 * alpha})`;
  ctx.shadowBlur = 12;
  ctx.strokeStyle = `rgba(255, 38, 44, ${0.96 * alpha})`;
  ctx.lineWidth = 8.6;
  strokeTrimmedShapes(ctx, traceP);
  ctx.restore();

  // Pass 3: Crisp diamond-white laser filament core
  ctx.save();
  ctx.strokeStyle = `rgba(255, 238, 240, ${0.98 * alpha})`;
  ctx.lineWidth = 3.4;
  strokeTrimmedShapes(ctx, traceP);
  ctx.restore();

  ctx.restore();
}

// ============================================================================
// ACT 1 & ACT 2 PANEL (0.14s – 2.82s):
//   Trim-Paths Neon Trace → Hollow Hold → Solid Fill + Glowing '(' Crescent
//   + Dynamic Center-to-Left Lockup Slide + Soft-Focus Wipe → 5 Molten Pills!
// ============================================================================
let WORD_BUF = null;
let WORD_BLUR_BUF = null;

export function drawLockupPanel(ctx, t) {
  if (t < 0.14 || t >= IT.whipMacro) return;

  sora(ctx, LK.fontSize, 700);
  const fullWord = 'NexOAuth2';
  const ww = ctx.measureText(fullWord).width;
  const lw = LK.logoH * (552 / 640);
  const baseTotal = lw + LK.gap + ww;
  const baseLeft = 960 - baseTotal / 2;

  // Dynamic lockup centering (0.20s..0.98s): starts centered on the emblem alone (~918),
  // then smoothly glides left as '(' and "NexOAuth2" unfold so the visible lockup is ALWAYS balanced!
  const slideP = E.inOut(prog(t, IT.lockSlide[0], IT.lockSlide[1]));
  const startEmblemCX = 922;
  const lockedEmblemCX = baseLeft + lw * 0.5;
  const preSplitEmblemCX = lerp(startEmblemCX, lockedEmblemCX, slideP);
  const preSplitWordLeftX = preSplitEmblemCX + lw * 0.5 + LK.gap;

  // Act 2 (1.24s+): 5-pill row expands between [Emblem] and "NexOAuth2", pushing both cleanly off-screen
  const splitP = E.outQuint(prog(t, IT.splitSpan[0], IT.splitSpan[1]));
  const fullRowW = PILL_ITEMS.length * PILL_W + (PILL_ITEMS.length - 1) * PILL_GAP; // 1368 px
  const gapExpand = splitP * (fullRowW + 640);

  const emblemCX = lerp(preSplitEmblemCX, 960 - gapExpand * 0.5 - lw * 0.6, splitP);
  const wordLeftX = lerp(preSplitWordLeftX, 960 + gapExpand * 0.5 + 24, splitP);
  const gapLeft = emblemCX + lw * 0.5 + 22;
  const gapRight = wordLeftX - 22;

  // ---- 1. Official Emblem: Trim-Paths Neon Trace (0.18s..0.54s) → Hollow Hold → Solid Fill (0.57s..0.84s)
  if (emblemCX > -150) {
    const traceP = prog(t, IT.trace[0], IT.trace[1]);
    const solidP = E.inOut(prog(t, IT.solidEmblem[0], IT.solidEmblem[1]));
    const traceFade = E.inOut(prog(t, IT.solidEmblem[0] + 0.05, IT.solidEmblem[1] + 0.06));

    if (solidP > 0.005) {
      logo(ctx, emblemCX, LK.cy, LK.logoH, {
        glow: 1.05 * solidP,
        shine: prog(t, 0.72, 1.20),
        alpha: solidP,
      });
    }
    if (traceP > 0 && traceFade < 0.995) {
      drawExactEmblemTrace(ctx, emblemCX, LK.cy, LK.logoH, traceP, traceFade);
    }
  }

  // ---- 2. Ghost-to-Bright White Crescent '(' (0.37s..0.63s) Morphing Smoothly Into "NexOAuth2"
  //         Matches @mythiqmotion 00:00.367 (faint blur) -> 00:00.567 (bright white crescent) -> 00:00.600 (merges into word)!
  if (t >= IT.leadSpark[0] && t <= IT.leadSpark[1]) {
    const crGrow = E.inOut(prog(t, IT.leadSpark[0], 0.555));
    const crOut = E.inOut(prog(t, 0.555, IT.leadSpark[1]));
    const crA = clamp(crGrow * 1.15) * (1 - crOut);
    if (crA > 0.008) {
      const cx = wordLeftX + lerp(16, 6, crOut);
      const rOuter = lerp(22, 29, crGrow);
      const belly = lerp(3.5, 8.5, crGrow);
      const blurPx = lerp(6.0, 0.8, crGrow);

      ctx.save();
      ctx.globalAlpha *= crA;
      ctx.filter = blurPx > 1.0 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
      ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
      ctx.shadowBlur = 18 * crGrow;
      ctx.beginPath();
      ctx.arc(cx + rOuter, LK.cy, rOuter, Math.PI * 0.58, Math.PI * 1.42);
      ctx.arc(cx + rOuter + belly, LK.cy, rOuter - 1.0, Math.PI * 1.35, Math.PI * 0.65, true);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.filter = 'none';
      ctx.restore();
    }
  }

  // ---- 3. "NexOAuth2" Optical Blur-to-Sharp Wipe (0.56s..0.98s, matching @mythiqmotion 00:00.600–00:00.967!)
  const wProg = E.outCubic ? E.outCubic(prog(t, IT.wordIn[0], IT.wordIn[1])) : E.out(prog(t, IT.wordIn[0], IT.wordIn[1]));
  if (wProg > 0.005 && wordLeftX < IW + 80) {
    if (!WORD_BUF) {
      WORD_BUF = document.createElement('canvas');
      WORD_BUF.width = 920;
      WORD_BUF.height = 240;
      WORD_BLUR_BUF = document.createElement('canvas');
      WORD_BLUR_BUF.width = 920;
      WORD_BLUR_BUF.height = 240;
    }
    const wb = WORD_BUF.getContext('2d');
    wb.setTransform(1, 0, 0, 1, 0, 0);
    wb.clearRect(0, 0, 920, 240);

    sora(wb, LK.fontSize, 700);
    wb.textBaseline = 'middle';
    wb.textAlign = 'left';
    const nexoW = wb.measureText('NexO').width;
    const slideX = 40;

    const gW = wb.createLinearGradient(0, 70, 0, 170);
    gW.addColorStop(0, '#FFFFFF');
    gW.addColorStop(1, '#E6E4E6');
    wb.fillStyle = gW;
    wb.fillText('NexO', slideX, 122);

    const gR = wb.createLinearGradient(0, 70, 0, 170);
    gR.addColorStop(0, '#FF4D5E');
    gR.addColorStop(1, '#DF1222');
    wb.fillStyle = gR;
    wb.fillText('Auth2', slideX + nexoW, 122);

    const revX = 40 + (ww + 75) * wProg;

    // Softly blurred leading-edge glow on the emerging character (just like @mythiqmotion 0.700–0.867!)
    if (wProg < 0.98) {
      const bb = WORD_BLUR_BUF.getContext('2d');
      bb.setTransform(1, 0, 0, 1, 0, 0);
      bb.clearRect(0, 0, 920, 240);
      bb.filter = 'blur(7px)';
      bb.drawImage(WORD_BUF, 0, 0);
      bb.filter = 'none';
      bb.globalCompositeOperation = 'destination-in';
      const bg = bb.createLinearGradient(0, 0, 920, 0);
      bg.addColorStop(0, 'rgba(0,0,0,0)');
      bg.addColorStop(clamp((revX - 75) / 920), 'rgba(0,0,0,0)');
      bg.addColorStop(clamp((revX - 18) / 920), 'rgba(0,0,0,0.95)');
      bg.addColorStop(clamp((revX + 34) / 920), 'rgba(0,0,0,0)');
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      bb.fillStyle = bg;
      bb.fillRect(0, 0, 920, 240);
      bb.globalCompositeOperation = 'source-over';
    }

    // Sharp core mask trailing slightly behind the soft focus front
    wb.globalCompositeOperation = 'destination-in';
    const mg = wb.createLinearGradient(0, 0, 920, 0);
    mg.addColorStop(0, 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX - 56) / 920), 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX + 8) / 920), 'rgba(0,0,0,0)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    wb.fillStyle = mg;
    wb.fillRect(0, 0, 920, 240);
    wb.globalCompositeOperation = 'source-over';

    ctx.drawImage(WORD_BUF, wordLeftX - 40, LK.cy - 120);
    if (wProg < 0.98) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.85 * (1 - prog(wProg, 0.85, 0.98));
      ctx.drawImage(WORD_BLUR_BUF, wordLeftX - 40, LK.cy - 120);
      ctx.restore();
    }
  }

  // ---- 4. Act 2 (1.22s – 2.82s): 5 Molten Incandescent Pills Expand & Cool Into Frosted Glass!
  if (t >= IT.splitStart && gapRight > gapLeft + 10) {
    const rowLeft = 960 - fullRowW / 2;
    const py = LK.cy - PILL_H / 2;

    ctx.save();
    ctx.beginPath();
    ctx.rect(Math.max(0, gapLeft), py - 90, Math.min(IW, gapRight) - Math.max(0, gapLeft), PILL_H + 180);
    ctx.clip();

    PILL_ITEMS.forEach(([ic, label], i) => {
      const tBorn = IT.splitStart + 0.02 + i * 0.084;
      if (t < tBorn) return;
      const pop = E.outBack(prog(t, tBorn, tBorn + 0.25), 1.25);
      const finalX = rowLeft + i * (PILL_W + PILL_GAP);
      const px = lerp(960 - PILL_W * 0.5 + (i - 2) * 88, finalX, splitP);

      // Center-out cooling (Verify cools first at i=2, then 1&3, then 0&4 — matching @mythiqmotion!)
      const distFromCenter = Math.abs(i - 2);
      const cool = E.inOut(prog(t, IT.pillCool + distFromCenter * 0.082, IT.pillCool + 0.30 + distFromCenter * 0.082));
      const heat = 1.0 - cool;

      const isHero = i === 2; // "Verify"
      const clickWave = isHero && t >= IT.pillClick ? prog(t, IT.pillClick, IT.pillClick + 0.18) : 0;
      const prs = isHero && t >= IT.pillClick && t < IT.pillClick + 0.20
        ? Math.sin(((t - IT.pillClick) / 0.20) * Math.PI)
        : 0;
      const hover = isHero && t >= 2.18 ? prog(t, 2.18, 2.42) : 0;

      ctx.save();
      const sc = lerp(0.74, 1.0, clamp(pop)) * (1 - 0.06 * prs + 0.028 * clickWave);
      ctx.translate(px + PILL_W / 2, py + PILL_H / 2);
      ctx.scale(sc, sc);
      ctx.translate(-(px + PILL_W / 2), -(py + PILL_H / 2));
      ctx.globalAlpha = clamp(pop * 2.2);

      // A. Cooled Sleek Smoked Graphite & Deep-Crimson Frosted Glass Pill (NexOAuth2 brand palette!)
      if (heat < 0.995) {
        ctx.save();
        ctx.shadowColor = `rgba(255, 32, 56, ${0.24 + 0.56 * clickWave + 0.18 * hover})`;
        ctx.shadowBlur = 26 + 34 * clickWave;
        rr(ctx, px, py, PILL_W, PILL_H, 23);
        const gf = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H);
        if (clickWave > 0.01) {
          gf.addColorStop(0, `rgba(${Math.round(lerp(42, 228, clickWave))}, ${Math.round(lerp(14, 24, clickWave))}, ${Math.round(lerp(20, 46, clickWave))}, 0.95)`);
          gf.addColorStop(0.55, `rgba(${Math.round(lerp(18, 148, clickWave))}, ${Math.round(lerp(14, 12, clickWave))}, ${Math.round(lerp(18, 28, clickWave))}, 0.94)`);
          gf.addColorStop(1, `rgba(${Math.round(lerp(34, 196, clickWave))}, ${Math.round(lerp(12, 18, clickWave))}, ${Math.round(lerp(18, 38, clickWave))}, 0.95)`);
        } else {
          gf.addColorStop(0, 'rgba(38, 13, 19, 0.90)');
          gf.addColorStop(0.5, 'rgba(16, 13, 17, 0.93)');
          gf.addColorStop(1, 'rgba(30, 11, 16, 0.90)');
        }
        ctx.fillStyle = gf;
        ctx.fill();
        ctx.restore();

        // Crisp luminous crimson-rose & brushed-silver rim border
        rr(ctx, px + 1, py + 1, PILL_W - 2, PILL_H - 2, 22);
        const brd = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H);
        const bBoost = 0.42 + 0.50 * clickWave + 0.18 * hover;
        brd.addColorStop(0, `rgba(255, 132, 148, ${bBoost})`);
        brd.addColorStop(0.5, `rgba(255, 48, 72, ${bBoost * 0.58})`);
        brd.addColorStop(1, `rgba(225, 195, 205, ${bBoost * 0.72})`);
        ctx.strokeStyle = brd;
        ctx.lineWidth = 1.6 + 0.8 * clickWave;
        ctx.stroke();

        // Crisp white icon + label inside pill
        const contentA = clamp((1 - heat) * 1.45);
        ctx.save();
        ctx.globalAlpha *= contentA;
        font(ctx, 24.5, 600);
        const tw = ctx.measureText(label).width;
        const iw = 27, gap = 12;
        const cx0 = px + (PILL_W - (iw + gap + tw)) / 2;
        ICON(ctx, ic, cx0, py + PILL_H / 2 - 13.5, 27, isHero && hover > 0.1 ? '#FFE4E8' : '#FFFFFF', 2.2);
        txt(ctx, label, cx0 + iw + gap, py + PILL_H / 2 + 1, 24.5, '#FFFFFF', 600);
        ctx.restore();
      }

      // B. Blazing Pure NexOAuth2 Crimson & Diamond-White Energy Overlay (G≈B: zero orange, zero pink!)
      if (heat > 0.005) {
        ctx.save();
        ctx.globalAlpha *= heat;
        ctx.globalCompositeOperation = 'lighter';
        ctx.shadowColor = 'rgba(235, 18, 26, 0.95)';
        ctx.shadowBlur = 42 * heat;
        rr(ctx, px, py, PILL_W, PILL_H, 23);
        const mg = ctx.createLinearGradient(px, py, px + PILL_W, py);
        mg.addColorStop(0.00, '#FFFFFF');
        mg.addColorStop(0.24, '#FF5458');
        mg.addColorStop(0.64, '#E3141C');
        mg.addColorStop(1.00, '#7A060B');
        ctx.fillStyle = mg;
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    });
    ctx.restore();

    // ---- 5. Crisp White Hand Pointer Rising & Clicking Center "Verify" Pill
    if (t >= IT.handIn[0]) {
      const hp = E.outQuint(prog(t, IT.handIn[0], IT.handIn[1]));
      const hx = lerp(986, 966, hp);
      const hy = lerp(742, LK.cy + 25, hp);
      const prs = t >= IT.pillClick && t < IT.pillClick + 0.20
        ? Math.sin(((t - IT.pillClick) / 0.20) * Math.PI)
        : 0;
      drawHandCursor(ctx, hx, hy, prs, clamp(hp * 2.2));
    }
  }
}

// ============================================================================
// ACT 3 PANEL (2.82s – 5.42s):
//   Ultra-Clean Apple Keynote / Dynamic-Island Brushed Titanium Showcase
//   - Sculptural smoked-glass & titanium Dynamic Capsule ("Nova Arcade · Discord")
//   - Apple-Pay concentric verification ring snapping into luminous ✓ Verified
//   - Brushed silver-white Apple typography: "Every member. Instantly verified."
//   - Minimalist titanium micro-pills → smooth 3D push into 5.42s white search studio
// ============================================================================
const APPLE_PILLS = [
  ['shieldcheck', 'Server-Side OAuth2'],
  ['radar', 'Anti-VPN & Alt'],
  ['users', 'Member Recovery'],
];

function drawAppleHeadline(ctx, t, cy) {
  const words = [
    { text: 'Every', red: false },
    { text: 'member.', red: false },
    { text: 'Instantly', red: false },
    { text: 'verified.', red: true },
  ];
  const sz = 78;
  sora(ctx, sz, 700);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  const sp = ctx.measureText(' ').width * 0.95;
  const widths = words.map(w => ctx.measureText(w.text).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let px = 960 - totalW / 2;

  words.forEach((w, i) => {
    const p = E.outQuint(prog(t, IT.headIn + i * 0.08, IT.headIn + 0.54 + i * 0.08));
    if (p <= 0.005) { px += widths[i] + sp; return; }

    ctx.save();
    const yOff = (1 - p) * 26;
    ctx.globalAlpha = Math.pow(clamp(p * 1.15), 1.3);

    const g = ctx.createLinearGradient(0, cy - sz * 0.92, 0, cy + 6);
    if (w.red) {
      g.addColorStop(0, '#FF5C6C');
      g.addColorStop(0.55, '#FF2838');
      g.addColorStop(1, '#CE101E');
    } else {
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.62, '#F5F5F7');
      g.addColorStop(1, '#A1A1AA');
    }
    ctx.fillStyle = g;
    ctx.fillText(w.text, px, cy + yOff);
    ctx.restore();

    px += widths[i] + sp;
  });
}

export function drawPromptPanel(ctx, t) {
  if (t < IT.whipMacro - 0.02 || t > IT.bam + 0.08) return;

  const capIn = E.outExpo(prog(t, IT.whipMacro, IT.whipMacro + 0.48));
  const lockP = E.outBack(prog(t, IT.ringLock, IT.ringLock + 0.36), 1.45);
  const lockMix = E.inOut(prog(t, IT.ringLock - 0.04, IT.ringLock + 0.26));
  const pulse = t >= IT.ringLock ? Math.exp(-(t - IT.ringLock) * 4.8) : 0;

  // Dynamic Island capsule expands smoothly as verification locks (Apple fluid spring feel)
  const cw = lerp(650, 770, E.inOut(prog(t, IT.ringLock - 0.08, IT.ringLock + 0.34)));
  const ch = 128;
  const cx = 960 - cw / 2;
  const cy = lerp(520, 562, E.inOut(prog(t, IT.headIn - 0.06, IT.headIn + 0.48)));
  const r = ch / 2; // true stadium / Dynamic Island capsule

  ctx.save();

  // ---- 1. Apple Keynote Brushed-Silver Headline Above the Capsule (3.48s+)
  if (t >= IT.headIn - 0.02) {
    drawAppleHeadline(ctx, t, 428);
  }

  // ---- 2. Sculptural Brushed-Titanium & Smoked-Glass Dynamic Capsule
  ctx.save();
  const cScale = lerp(0.90, 1.0, capIn) * (1 + 0.018 * pulse);
  ctx.translate(960, cy + ch / 2);
  ctx.scale(cScale, cScale);
  ctx.translate(-960, -(cy + ch / 2));

  // Soft Apple ambient elevation shadow + subtle emerald/crimson aura
  ctx.save();
  ctx.shadowColor = lockMix > 0.5
    ? `rgba(48, 209, 88, ${0.22 + 0.35 * pulse})`
    : 'rgba(255, 59, 48, 0.24)';
  ctx.shadowBlur = 54 + 26 * pulse;
  ctx.shadowOffsetY = 18;
  rr(ctx, cx, cy, cw, ch, r);
  const bodyG = ctx.createLinearGradient(cx, cy, cx, cy + ch);
  bodyG.addColorStop(0, '#1C1C1E');
  bodyG.addColorStop(0.45, '#121214');
  bodyG.addColorStop(1, '#0A0A0C');
  ctx.fillStyle = bodyG;
  ctx.fill();
  ctx.restore();

  // Subtle internal top specular glass reflection (Apple hardware finish)
  ctx.save();
  rr(ctx, cx, cy, cw, ch, r);
  ctx.clip();
  const topSheen = ctx.createLinearGradient(cx, cy, cx, cy + ch * 0.55);
  topSheen.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
  topSheen.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = topSheen;
  ctx.fillRect(cx, cy, cw, ch * 0.55);

  // Subtle radial glow behind the right-hand Apple-Pay check ring
  const ringGlow = ctx.createRadialGradient(cx + cw - 74, cy + ch / 2, 0, cx + cw - 74, cy + ch / 2, 165);
  if (lockMix > 0.01) {
    ringGlow.addColorStop(0, `rgba(48, 209, 88, ${0.20 * lockMix + 0.18 * pulse})`);
  } else {
    ringGlow.addColorStop(0, 'rgba(88, 101, 242, 0.20)');
  }
  ringGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ringGlow;
  ctx.fillRect(cx, cy, cw, ch);
  ctx.restore();

  // Machined Natural-Titanium 1.5px specular border rim
  rr(ctx, cx + 0.75, cy + 0.75, cw - 1.5, ch - 1.5, r - 0.75);
  const rimG = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
  rimG.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
  rimG.addColorStop(0.35, 'rgba(255, 255, 255, 0.10)');
  rimG.addColorStop(0.75, lockMix > 0.5 ? 'rgba(52, 211, 153, 0.36)' : 'rgba(255, 90, 78, 0.25)');
  rimG.addColorStop(1, lockMix > 0.5 ? 'rgba(74, 222, 128, 0.55)' : 'rgba(255, 255, 255, 0.22)');
  ctx.strokeStyle = rimG;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Left: Discord Server Squircle Icon + Clean Apple-Style Hierarchy
  const ix = cx + 26, iy = cy + (ch - 72) / 2;
  ctx.save();
  ctx.translate(ix, iy);
  ctx.scale(72 / 39, 72 / 39);
  serverIcon(ctx, 0, 0, 39);
  ctx.restore();

  // Tiny Discord badge on bottom-right corner of server icon
  ctx.beginPath();
  ctx.arc(ix + 62, iy + 62, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#121214';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(ix + 62, iy + 62, 11.5, 0, Math.PI * 2);
  ctx.fillStyle = '#5865F2';
  ctx.fill();
  ICON(ctx, 'discord', ix + 55, iy + 55, 14, '#FFFFFF');

  const tx0 = ix + 94;
  sora(ctx, 26, 700);
  ctx.fillStyle = '#F5F5F7';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(DEMO.server, tx0, cy + ch / 2 - 14);

  const statusLabel = lockMix > 0.5
    ? 'Identity confirmed  ·  @Verified role active'
    : 'Verifying Discord OAuth2 session…';
  txt(ctx, statusLabel, tx0, cy + ch / 2 + 18, 16, lockMix > 0.5 ? '#86EFAC' : '#A1A1AA', 500);

  // Right: Iconic Apple-Pay / Face-ID Concentric Ring → Crisp Emerald Check!
  const rx = cx + cw - 68, ry = cy + ch / 2;
  if (t < IT.ringLock) {
    // Fluid dual-arc Apple spinner before lock
    const spin = (t - IT.whipMacro) * 7.2;
    ctx.save();
    ctx.translate(rx, ry);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 30, spin, spin + Math.PI * 1.25);
    ctx.strokeStyle = '#FF2D3B';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 21, -spin * 1.3, -spin * 1.3 + Math.PI * 0.9);
    ctx.strokeStyle = '#5865F2';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();
  } else {
    // Luminous Apple-Pay #30D158 emerald ring + shockwave halo + crisp white checkmark
    ctx.save();
    ctx.translate(rx, ry);
    const rSc = clamp(lockP);
    ctx.scale(lerp(0.78, 1.0, rSc), lerp(0.78, 1.0, rSc));

    if (pulse > 0.02) {
      ctx.beginPath();
      ctx.arc(0, 0, 32 + (1 - pulse) * 22, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(48, 209, 88, ${0.55 * pulse})`;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    ctx.shadowColor = 'rgba(48, 209, 88, 0.55)';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    const eg = ctx.createLinearGradient(-24, -24, 24, 24);
    eg.addColorStop(0, '#34D399');
    eg.addColorStop(1, '#22C55E');
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.shadowBlur = 0;

    checkMark(ctx, 0, 0, 15, '#FFFFFF', E.out(prog(t, IT.ringLock + 0.04, IT.ringLock + 0.28)), 3.8);
    ctx.restore();
  }

  ctx.restore(); // end capsule transform

  // ---- 3. Three Minimalist Brushed-Titanium Capability Pills Below Capsule (3.72s+)
  if (t >= IT.pillsIn) {
    const pw = 228, ph = 44, pgap = 16;
    const totW = APPLE_PILLS.length * pw + (APPLE_PILLS.length - 1) * pgap;
    const xStart = 960 - totW / 2;
    const py = cy + ch + 34;

    APPLE_PILLS.forEach(([ic, label], i) => {
      const pp = E.outQuint(prog(t, IT.pillsIn + i * 0.075, IT.pillsIn + 0.45 + i * 0.075));
      if (pp <= 0.01) return;
      const px = xStart + i * (pw + pgap);
      const ySlide = (1 - pp) * 14;

      ctx.save();
      ctx.globalAlpha = pp;
      rr(ctx, px, py + ySlide, pw, ph, 22);
      ctx.fillStyle = 'rgba(28, 28, 31, 0.78)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      font(ctx, 15, 600);
      const tw = ctx.measureText(label).width;
      const iw = 18, igap = 9;
      const lx = px + (pw - (iw + igap + tw)) / 2;
      ICON(ctx, ic, lx, py + ySlide + (ph - 18) / 2, 18, '#34D399', 2.1);
      txt(ctx, label, lx + iw + igap, py + ySlide + ph / 2 + 0.5, 15, '#E5E5EA', 600);
      ctx.restore();
    });
  }

  ctx.restore();
}

// ============================================================================
// 3. HDR WEBGL SHADER BACKDROP:
//    - Pure #000000 OLED Studio (ZERO vertical stripes / blinds!)
//    - Soft, subtle atmospheric crimson-amber glow in upper-left (matching v1c044g5...)
//    - Subtle deep velvet crimson/emerald ambient light in Act 3
// ============================================================================
export function createIntroRig(scene, lockupP, promptP) {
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

      void main() {
        if (uAlpha <= 0.001) discard;
        float t = uTime;
        vec2 uv = vUv; // y=0 bottom, y=1 top

        // Base: pure OLED pitch black
        vec3 col = vec3(0.005, 0.003, 0.004);

        float inMacro = step(2.815, t);
        if (inMacro < 0.5) {
          // Smooth, subtle organic corner glow in signature NexOAuth2 deep crimson-ruby & cool obsidian (zero orange!)
          float ignite = easeOut((t - 0.14) / 0.52);
          float pillPulse = 1.0 + 0.18 * sin(sat((t - 1.24) / 1.50) * 3.14159265);
          vec2 src = vec2(0.22 + 0.03 * sin(t * 0.45), 1.08);
          vec2 d = (uv - src) * vec2(0.85, 1.55);
          float fall = exp(-dot(d, d) * 3.4);

          // Subtle secondary cool graphite-violet rim on bottom-right for luxury depth
          vec2 src2 = vec2(0.84, -0.08);
          vec2 d2 = (uv - src2) * vec2(0.90, 1.70);
          float fall2 = exp(-dot(d2, d2) * 3.8) * ignite;

          // Soft center ruby aura behind the emblem & pills
          vec2 dc = (uv - vec2(0.5, 0.5)) * vec2(1.1, 1.8);
          float centerRuby = exp(-dot(dc, dc) * 4.5) * 0.16 * easeOut(t / 0.35);

          vec3 brightRuby = vec3(0.38, 0.016, 0.048);
          vec3 deepCrimson = vec3(0.22, 0.008, 0.024);
          col += mix(deepCrimson, brightRuby, sat(fall * 1.15)) * fall * ignite * pillPulse;
          col += vec3(0.055, 0.025, 0.095) * fall2 * 0.55;
          col += vec3(0.22, 0.012, 0.032) * centerRuby;
        } else {
          // Act 3: Ultra-clean Apple Keynote graphite/obsidian sweep (subtle titanium pearl & soft crimson/emerald horizon)
          float settle = easeOut((t - 2.82) / 0.85);
          float lockShift = easeInOut((t - 3.36) / 0.40);

          vec2 topSrc = vec2(0.50, 1.12);
          vec2 dTop = (uv - topSrc) * vec2(0.72, 1.55);
          float topGlow = exp(-dot(dTop, dTop) * 3.1) * settle;
          col += vec3(0.085, 0.088, 0.102) * topGlow;

          vec2 cSrc = vec2(0.50, 0.46);
          vec2 dCtr = (uv - cSrc) * vec2(0.85, 1.75);
          float ctrGlow = exp(-dot(dCtr, dCtr) * 3.6);
          vec3 rubyAura = vec3(0.22, 0.024, 0.028);
          vec3 titaniumMint = vec3(0.032, 0.14, 0.082);
          col += mix(rubyAura, titaniumMint, lockShift * 0.55) * ctrGlow * 0.72;
        }

        gl_FragColor = vec4(col, uAlpha);
      }
    `,
  });

  const bgScene = new THREE.Scene();
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  function updateSubFrame(t) {
    const active = t < IT.bam + 0.08;
    const fadeOut = 1 - E.in(prog(t, IT.bam - 0.04, IT.bam + 0.04));
    bgMat.uniforms.uTime.value = t;
    bgMat.uniforms.uAlpha.value = active ? fadeOut : 0;
  }

  return { bgScene, bgMat, updateSubFrame };
}

// ============================================================================
// 4. 3D CAMERA CHOREOGRAPHY:
//    - Act 1 & 2 (0.00s – 2.815s): Clean 1:1 framing + subtle push on Verify click
//    - Act 3 Whip-Cut (2.82s): Hard cut to angled 3D macro of Nova Arcade Gate header
//      → smooth 3D pull-back across the 3 security checks → @Verified role reveal
//      → punchy 3D zoom-in (4.92s–5.20s) straight into the studio product window!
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

const PRE_WHIP_KEYS = [
  IK(0.00,  [960, 540], D0 * 1.05, 0.0, 0.0, 0.0),
  IK(0.95,  [960, 540], D0 * 1.00, 0.0, 0.0, 0.0),
  IK(1.85,  [960, 540], D0 * 1.00, 0.0, 0.0, 0.0),
  IK(2.46,  [960, 540], D0 * 0.96, 0.0, 0.4, 0.0),
  IK(2.815, [960, 540], D0 * 0.88, 0.0, 0.7, 0.0),
];

const POST_WHIP_KEYS = [
  IK(2.82,  [840, 520], D0 * 0.64,  5.0, -1.8, 1.2),
  IK(3.46,  [960, 535], D0 * 0.86,  1.8,  0.6, 0.8),
  IK(4.25,  [960, 540], D0 * 0.96, -2.2,  1.4, 0.6),
  IK(5.06,  [960, 540], D0 * 0.92, -0.8,  0.8, 0.6),
  IK(5.42,  [960, 555], D0 * 0.50,  0.0,  0.0, 1.2),
];

export function getIntroCameraKeys(t) {
  return t < IT.whipMacro ? PRE_WHIP_KEYS : POST_WHIP_KEYS;
}
