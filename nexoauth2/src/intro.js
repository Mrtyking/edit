// Apple White Studio 3D Intro (0.00s – 5.42s), unified 1:1 with NexOAuth2's studio aesthetic:
//   Act 1 (0.18s – 1.24s): Clean Apple white studio sweep + precision Trim-Paths crimson vector trace
//                          of the official NexOAuth2 emblem → solid metallic mark + "#1D1D1F / #E3121E" wordmark
//   Act 2 (1.24s – 2.82s): [Emblem] & "NexOAuth2" part cleanly as 5 luminous crimson bars expand and cool
//                          center-out into elevated porcelain Apple glass pills; hand cursor clicks "Verify"
//   Act 3 (2.82s – 5.42s): Sculptural Apple White Porcelain Dynamic Capsule ("Nova Arcade") + Apple-Pay
//                          emerald check + "#1D1D1F" Keynote headline → seamless 3D glide into "nexoauth2" search!
import * as THREE from 'three';
import { C, E, clamp, lerp, prog, rr, rgba, font, sora, txt, ICON, logo, ES, tr } from './lib.js';
import { DEMO, serverIcon, checkMark } from './ui.js';
import { searchDraw } from './search.js';

export const IW = 1920, IH = 1080;

export const IT = {
  trace: [0.18, 0.54],       // bi-directional Trim Paths crimson trace from bottom-left (7:30) meeting at top-right (1:30)
  solidEmblem: [0.57, 0.84], // hollow crimson outline holds cleanly, then fills smoothly into solid NexOAuth2 emblem
  leadSpark: [0.37, 0.63],   // soft ghost crescent -> crisp charcoal '(' morphing into 'N'
  wordIn: [0.56, 0.98],      // blurred-edge optical focus wipe of "NexOAuth2" while lockup glides left
  lockSlide: [0.36, 0.98],   // entire [Emblem + Wordmark] glides smoothly from center to balanced lockup
  splitStart: 1.24,          // 5 luminous crimson pills expand between [Emblem] and "NexOAuth2"
  splitSpan: [1.24, 1.84],   // row expands pushing [Emblem] left & "NexOAuth2" right off-screen
  pillCool: 1.78,            // crimson energy bars cool CENTER-OUT into elevated white porcelain glass pills
  handIn: [1.98, 2.42],      // crisp pointer hand rises onto center "Verify" pill
  pillClick: 2.46,           // hand clicks "Verify" → center pill ignites into NexOAuth2 crimson hero button!
  whipMacro: 2.82,           // smooth Apple-style 3D cut to White Porcelain Dynamic Capsule!
  ringLock: 3.38,            // Apple-Pay style concentric security ring snaps to ✓ Verified
  headIn: 3.48,              // Apple Keynote "#1D1D1F / #E3121E" headline rises cleanly
  pillsIn: 3.72,             // 3 minimal Apple studio capability pills glide in
  pushOut: 5.08,             // 3D camera pushes smoothly into the 5.42s floating search pill
  bam: 5.42,                 // seamless studio hand-off onto the floating "nexoauth2" search bar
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

// Clean white gloved hand pointer with crisp dark studio contour & soft elevation shadow
const HAND_PATH = new Path2D(
  'M 0 0 L 0 13.5 L -3.4 10.6 C -4.6 9.6 -6.4 10.2 -6.8 11.7 C -7.1 12.7 -6.7 13.7 -5.9 14.4 L 1.2 21.8 C 2.7 23.3 4.8 24.2 7.0 24.2 L 12.6 24.2 C 16.4 24.2 19.4 21.2 19.4 17.4 L 19.4 9.8 C 19.4 8.3 18.2 7.1 16.7 7.1 C 16.0 7.1 15.4 7.4 14.9 7.8 C 14.6 6.5 13.5 5.6 12.1 5.6 C 11.4 5.6 10.7 5.9 10.2 6.4 C 9.9 5.1 8.8 4.2 7.4 4.2 C 6.6 4.2 5.9 4.5 5.4 5.1 L 5.4 0 C 5.4 -1.5 4.2 -2.7 2.7 -2.7 C 1.2 -2.7 0 -1.5 0 0 Z'
);

export function drawHandCursor(ctx, x, y, prs = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const sc = 1.68 * (1 - 0.11 * prs);
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.translate(-2.7, 2.0);
  ctx.shadowColor = 'rgba(20, 20, 28, 0.28)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#FFFFFF';
  ctx.fill(HAND_PATH);
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = '#1D1D1F';
  ctx.lineWidth = 1.75;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke(HAND_PATH);
  ctx.restore();
}

// ============================================================================
// Exact Vector Trim-Paths Contours of Official NexOAuth2 Emblem (552×640 space)
//   Draws cleanly on Apple White Studio in vibrant NexOAuth2 Crimson + Gunmetal!
// ============================================================================
const LOGO_SHAPES = [
  // Clockwise wave from bottom-left (7:30 -> 9:00 -> 10:30 -> 1:30):
  { kind: 'red',  t0: 0.00, t1: 0.36, pts: [[268, 634], [14, 468], [76, 424], [268, 535], [268, 634]] },
  { kind: 'red',  t0: 0.14, t1: 0.52, pts: [[4, 449], [4, 165], [68, 203], [68, 412], [4, 449]] },
  { kind: 'dark', t0: 0.18, t1: 0.60, pts: [[95, 405], [95, 205], [136, 178], [246, 304], [206, 332], [150, 265], [150, 438], [95, 405]] },
  { kind: 'red',  t0: 0.36, t1: 0.76, pts: [[16, 150], [267, 4], [267, 81], [75, 192], [16, 150]] },

  // Counter-clockwise wave from bottom-left (7:00 -> 4:30 -> center -> 3:00 -> 1:30):
  { kind: 'red',  t0: 0.03, t1: 0.40, pts: [[284, 634], [538, 468], [476, 424], [284, 535], [284, 634]] },
  { kind: 'dark', t0: 0.20, t1: 0.72, pts: [
    [276, 512], [178, 452], [182, 404], [212, 360], [284, 302], [302, 272], [290, 246], [264, 242],
    [242, 264], [212, 234], [252, 207], [298, 210], [335, 235], [348, 274], [336, 316], [294, 356],
    [230, 418], [342, 418], [373, 448], [276, 512],
  ] },
  { kind: 'red',  t0: 0.30, t1: 0.68, pts: [[548, 449], [548, 165], [484, 203], [484, 412], [548, 449]] },
  { kind: 'dark', t0: 0.44, t1: 0.88, pts: [
    [398, 440], [312, 372], [350, 342], [394, 376], [394, 232], [276, 162], [196, 208],
    [158, 165], [276, 114], [455, 205], [455, 405], [398, 440],
  ] },

  // Final closing bar at top-right (1:30):
  { kind: 'red',  t0: 0.62, t1: 1.00, pts: [[285, 4], [536, 150], [477, 192], [285, 81], [285, 4]] },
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

function strokeTrimmedShapes(ctx, traceP, filterKind = null) {
  for (const sh of LOGO_SHAPES) {
    if (filterKind && sh.kind !== filterKind) continue;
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

export function drawExactEmblemTrace(ctx, cx, cy, h, traceP, fadeOut, mono = '29, 29, 34') {
  const alpha = clamp(traceP * 6.5) * (1 - fadeOut);
  if (alpha <= 0.004) return;

  const scale = h / 640;
  ctx.save();
  ctx.translate(cx - 275 * scale, cy - 313 * scale);
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft crimson studio bloom halo behind the 6 outer hexagon bars
  ctx.save();
  ctx.shadowColor = `rgba(227, 18, 30, ${0.55 * alpha})`;
  ctx.shadowBlur = 24;
  ctx.strokeStyle = `rgba(255, 56, 68, ${0.32 * alpha})`;
  ctx.lineWidth = 15.0;
  strokeTrimmedShapes(ctx, traceP, 'red');
  ctx.restore();

  // Crisp NexOAuth2 Crimson stroke on the 6 outer hexagon bars
  ctx.save();
  ctx.shadowColor = `rgba(227, 18, 30, ${0.35 * alpha})`;
  ctx.shadowBlur = 8;
  ctx.strokeStyle = `rgba(227, 18, 30, ${0.96 * alpha})`;
  ctx.lineWidth = 7.6;
  strokeTrimmedShapes(ctx, traceP, 'red');
  ctx.restore();

  // Crisp Deep Graphite-Crimson stroke on the 3 inner N2 monogram shapes (high contrast on white!)
  ctx.save();
  ctx.shadowColor = `rgba(${mono}, ${0.22 * alpha})`;
  ctx.shadowBlur = 8;
  ctx.strokeStyle = `rgba(${mono}, ${0.92 * alpha})`;
  ctx.lineWidth = 7.2;
  strokeTrimmedShapes(ctx, traceP, 'dark');
  ctx.restore();

  // Fine crimson laser highlight along inner N2 strokes
  ctx.save();
  ctx.strokeStyle = `rgba(227, 18, 30, ${0.55 * alpha})`;
  ctx.lineWidth = 2.6;
  strokeTrimmedShapes(ctx, traceP, 'dark');
  ctx.restore();

  ctx.restore();
}

// ============================================================================
// ACT 1 & ACT 2 PANEL (0.14s – 2.82s) ON APPLE WHITE STUDIO:
//   Trim-Paths Trace → Solid Emblem + '(' Crescent → "#1D1D1F / #E3121E" Wordmark
//   → 5 Crimson-to-Porcelain Apple Glass Pills → Hand Clicks "Verify"!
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

  const slideP = E.inOut(prog(t, IT.lockSlide[0], IT.lockSlide[1]));
  const startEmblemCX = 922;
  const lockedEmblemCX = baseLeft + lw * 0.5;
  const preSplitEmblemCX = lerp(startEmblemCX, lockedEmblemCX, slideP);
  const preSplitWordLeftX = preSplitEmblemCX + lw * 0.5 + LK.gap;

  const splitP = E.outQuint(prog(t, IT.splitSpan[0], IT.splitSpan[1]));
  const fullRowW = PILL_ITEMS.length * PILL_W + (PILL_ITEMS.length - 1) * PILL_GAP;
  const gapExpand = splitP * (fullRowW + 640);

  const emblemCX = lerp(preSplitEmblemCX, 960 - gapExpand * 0.5 - lw * 0.6, splitP);
  const wordLeftX = lerp(preSplitWordLeftX, 960 + gapExpand * 0.5 + 24, splitP);
  const gapLeft = emblemCX + lw * 0.5 + 22;
  const gapRight = wordLeftX - 22;

  // ---- 1. Official Emblem: Precision Trim-Paths Trace → Solid 3D Metallic Mark with Studio Shadow
  if (emblemCX > -150) {
    const traceP = prog(t, IT.trace[0], IT.trace[1]);
    const solidP = E.inOut(prog(t, IT.solidEmblem[0], IT.solidEmblem[1]));
    const traceFade = E.inOut(prog(t, IT.solidEmblem[0] + 0.05, IT.solidEmblem[1] + 0.06));

    if (solidP > 0.005) {
      ctx.save();
      ctx.shadowColor = `rgba(20, 20, 28, ${0.18 * solidP})`;
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 10;
      logo(ctx, emblemCX, LK.cy, LK.logoH, {
        glow: 0.55 * solidP,
        shine: prog(t, 0.72, 1.20),
        alpha: solidP * (ES ? 1 : E.inOut(clamp((emblemCX - 90) / 300))),
      });
      ctx.restore();
    }
    if (traceP > 0 && traceFade < 0.995) {
      drawExactEmblemTrace(ctx, emblemCX, LK.cy, LK.logoH, traceP, traceFade);
    }
  }

  // ---- 2. Crisp Graphite Crescent '(' (0.37s..0.63s) Morphing Into "#1D1D1F" 'N'
  if (t >= IT.leadSpark[0] && t <= IT.leadSpark[1]) {
    const crGrow = E.inOut(prog(t, IT.leadSpark[0], 0.555));
    const crOut = E.inOut(prog(t, 0.555, IT.leadSpark[1]));
    const crA = clamp(crGrow * 1.15) * (1 - crOut);
    if (crA > 0.008) {
      const cx = wordLeftX + lerp(16, 6, crOut);
      const rOuter = lerp(22, 29, crGrow);
      const belly = lerp(3.5, 8.5, crGrow);
      const blurPx = lerp(5.5, 0.6, crGrow);

      ctx.save();
      ctx.globalAlpha *= crA;
      ctx.filter = blurPx > 0.9 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
      ctx.beginPath();
      ctx.arc(cx + rOuter, LK.cy, rOuter, Math.PI * 0.58, Math.PI * 1.42);
      ctx.arc(cx + rOuter + belly, LK.cy, rOuter - 1.0, Math.PI * 1.35, Math.PI * 0.65, true);
      ctx.closePath();
      ctx.fillStyle = '#1D1D1F';
      ctx.fill();
      ctx.filter = 'none';
      ctx.restore();
    }
  }

  // ---- 3. "NexOAuth2" Optical Blur-to-Sharp Wipe ("NexO" #1D1D1F + "Auth2" #E3121E)
  const wProg = E.out(prog(t, IT.wordIn[0], IT.wordIn[1]));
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

    const gInk = wb.createLinearGradient(0, 70, 0, 170);
    gInk.addColorStop(0, '#1D1D1F');
    gInk.addColorStop(1, '#3A3A3E');
    wb.fillStyle = gInk;
    wb.fillText('NexO', slideX, 122);

    const gRed = wb.createLinearGradient(0, 70, 0, 170);
    gRed.addColorStop(0, '#FF3B44');
    gRed.addColorStop(1, '#DF1220');
    wb.fillStyle = gRed;
    wb.fillText('Auth2', slideX + nexoW, 122);

    const revX = 40 + (ww + 75) * wProg;

    if (wProg < 0.98) {
      const bb = WORD_BLUR_BUF.getContext('2d');
      bb.setTransform(1, 0, 0, 1, 0, 0);
      bb.clearRect(0, 0, 920, 240);
      bb.filter = 'blur(6.5px)';
      bb.drawImage(WORD_BUF, 0, 0);
      bb.filter = 'none';
      bb.globalCompositeOperation = 'destination-in';
      const bg = bb.createLinearGradient(0, 0, 920, 0);
      bg.addColorStop(0, 'rgba(0,0,0,0)');
      bg.addColorStop(clamp((revX - 70) / 920), 'rgba(0,0,0,0)');
      bg.addColorStop(clamp((revX - 16) / 920), 'rgba(0,0,0,0.75)');
      bg.addColorStop(clamp((revX + 32) / 920), 'rgba(0,0,0,0)');
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      bb.fillStyle = bg;
      bb.fillRect(0, 0, 920, 240);
      bb.globalCompositeOperation = 'source-over';
    }

    wb.globalCompositeOperation = 'destination-in';
    const mg = wb.createLinearGradient(0, 0, 920, 0);
    mg.addColorStop(0, 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX - 54) / 920), 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX + 8) / 920), 'rgba(0,0,0,0)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    wb.fillStyle = mg;
    wb.fillRect(0, 0, 920, 240);
    wb.globalCompositeOperation = 'source-over';

    ctx.save(); if (!ES) ctx.globalAlpha *= E.inOut(clamp((1400 - wordLeftX) / 300));
    ctx.drawImage(WORD_BUF, wordLeftX - 40, LK.cy - 120);
    if (wProg < 0.98) {
      ctx.save();
      ctx.globalAlpha = 0.72 * (1 - prog(wProg, 0.85, 0.98));
      ctx.drawImage(WORD_BLUR_BUF, wordLeftX - 40, LK.cy - 120);
      ctx.restore();
    }
    ctx.restore();
  }

  // ---- 4. Act 2 (1.24s – 2.82s): 5 Luminous Crimson Pills Cool Center-Out Into Apple Porcelain Glass!
  if (t >= IT.splitStart && gapRight > gapLeft + 10) {
    const rowLeft = 960 - fullRowW / 2;
    const py = LK.cy - PILL_H / 2;

    ctx.save();
    // where pill i starts: side by side (English) so none ever covers another
    const from = i => 960 - PILL_W * 0.5 + (i - 2) * (ES ? 88 : PILL_W + 12);
    if (ES) {
      ctx.beginPath();
      ctx.rect(Math.max(0, gapLeft), py - 90, Math.min(IW, gapRight) - Math.max(0, gapLeft), PILL_H + 180);
      ctx.clip();
    } else {
      const lo = lerp(from(0), rowLeft, splitP), hi = lerp(from(4), rowLeft + 4 * (PILL_W + PILL_GAP), splitP) + PILL_W;
      const l = gapLeft + 8, r = gapRight - 8, k = clamp((r - l) / (hi - lo)), c = (lo + hi) / 2, half = (hi - lo) * k / 2;
      const to = clamp(c, l + half, r - half);
      if (k < 0.9995 || Math.abs(to - c) > 0.5) {
        ctx.translate(to, LK.cy); ctx.scale(k, k); ctx.translate(-c, -LK.cy);
        ctx.globalAlpha *= clamp((k - 0.05) * 4.5);
      }
    }

    PILL_ITEMS.forEach(([ic, label], i) => {
      const tBorn = IT.splitStart + 0.02 + (ES ? i * 0.084 : Math.abs(i - 2) * 0.045);
      if (t < tBorn) return;
      const pop = E.outBack(prog(t, tBorn, tBorn + 0.25), 1.25);
      const finalX = rowLeft + i * (PILL_W + PILL_GAP);
      const px = lerp(from(i), finalX, splitP);

      const distFromCenter = Math.abs(i - 2);
      const c0 = (ES ? IT.pillCool : 1.43) + distFromCenter * (ES ? 0.082 : 0.075), cool = E.inOut(prog(t, c0, c0 + (ES ? 0.30 : 0.28)));
      const heat = 1.0 - cool;

      const isHero = i === 2; // "Verify"
      const clickWave = isHero && t >= IT.pillClick ? E.outQuint(prog(t, IT.pillClick, IT.pillClick + 0.14)) : 0;
      const prs = isHero && t >= IT.pillClick && t < IT.pillClick + 0.20
        ? Math.sin(((t - IT.pillClick) / 0.20) * Math.PI)
        : 0;
      const hover = isHero && t >= (ES ? 2.18 : 1.98) ? prog(t, ES ? 2.18 : 1.98, ES ? 2.42 : 2.30) : 0;

      ctx.save();
      const sc = lerp(0.74, 1.0, clamp(pop)) * (1 - 0.06 * prs + 0.028 * clickWave);
      ctx.translate(px + PILL_W / 2, py + PILL_H / 2);
      ctx.scale(sc, sc);
      ctx.translate(-(px + PILL_W / 2), -(py + PILL_H / 2));
      if (!ES) {   // a ripple lifts each pill as it turns, then the row keeps drifting closer
        const hop = Math.sin(Math.PI * prog(t, c0 - 0.02, c0 + 0.40)), near = 1 + 0.034 * E.inOut(prog(t, 1.55, 2.80));
        ctx.translate(960, LK.cy); ctx.scale(near, near); ctx.translate(-960, -LK.cy - 17 * hop);
      }
      ctx.globalAlpha *= clamp(pop * 2.2);
      if (!ES && !isHero) { const leave = E.inOut(prog(t, 2.56, 2.81)); ctx.translate((i - 2) * 120 * leave, 0); ctx.globalAlpha *= 1 - leave; }

      // A. Cooled Elevated Apple White Porcelain Pill (ignites to NexOAuth2 Crimson when "Verify" is clicked!)
      if (heat < 0.995) {
        ctx.save();
        ctx.shadowColor = clickWave > 0.01
          ? `rgba(227, 18, 30, ${0.18 + 0.36 * clickWave})`
          : hover > 0.01
            ? `rgba(227, 18, 30, ${0.10 + 0.12 * hover})`
            : 'rgba(15, 15, 24, 0.13)';
        ctx.shadowBlur = 32 + 18 * clickWave;
        ctx.shadowOffsetY = 12 - 3 * prs;
        rr(ctx, px, py, PILL_W, PILL_H, 23);

        const gf = ctx.createLinearGradient(px, py, px, py + PILL_H);
        if (clickWave > 0.01) {
          gf.addColorStop(0, `rgb(${Math.round(lerp(255, 255, clickWave))}, ${Math.round(lerp(255, 52, clickWave))}, ${Math.round(lerp(255, 60, clickWave))})`);
          gf.addColorStop(1, `rgb(${Math.round(lerp(245, 214, clickWave))}, ${Math.round(lerp(245, 16, clickWave))}, ${Math.round(lerp(248, 28, clickWave))})`);
        } else {
          gf.addColorStop(0, '#FFFFFF');
          gf.addColorStop(1, '#F3F3F7');
        }
        ctx.fillStyle = gf;
        ctx.fill();
        ctx.restore();

        // Subtle studio border (turns crimson on hover/click)
        rr(ctx, px + 0.75, py + 0.75, PILL_W - 1.5, PILL_H - 1.5, 22.25);
        ctx.strokeStyle = clickWave > 0.01
          ? `rgba(227, 18, 30, ${0.40 + 0.55 * clickWave})`
          : hover > 0.01
            ? `rgba(227, 18, 30, ${0.16 + 0.30 * hover})`
            : 'rgba(0, 0, 0, 0.095)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Crisp NexOAuth2 Crimson icon + #1D1D1F label (switches cleanly to white on crimson click!)
        const contentA = clamp((1 - heat) * 1.45);
        ctx.save();
        ctx.globalAlpha *= contentA;
        const dispLabel = tr(label);
        font(ctx, 24.5, 600);
        const tw = ctx.measureText(dispLabel).width;
        const iw = 27, gap = 12;
        const cx0 = px + (PILL_W - (iw + gap + tw)) / 2;
        const icCol = clickWave > 0.45 ? '#FFFFFF' : '#E3121E';
        const txCol = clickWave > 0.45 ? '#FFFFFF' : '#1D1D1F';
        ICON(ctx, ic, cx0, py + PILL_H / 2 - 13.5, 27, icCol, 2.2);
        txt(ctx, dispLabel, cx0 + iw + gap, py + PILL_H / 2 + 1, 24.5, txCol, 600);
        ctx.restore();
      }

      // B. Luminous NexOAuth2 Crimson-Ruby Energy Bar Overlay (cools center-out into crisp white porcelain!)
      if (heat > 0.005) {
        ctx.save();
        ctx.globalAlpha *= heat;
        ctx.shadowColor = `rgba(227, 18, 30, ${0.42 * heat})`;
        ctx.shadowBlur = 34 * heat;
        ctx.shadowOffsetY = 8 * heat;
        rr(ctx, px, py, PILL_W, PILL_H, 23);
        const mg = ctx.createLinearGradient(px, py, px + PILL_W, py);
        mg.addColorStop(0.00, '#FF7A82');
        mg.addColorStop(0.28, '#FF2E3B');
        mg.addColorStop(0.72, '#E3121E');
        mg.addColorStop(1.00, '#A80A14');
        ctx.fillStyle = mg;
        ctx.fill();

        // Subtle inner specular highlight on the crimson energy bar
        rr(ctx, px + 1, py + 1, PILL_W - 2, PILL_H - 2, 22);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    });
    ctx.restore();

    // ---- 5. Crisp Hand Pointer Rising & Clicking Center "Verify" Pill
    const hin = ES ? IT.handIn : [1.68, 2.28];
    if (t >= hin[0]) {
      const hp = E.outQuint(prog(t, hin[0], hin[1]));
      const hx = lerp(986, 966, hp);
      const hy = lerp(742, LK.cy + 25, hp);
      const prs = t >= IT.pillClick && t < IT.pillClick + 0.20
        ? Math.sin(((t - IT.pillClick) / 0.20) * Math.PI)
        : 0;
      drawHandCursor(ctx, hx + (ES ? 0 : 40 * E.in(prog(t, 2.62, 2.80))), hy + (ES ? 0 : 60 * E.in(prog(t, 2.62, 2.80))), prs, clamp(hp * 2.2) * (ES ? 1 : 1 - prog(t, 2.64, 2.80)));
    }
  }
}

// ============================================================================
// ACT 3 PANEL (2.82s – 5.42s) ON APPLE WHITE STUDIO:
//   Elevated White Porcelain Dynamic Capsule + Apple-Pay Emerald Check
//   + "#1D1D1F / #E3121E" Keynote Headline + 3 Studio Pills
// ============================================================================
const APPLE_PILLS = [
  ['shieldcheck', 'Server-Side OAuth2'],
  ['radar', 'Anti-VPN & Alt'],
  ['users', 'Member Recovery'],
];

function drawAppleHeadline(ctx, t, cy, size) {
  const words = ES ? [
    { text: 'Cada', red: false },
    { text: 'miembro.', red: false },
    { text: 'Verificado', red: false },
    { text: 'al instante.', red: true },
  ] : [
    { text: 'Every', red: false },
    { text: 'member.', red: false },
    { text: 'Instantly', red: false },
    { text: 'verified.', red: true },
  ];
  const sz = size || (ES ? 70 : 78);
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
    if (!ES && p < 0.995) ctx.filter = `blur(${((1 - p) * 11 * ctx.getTransform().a).toFixed(1)}px)`;
    ctx.globalAlpha *= Math.pow(clamp(p * 1.15), 1.3);

    const g = ctx.createLinearGradient(0, cy - sz * 0.92, 0, cy + 6);
    if (w.red) {
      g.addColorStop(0, '#FF3B44');
      g.addColorStop(0.55, '#E3121E');
      g.addColorStop(1, '#BD0D18');
    } else {
      g.addColorStop(0, '#1D1D1F');
      g.addColorStop(1, '#3A3A3E');
    }
    ctx.fillStyle = g;
    ctx.fillText(w.text, px, cy + yOff);
    ctx.restore();

    px += widths[i] + sp;
  });
}

// a block of the sheet arriving: it rises a few pixels while coming into focus
function enter(ctx, p, rise, draw) {
  if (p <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= clamp(p * 1.25);
  if (p < 0.992) ctx.filter = `blur(${((1 - p) * 9 * Math.abs(ctx.getTransform().a)).toFixed(1)}px)`;
  ctx.translate(0, (1 - p) * rise);
  draw();
  ctx.restore();
}
// a soft spring that starts from rest and overshoots just a touch
const spring = x => x <= 0 ? 0 : 1 - Math.exp(-11 * x) * (Math.cos(9.5 * x) + 1.158 * Math.sin(9.5 * x));

export function drawPromptPanel(ctx, t) {
  if (ES) return drawPromptPanelES(ctx, t);
  if (t < IT.whipMacro - 0.02 || t > IT.bam + 0.08) return;

  const lockP = E.outBack(prog(t, IT.ringLock, IT.ringLock + 0.40), 1.5);
  const lockMix = E.inOut(prog(t, IT.ringLock - 0.04, IT.ringLock + 0.28));
  const pulse = t >= IT.ringLock ? Math.exp(-(t - IT.ringLock) * 4.8) : 0;

  const cw = 660, ch = 492, cx = 960 - cw / 2, cy = 336, r = 52, BIG = 1.14;
  // the clicked button (same size and place as in the act before) grows into the sheet
  const gw0 = spring(t - IT.whipMacro), gh0 = spring(t - IT.whipMacro - 0.035);
  const W0 = PILL_W * 1.028, H0 = PILL_H * 1.028;
  // the way out: content leaves first, then the sheet folds into the search pill (PILL = where that pill sits at the hand-off)
  const PILL = { w: 344, h: 56, mid: 533 };
  const stay = 1 - E.inOut(prog(t, 4.99, 5.17)), fold = E.inOut(prog(t, 5.05, 5.39)), asPill = E.inOut(prog(t, 5.24, 5.405));
  const sw = lerp(lerp(W0, cw * BIG, gw0) * (1 + 0.012 * pulse), PILL.w, fold), sh = lerp(lerp(H0, ch * BIG, gh0) * (1 + 0.012 * pulse), PILL.h, fold);
  const mid = lerp(lerp(540, 616, E.inOut(prog(t, IT.headIn - 0.26, IT.headIn + 0.40))), PILL.mid, fold);
  const sx = 960 - sw / 2, sy = mid - sh / 2, sr = lerp(lerp(23.6, r * BIG, clamp(gh0)), PILL.h / 2, fold);
  const white = E.inOut(prog(t, IT.whipMacro + 0.005, IT.whipMacro + 0.21));

  ctx.save();
  if (t >= IT.headIn - 0.02 && stay > 0.005) { ctx.save(); ctx.globalAlpha *= stay; drawAppleHeadline(ctx, t, 268 - 46 * (1 - stay), 74); ctx.restore(); }

  // shell: crimson turns into porcelain while it opens
  ctx.save();
  ctx.shadowColor = white < 0.5 ? `rgba(227, 18, 30, ${0.50 * (1 - white * 2) + 0.12})` : `rgba(18, 18, 30, ${0.10 + 0.07 * white})`;
  ctx.shadowBlur = lerp(50, 90, white); ctx.shadowOffsetY = lerp(12, 36, white);
  rr(ctx, sx, sy, sw, sh, sr);
  const body = ctx.createLinearGradient(sx, sy, sx, sy + sh);
  body.addColorStop(0, '#FFFFFF'); body.addColorStop(1, '#F7F7FA');
  ctx.fillStyle = body; ctx.fill();
  if (fold > 0.01) { ctx.shadowColor = 'transparent'; ctx.globalAlpha *= fold; ctx.fillStyle = '#ECECEF'; ctx.fill(); }
  ctx.restore();
  if (white < 0.995) {
    ctx.save(); ctx.globalAlpha *= 1 - white; rr(ctx, sx, sy, sw, sh, sr);
    const red = ctx.createLinearGradient(sx, sy, sx, sy + sh); red.addColorStop(0, '#FF343C'); red.addColorStop(1, '#D6101C');
    ctx.fillStyle = red; ctx.fill(); ctx.restore();
  }
  rr(ctx, sx + 0.75, sy + 0.75, sw - 1.5, sh - 1.5, sr - 0.75);
  ctx.strokeStyle = `rgba(0, 0, 0, ${0.07 * white})`; ctx.lineWidth = 1.5; ctx.stroke();

  // the button's own label dissolves into the opening shape
  const lab = 1 - prog(t, IT.whipMacro, IT.whipMacro + 0.11);
  if (lab > 0.01) {
    ctx.save(); ctx.globalAlpha *= lab; ctx.translate(960, mid); ctx.scale(1.028, 1.028);
    font(ctx, 24.5, 600); const tw = ctx.measureText('Verify').width, x0 = -(27 + 12 + tw) / 2;
    ICON(ctx, 'shieldcheck', x0, -13.5, 27, '#FFFFFF', 2.2); txt(ctx, 'Verify', x0 + 39, 1, 24.5, '#FFFFFF', 600);
    ctx.restore();
  }

  // ---- content, clipped to the shell as it opens
  ctx.save();
  rr(ctx, sx, sy, sw, sh, sr); ctx.clip();
  ctx.globalAlpha *= stay;
  const k = BIG * lerp(0.90, 1, clamp(gw0)) * lerp(0.9, 1, stay);
  ctx.translate(960, mid); ctx.scale(k, k); ctx.translate(-960, -(cy + ch / 2));

  const lx = 960, ly = cy + 112;
  // soft light behind the mark: brand red while checking, emerald once verified
  const halo = (rgb, a) => { if (a <= 0.01) return; const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 250); g.addColorStop(0, `rgba(${rgb}, ${0.13 * a})`); g.addColorStop(1, `rgba(${rgb}, 0)`); ctx.fillStyle = g; ctx.fillRect(cx, cy, cw, ch); };
  halo('227, 18, 30', (1 - lockMix) * white);
  halo('34, 197, 94', lockMix * (0.85 + 0.9 * pulse));

  // ---- our emblem inside a progress ring
  const R = 82;
  const mark = E.outQuint(prog(t, IT.whipMacro + 0.15, IT.whipMacro + 0.58));
  enter(ctx, mark, 0, () => {
  ctx.translate(lx, ly); ctx.scale(0.62 + 0.38 * mark, 0.62 + 0.38 * mark); ctx.translate(-lx, -ly);
  ctx.save();
  const base = ctx.globalAlpha;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(lx, ly, R, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)'; ctx.lineWidth = 5; ctx.stroke();
  const sweep = E.inOut(prog(t, IT.whipMacro + 0.04, IT.ringLock));
  ctx.beginPath(); ctx.arc(lx, ly, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.04, sweep));
  ctx.strokeStyle = '#E3121E'; ctx.lineWidth = 5; ctx.globalAlpha = base * (1 - lockMix); ctx.stroke();
  if (lockMix > 0.01) {
    ctx.globalAlpha = base * lockMix; ctx.beginPath(); ctx.arc(lx, ly, R, 0, Math.PI * 2); ctx.strokeStyle = '#22C55E'; ctx.stroke();
    if (pulse > 0.02) { ctx.globalAlpha = base * 0.5 * pulse; ctx.beginPath(); ctx.arc(lx, ly, R + (1 - pulse) * 34, 0, Math.PI * 2); ctx.lineWidth = 2.4; ctx.stroke(); }
  }
  ctx.restore();
  if (stay > 0.005) logo(ctx, lx, ly, 126 * (1 + 0.045 * pulse), { alpha: stay, shine: prog(t, IT.ringLock + 0.06, IT.ringLock + 0.85) });

  });

  // emerald badge snaps onto the ring
  if (t >= IT.ringLock) {
    const k = Math.max(0, lockP);
    ctx.save(); ctx.translate(lx + 60, ly + 58); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.shadowColor = 'rgba(34, 197, 94, 0.40)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 4;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2);
    const eg = ctx.createLinearGradient(-18, -18, 18, 18); eg.addColorStop(0, '#34D399'); eg.addColorStop(1, '#16A34A');
    ctx.fillStyle = eg; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    checkMark(ctx, 0, 0, 11, '#FFFFFF', E.out(prog(t, IT.ringLock + 0.04, IT.ringLock + 0.28)), 3.4);
    ctx.restore();
  }

  const rise = k => E.outQuint(prog(t, IT.whipMacro + k + 0.05, IT.whipMacro + k + 0.51));

  // ---- title and subtitle cross-fade from checking to verified
  const line = (s, y, size, color, a, dy, head) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; if (head) sora(ctx, size, 700); else font(ctx, size, 600); ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 960, y + dy); ctx.restore(); };
  const before = 1 - clamp(lockMix * 2), after = clamp(lockMix * 2 - 1);
  enter(ctx, rise(0.15), 26, () => {
  line('Verifying…', cy + 240, 36, '#1D1D1F', before, 0, true);
  line('Verified', cy + 240, 36, '#1D1D1F', after, (1 - after) * 10, true);
  });
  enter(ctx, rise(0.20), 24, () => {
  line('Checking your Discord session', cy + 280, 19, '#6E6E73', before, 0, false);
  line('Your @Verified role is active', cy + 280, 19, '#6E6E73', after, (1 - after) * 8, false);

  });

  // ---- grouped list, iOS style: each check lands on its own tick
  const rows = [['discord', 'Discord account', 'Confirmed'], ['mail', 'Email address', 'Verified'], ['radar', 'VPN and alt signals', 'Clear']];
  const gx = cx + 36, gw = cw - 72, gy = cy + 314, rh = 48;
  enter(ctx, rise(0.24), 30, () => { rr(ctx, gx, gy, gw, rh * 3 + 8, 24); ctx.fillStyle = '#F1F1F5'; ctx.fill(); });
  rows.forEach(([ic, label, value], i) => enter(ctx, rise(0.28 + i * 0.055), 28, () => {
    const y = gy + 4 + i * rh + rh / 2;
    const at = IT.pillsIn + i * 0.075;
    const done = E.outQuint(prog(t, at, at + 0.30));
    if (i) { ctx.fillStyle = 'rgba(0, 0, 0, 0.07)'; ctx.fillRect(gx + 62, y - rh / 2, gw - 82, 1); }
    ICON(ctx, ic, gx + 24, y - 10, 20, ic === 'discord' ? '#5865F2' : '#E3121E', 2.1);
    txt(ctx, label, gx + 62, y + 0.5, 17, '#1D1D1F', 700);
    const mx = gx + gw - 32;
    if (done < 0.99) { ctx.save(); ctx.globalAlpha *= 1 - done; ctx.beginPath(); ctx.arc(mx, y, 10, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(0, 0, 0, 0.14)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    if (done > 0.01) {
      ctx.save(); ctx.globalAlpha *= done;
      txt(ctx, value, mx - 22 + (1 - done) * 8, y + 0.5, 15.5, '#15803D', 700, 'right');
      ctx.translate(mx, y); ctx.scale(0.6 + 0.4 * done, 0.6 + 0.4 * done);
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fillStyle = '#22C55E'; ctx.fill();
      checkMark(ctx, 0, 0, 6, '#FFFFFF', done, 2.4);
      ctx.restore();
    }
  }));

  ctx.restore();

  // the real search pill, drawn in place, so the swap to its own panel cannot be seen
  if (asPill > 0.005) {
    const q = PILL.w / 380;
    ctx.save(); ctx.globalAlpha *= asPill; ctx.translate(960 - 550 * q, PILL.mid - 250 * q); ctx.scale(q, q); searchDraw(ctx, 5.40); ctx.restore();
  }
  ctx.restore();
}

// previous capsule design, still used by the Spanish version
function drawPromptPanelES(ctx, t) {
  if (t < IT.whipMacro - 0.02 || t > IT.bam + 0.08) return;

  const capIn = E.outExpo(prog(t, IT.whipMacro, IT.whipMacro + 0.48));
  const lockP = E.outBack(prog(t, IT.ringLock, IT.ringLock + 0.36), 1.45);
  const lockMix = E.inOut(prog(t, IT.ringLock - 0.04, IT.ringLock + 0.26));
  const pulse = t >= IT.ringLock ? Math.exp(-(t - IT.ringLock) * 4.8) : 0;

  const cw = lerp(650, 770, E.inOut(prog(t, IT.ringLock - 0.08, IT.ringLock + 0.34)));
  const ch = 128;
  const cx = 960 - cw / 2;
  const cy = lerp(520, 562, E.inOut(prog(t, IT.headIn - 0.06, IT.headIn + 0.48)));
  const r = ch / 2;

  ctx.save();

  // ---- 1. Apple Keynote Headline Above the Capsule (3.48s+)
  if (t >= IT.headIn - 0.02) {
    drawAppleHeadline(ctx, t, 428);
  }

  // ---- 2. Sculptural Elevated Apple White Porcelain Dynamic Capsule
  ctx.save();
  const cScale = lerp(0.90, 1.0, capIn) * (1 + 0.018 * pulse);
  ctx.translate(960, cy + ch / 2);
  ctx.scale(cScale, cScale);
  ctx.translate(-960, -(cy + ch / 2));

  // Soft Apple multi-layered studio shadow
  ctx.save();
  ctx.shadowColor = lockMix > 0.5
    ? `rgba(18, 40, 28, ${0.14 + 0.10 * pulse})`
    : 'rgba(15, 15, 24, 0.15)';
  ctx.shadowBlur = 54 + 18 * pulse;
  ctx.shadowOffsetY = 18;
  rr(ctx, cx, cy, cw, ch, r);
  const bodyG = ctx.createLinearGradient(cx, cy, cx, cy + ch);
  bodyG.addColorStop(0, '#FFFFFF');
  bodyG.addColorStop(1, '#F6F6FA');
  ctx.fillStyle = bodyG;
  ctx.fill();
  ctx.restore();

  // Subtle internal mint/crimson soft radial tint on right end
  ctx.save();
  rr(ctx, cx, cy, cw, ch, r);
  ctx.clip();
  const ringGlow = ctx.createRadialGradient(cx + cw - 74, cy + ch / 2, 0, cx + cw - 74, cy + ch / 2, 165);
  if (lockMix > 0.01) {
    ringGlow.addColorStop(0, `rgba(34, 197, 94, ${0.11 * lockMix + 0.10 * pulse})`);
  } else {
    ringGlow.addColorStop(0, 'rgba(227, 18, 30, 0.08)');
  }
  ringGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = ringGlow;
  ctx.fillRect(cx, cy, cw, ch);
  ctx.restore();

  // Precision 1.5px studio border rim
  rr(ctx, cx + 0.75, cy + 0.75, cw - 1.5, ch - 1.5, r - 0.75);
  ctx.strokeStyle = lockMix > 0.5 ? 'rgba(34, 197, 94, 0.28)' : 'rgba(0, 0, 0, 0.075)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Left: Discord Server Squircle Icon + Badge
  const ix = cx + 26, iy = cy + (ch - 72) / 2;
  ctx.save();
  ctx.translate(ix, iy);
  ctx.scale(72 / 39, 72 / 39);
  serverIcon(ctx, 0, 0, 39);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(ix + 62, iy + 62, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(ix + 62, iy + 62, 11.5, 0, Math.PI * 2);
  ctx.fillStyle = '#5865F2';
  ctx.fill();
  ICON(ctx, 'discord', ix + 55, iy + 55, 14, '#FFFFFF');

  const tx0 = ix + 94;
  sora(ctx, 26, 700);
  ctx.fillStyle = '#1D1D1F';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(DEMO.server, tx0, cy + ch / 2 - 14);

  const statusLabel = lockMix > 0.5
    ? 'Identity confirmed  ·  @Verified role active'
    : 'Verifying Discord OAuth2 session…';
  txt(ctx, statusLabel, tx0, cy + ch / 2 + 18, 16, lockMix > 0.5 ? '#15803D' : '#6E6E73', 600);

  // Right: Apple-Pay Concentric Ring → Crisp Emerald Check!
  const rx = cx + cw - 68, ry = cy + ch / 2;
  if (t < IT.ringLock) {
    const spin = (t - IT.whipMacro) * 7.2;
    ctx.save();
    ctx.translate(rx, ry);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.07)';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 30, spin, spin + Math.PI * 1.25);
    ctx.strokeStyle = '#E3121E';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 21, -spin * 1.3, -spin * 1.3 + Math.PI * 0.9);
    ctx.strokeStyle = '#5865F2';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(rx, ry);
    const rSc = clamp(lockP);
    ctx.scale(lerp(0.78, 1.0, rSc), lerp(0.78, 1.0, rSc));

    if (pulse > 0.02) {
      ctx.beginPath();
      ctx.arc(0, 0, 32 + (1 - pulse) * 22, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(34, 197, 94, ${0.48 * pulse})`;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    ctx.shadowColor = 'rgba(34, 197, 94, 0.35)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    const eg = ctx.createLinearGradient(-24, -24, 24, 24);
    eg.addColorStop(0, '#34D399');
    eg.addColorStop(1, '#16A34A');
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    checkMark(ctx, 0, 0, 15, '#FFFFFF', E.out(prog(t, IT.ringLock + 0.04, IT.ringLock + 0.28)), 3.8);
    ctx.restore();
  }

  ctx.restore(); // end capsule transform

  // ---- 3. Three Minimalist Apple Studio Pills Below Capsule (3.72s+, matching search.js pills!)
  if (t >= IT.pillsIn) {
    const pw = 232, ph = 44, pgap = 16;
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
      ctx.shadowColor = 'rgba(15, 15, 24, 0.06)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      rr(ctx, px, py + ySlide, pw, ph, 22);
      ctx.fillStyle = '#EFEFF4';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      rr(ctx, px + 0.5, py + ySlide + 0.5, pw - 1, ph - 1, 21.5);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const dispLabel = tr(label);
      font(ctx, 15, 700);
      const tw = ctx.measureText(dispLabel).width;
      const iw = 18, igap = 9;
      const lx = px + (pw - (iw + igap + tw)) / 2;
      ICON(ctx, ic, lx, py + ySlide + (ph - 18) / 2, 18, '#E3121E', 2.1);
      txt(ctx, dispLabel, lx + iw + igap, py + ySlide + ph / 2 + 0.5, 15, '#1D1D1F', 700);
      ctx.restore();
    });
  }

  ctx.restore();
}

// ============================================================================
// 3. APPLE WHITE STUDIO SHADER BACKDROP:
//    Matches main.js bgP white sweep (#FFFFFF -> #EAEAEF) + delicate soft
//    NexOAuth2 crimson-rose studio light wash so it flows 1:1 into 5.42s!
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
        vec2 uv = vUv;

        // Exact Apple White Studio sweep matching main.js bgP (uDark = 0)
        vec2 p = uv - vec2(0.5, 0.6);
        p.x *= uRes.x / uRes.y;
        float r = length(p);
        vec3 col = mix(vec3(1.0), vec3(0.918, 0.918, 0.930), smoothstep(0.12, 1.15, r));

        // Delicate pearlescent crimson studio blush in upper-left that fades smoothly before 5.42s
        float fadeToSearch = 1.0 - easeInOut((t - 4.70) / 0.65);
        vec2 d1 = (uv - vec2(0.20, 1.05)) * vec2(0.85, 1.55);
        float blush = exp(-dot(d1, d1) * 3.2) * easeOut(t / 0.45) * fadeToSearch;
        col = mix(col, vec3(1.0, 0.925, 0.932), blush * 0.55);

        gl_FragColor = vec4(col, uAlpha);
      }
    `,
  });

  const bgScene = new THREE.Scene();
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  function updateSubFrame(t) {
    const active = t < IT.bam + 0.08;
    bgMat.uniforms.uTime.value = t;
    bgMat.uniforms.uAlpha.value = active ? 1 : 0;
  }

  return { bgScene, bgMat, updateSubFrame };
}

// ============================================================================
// 4. 3D CAMERA CHOREOGRAPHY:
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

const MORPH_KEYS = [
  IK(2.82,  [960, 540], D0 * 0.880,  0.0,  0.7, 0.0),
  IK(3.46,  [960, 545], D0 * 0.925,  0.0,  0.4, 0.0),
  IK(4.25,  [960, 548], D0 * 0.965, -1.1,  0.9, 0.3),
  IK(5.06,  [960, 545], D0 * 0.932, -0.3,  0.4, 0.15),
  IK(5.42,  [960, 540], D0 * 0.930,  0.0,  0.0, 0.0),
];

export function getIntroCameraKeys(t) {
  return t < IT.whipMacro ? PRE_WHIP_KEYS : ES ? POST_WHIP_KEYS : MORPH_KEYS;
}
