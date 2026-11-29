// Ultra-Hard Kinetic Intro (0.00s – 5.42s) — @mythiqmotion × @stepan.straufvfx hybrid:
//   Act 1 (0.06s – 1.26s): Fluted crimson-amber glass refraction curtain + Neon outline trace of the 6 NexOAuth2
//                          hexagon bars & N2 core → metallic emblem + white crescent morphing into "NexOAuth2"
//   Act 2 (1.26s – 2.96s): [Emblem] & "NexOAuth2" split apart as 5 blazing incandescent molten pills expand in the gap,
//                          cool into rim-lit frosted glass buttons, and a crisp white hand cursor clicks "Verify"
//   Act 3 (2.96s – 5.42s): Hard whip-zoom into the macro rim-lit top-left corner of the obsidian prompt card where
//                          "I need secure verification for my Discord." types with molten orange trailing letters,
//                          then glides in 3D to Ultra Shield 2.0 + [↑] click → 5.42s BAM on the MONTAGEM ALQUIMIA drop!
import * as THREE from 'three';
import { C, E, clamp, lerp, prog, rr, rgba, font, sora, mono, txt, ICON, logo } from './lib.js';
import { cursor } from './ui.js';

export const IW = 1920, IH = 1080;

export const IT = {
  trace: [0.08, 0.54],       // 6 hexagon bars + N2 monogram trace in blazing neon crimson-orange
  solidEmblem: [0.44, 0.68], // neon strokes ignite into solid metallic NexOAuth2 emblem
  crescent: [0.38, 0.60],    // bright white crescent '(' appears right of emblem
  wordIn: [0.50, 1.00],      // crescent unfolds smoothly into "NexOAuth2"
  splitStart: 1.26,          // 5 molten incandescent pills expand between [Emblem] and "NexOAuth2"
  splitSpan: [1.26, 1.86],   // row expands pushing [Emblem] left & "NexOAuth2" right off-screen
  pillCool: 1.84,            // molten gold-crimson pills cool into dark rim-lit glass buttons
  handIn: [2.00, 2.48],      // white hand cursor rises onto center "Verify" pill
  pillClick: 2.52,           // hand clicks "Verify" → pill blazes molten orange-crimson!
  whipMacro: 2.96,           // hard kinetic whip-cut to macro rim-lit glass prompt corner!
  boxRise: [2.94, 2.98],     // prompt panel active from whip-cut onward
  typeSpan: [3.04, 4.18],    // molten-glow typing of "I need secure verification for my Discord."
  glideRight: [3.92, 4.65],  // smooth 3D camera glide across prompt card to Ultra Shield 2.0 & [↑]
  sendClick: 5.06,           // cursor clicks glowing [↑] button → shockwave → 5.42s BAM!
  bam: 5.42,
};

const LK = { cy: 540, logoH: 122, fontSize: 102, gap: 32 };
const PILL_ITEMS = [
  ['wand', 'Builder'],
  ['bot', 'Custom Bots'],
  ['shieldcheck', 'Verify'],
  ['radar', 'Anti-VPN'],
  ['users', 'Recovery'],
];
const PILL_W = 256, PILL_H = 88, PILL_GAP = 22;

// Large dark obsidian prompt card for Act 3 (2.96s – 5.42s)
const BOX = { x: 450, y: 452, w: 1020, h: 228, r: 28 };
const PROMPT_TEXT = 'I need secure verification for my Discord.';
const SECURE_RANGE = [7, 13]; // "secure"

// Hand pointer SVG path (clean white glove pointer with dark outline, tip at (0,0), like @mythiqmotion)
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
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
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
// Helper: Neon Hexagon + N2 Monogram Progressive Stroke Trace (0.08s – 0.65s)
// ============================================================================
function drawNeonHexTrace(ctx, cx, cy, h, traceP, fadeOut) {
  const alpha = clamp(traceP * 4) * (1 - fadeOut);
  if (alpha <= 0.005) return;

  const R_out = h * 0.49;
  const R_in = h * 0.355;
  const gapAng = 0.065; // crisp corner separation between the 6 beveled red bars

  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalCompositeOperation = 'lighter';

  // Draw multi-pass neon glow (wide crimson halo → orange-red body → hot white-amber filament)
  const layers = [
    [13.0, `rgba(255, 38, 18, ${0.26 * alpha})`, 18],
    [5.2,  `rgba(255, 92, 24, ${0.68 * alpha})`, 8],
    [2.0,  `rgba(255, 226, 175, ${0.95 * alpha})`, 0],
  ];

  for (const [lw, stroke, blur] of layers) {
    ctx.save();
    if (blur > 0) {
      ctx.shadowColor = 'rgba(255, 65, 20, 0.9)';
      ctx.shadowBlur = blur;
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 6 hexagonal perimeter bars tracing sequentially clockwise (just like @mythiqmotion 00:00.250–00:00.450!)
    for (let k = 0; k < 6; k++) {
      const kp = E.out(prog(traceP, k * 0.11, k * 0.11 + 0.42));
      if (kp <= 0.01) continue;
      const a0 = (-Math.PI / 2) + k * (Math.PI / 3) + gapAng;
      const a1 = (-Math.PI / 2) + (k + 1) * (Math.PI / 3) - gapAng;

      const x0o = Math.cos(a0) * R_out, y0o = Math.sin(a0) * R_out;
      const x1o = Math.cos(a1) * R_out, y1o = Math.sin(a1) * R_out;
      const x1i = Math.cos(a1) * R_in,  y1i = Math.sin(a1) * R_in;
      const x0i = Math.cos(a0) * R_in,  y0i = Math.sin(a0) * R_in;

      const pts = [[x0o, y0o], [x1o, y1o], [x1i, y1i], [x0i, y0i], [x0o, y0o]];
      const segs = 4;
      const totSeg = kp * segs;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let s = 0; s < segs; s++) {
        const u = clamp(totSeg - s);
        if (u <= 0) break;
        ctx.lineTo(lerp(pts[s][0], pts[s + 1][0], u), lerp(pts[s][1], pts[s + 1][1], u));
      }
      ctx.stroke();
    }

    // Inner N2 geometric core filament tracing simultaneously
    const np = E.out(prog(traceP, 0.24, 0.88));
    if (np > 0.01) {
      const s = h * 0.21;
      const nPts = [[-s * 0.95, s * 0.85], [-s * 0.95, -s * 0.85], [0, s * 0.35], [0, -s * 0.65], [s * 0.95, -s * 0.15], [-s * 0.15, s * 0.85], [s * 0.95, s * 0.85]];
      const tot = np * (nPts.length - 1);
      ctx.beginPath();
      ctx.moveTo(nPts[0][0], nPts[0][1]);
      for (let j = 0; j < nPts.length - 1; j++) {
        const u = clamp(tot - j);
        if (u <= 0) break;
        ctx.lineTo(lerp(nPts[j][0], nPts[j + 1][0], u), lerp(nPts[j][1], nPts[j + 1][1], u));
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// ============================================================================
// ACT 1 & ACT 2 PANEL (0.06s – 2.96s):
//   Neon Trace → Crescent Wipe "NexOAuth2" → 5 Molten Pills Split → Hand Click!
// ============================================================================
let WORD_BUF = null;
export function drawLockupPanel(ctx, t) {
  if (t < 0.05 || t >= IT.whipMacro) return;

  sora(ctx, LK.fontSize, 700);
  const fullWord = 'NexOAuth2';
  const ww = ctx.measureText(fullWord).width;
  const lw = LK.logoH * (552 / 640);
  const baseTotal = lw + LK.gap + ww;
  const baseLeft = 960 - baseTotal / 2;

  // How wide has the 5-pill row expanded between [Emblem] and "NexOAuth2"?
  // Opens fast (E.outQuint) starting at 1.24s and pushes both [Emblem] & "NexOAuth2" completely off-screen!
  const splitP = E.outQuint(prog(t, 1.24, 1.92));
  const fullRowW = PILL_ITEMS.length * PILL_W + (PILL_ITEMS.length - 1) * PILL_GAP; // 1368 px
  const gapExpand = splitP * (fullRowW + 640);

  const emblemCX = lerp(baseLeft + lw * 0.5, 960 - gapExpand * 0.5 - lw * 0.6, splitP);
  const wordLeftX = lerp(baseLeft + lw + LK.gap, 960 + gapExpand * 0.5 + 24, splitP);
  const gapLeft = emblemCX + lw * 0.5 + 22;
  const gapRight = wordLeftX - 22;

  // ---- 1. Emblem: Neon Outline Trace (0.08s..0.54s) → Solid Metallic Emblem (0.44s..1.85s)
  if (emblemCX > -140) {
    const traceP = prog(t, IT.trace[0], IT.trace[1]);
    const solidP = E.outQuint(prog(t, IT.solidEmblem[0], IT.solidEmblem[1]));
    if (solidP > 0.01) {
      logo(ctx, emblemCX, LK.cy, LK.logoH, {
        glow: 1.05 * solidP,
        shine: prog(t, 0.70, 1.24),
        alpha: solidP,
      });
    }
    if (traceP > 0 && solidP < 0.99) {
      drawNeonHexTrace(ctx, emblemCX, LK.cy, LK.logoH, traceP, E.inOut(solidP));
    }
  }

  // ---- 2. Bright White Glowing Crescent '(' (0.38s..0.62s) morphing into "NexOAuth2"
  const crIn = E.outQuint(prog(t, IT.crescent[0], IT.crescent[0] + 0.12));
  const crOut = E.inOut(prog(t, IT.wordIn[0] + 0.04, IT.wordIn[0] + 0.22));
  const crA = crIn * (1 - crOut);
  if (crA > 0.01) {
    const cx = wordLeftX + 26;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.shadowColor = 'rgba(255, 220, 190, 0.95)';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(cx + 18, LK.cy, 30, Math.PI * 0.62, Math.PI * 1.38);
    ctx.arc(cx + 28, LK.cy, 29, Math.PI * 1.32, Math.PI * 0.68, true);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 250, 245, ${crA})`;
    ctx.fill();
    ctx.restore();
  }

  // ---- 3. "NexOAuth2" Progressive Feathered Reveal (0.50s..1.00s) & Rightward Split Exit
  const wProg = E.outExpo(prog(t, IT.wordIn[0], IT.wordIn[1]));
  if (wProg > 0.01 && wordLeftX < IW + 80) {
    if (!WORD_BUF) {
      WORD_BUF = document.createElement('canvas');
      WORD_BUF.width = 900;
      WORD_BUF.height = 240;
    }
    const wb = WORD_BUF.getContext('2d');
    wb.setTransform(1, 0, 0, 1, 0, 0);
    wb.clearRect(0, 0, 900, 240);

    sora(wb, LK.fontSize, 700);
    wb.textBaseline = 'middle';
    wb.textAlign = 'left';
    const nexoW = wb.measureText('NexO').width;
    const slideX = 40 + (1 - wProg) * -28;

    const gW = wb.createLinearGradient(0, 70, 0, 170);
    gW.addColorStop(0, '#FFFFFF');
    gW.addColorStop(1, '#E2DFE0');
    wb.fillStyle = gW;
    wb.fillText('NexO', slideX, 122);

    const gR = wb.createLinearGradient(0, 70, 0, 170);
    gR.addColorStop(0, '#FF584A');
    gR.addColorStop(1, '#E21822');
    wb.fillStyle = gR;
    wb.fillText('Auth2', slideX + nexoW, 122);

    // Soft feathered reveal wipe from left to right
    wb.globalCompositeOperation = 'destination-in';
    const revX = 40 + (ww + 90) * wProg;
    const mg = wb.createLinearGradient(0, 0, 900, 0);
    mg.addColorStop(0, 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX - 55) / 900), 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX + 20) / 900), 'rgba(0,0,0,0)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    wb.fillStyle = mg;
    wb.fillRect(0, 0, 900, 240);
    wb.globalCompositeOperation = 'source-over';

    ctx.drawImage(WORD_BUF, wordLeftX - 40, LK.cy - 120);
  }

  // ---- 4. Act 2 (1.28s – 2.96s): 5 Molten Incandescent Pills Expand Inside the Opening Gap & Cool Into Glass!
  if (t >= IT.splitStart && gapRight > gapLeft + 10) {
    const rowLeft = 960 - fullRowW / 2;
    const py = LK.cy - PILL_H / 2;

    ctx.save();
    // Clip strictly to the live gap between [Emblem] and "NexOAuth2" so pills NEVER overlap the logo or text!
    ctx.beginPath();
    ctx.rect(Math.max(0, gapLeft), py - 90, Math.min(IW, gapRight) - Math.max(0, gapLeft), PILL_H + 180);
    ctx.clip();

    PILL_ITEMS.forEach(([ic, label], i) => {
      const tBorn = 1.28 + i * 0.088;
      if (t < tBorn) return;
      const pop = E.outBack(prog(t, tBorn, tBorn + 0.26), 1.28);
      const finalX = rowLeft + i * (PILL_W + PILL_GAP);
      const px = lerp(960 - PILL_W * 0.5 + (i - 2) * 90, finalX, splitP);

      // Heat = 1.0 (blinding molten gold-orange-crimson bar!) → cools to 0.0 (sleek rim-lit frosted glass button!)
      const cool = E.inOut(prog(t, IT.pillCool + i * 0.048, IT.pillCool + 0.34 + i * 0.048));
      let heat = 1.0 - cool;

      // Center hero pill ("Verify", i === 2) re-ignites when clicked by the hand cursor at 2.52s!
      const isHero = i === 2;
      const clickWave = isHero && t >= IT.pillClick ? prog(t, IT.pillClick, IT.pillClick + 0.18) : 0;
      const prs = isHero && t >= IT.pillClick && t < IT.pillClick + 0.22
        ? Math.sin(((t - IT.pillClick) / 0.22) * Math.PI)
        : 0;
      const hover = isHero && t >= 2.24 ? prog(t, 2.24, 2.46) : 0;

      ctx.save();
      const sc = lerp(0.72, 1.0, clamp(pop)) * (1 - 0.06 * prs + 0.025 * clickWave);
      ctx.translate(px + PILL_W / 2, py + PILL_H / 2);
      ctx.scale(sc, sc);
      ctx.translate(-(px + PILL_W / 2), -(py + PILL_H / 2));
      ctx.globalAlpha = clamp(pop * 2.2);

      // A. Cooled Sleek Rim-Lit Frosted Dark-Amber/Crimson Glass Pill
      if (heat < 0.995) {
        ctx.save();
        ctx.shadowColor = `rgba(255, 78, 28, ${0.28 + 0.48 * clickWave + 0.15 * hover})`;
        ctx.shadowBlur = 28 + 30 * clickWave;
        rr(ctx, px, py, PILL_W, PILL_H, 24);
        const gf = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H);
        if (clickWave > 0.01) {
          gf.addColorStop(0, `rgba(${Math.round(lerp(62, 235, clickWave))}, ${Math.round(lerp(24, 88, clickWave))}, 18, 0.94)`);
          gf.addColorStop(0.55, `rgba(${Math.round(lerp(30, 145, clickWave))}, ${Math.round(lerp(13, 38, clickWave))}, 12, 0.92)`);
          gf.addColorStop(1, `rgba(${Math.round(lerp(48, 195, clickWave))}, ${Math.round(lerp(18, 56, clickWave))}, 14, 0.94)`);
        } else {
          gf.addColorStop(0, 'rgba(64, 26, 16, 0.88)');
          gf.addColorStop(0.5, 'rgba(26, 12, 10, 0.90)');
          gf.addColorStop(1, 'rgba(52, 20, 14, 0.88)');
        }
        ctx.fillStyle = gf;
        ctx.fill();
        ctx.restore();

        // Warm inner edge glow + crisp luminous rim border (matching @mythiqmotion 02.250!)
        rr(ctx, px + 1, py + 1, PILL_W - 2, PILL_H - 2, 23);
        const brd = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H);
        const bBoost = 0.42 + 0.45 * clickWave + 0.18 * hover;
        brd.addColorStop(0, `rgba(255, 175, 110, ${bBoost})`);
        brd.addColorStop(0.5, `rgba(255, 95, 52, ${bBoost * 0.55})`);
        brd.addColorStop(1, `rgba(255, 150, 88, ${bBoost * 0.9})`);
        ctx.strokeStyle = brd;
        ctx.lineWidth = 1.6 + 0.8 * clickWave;
        ctx.stroke();

        // Crisp white icon + label inside pill
        const contentA = clamp((1 - heat) * 1.45);
        ctx.save();
        ctx.globalAlpha *= contentA;
        font(ctx, 25, 600);
        const tw = ctx.measureText(label).width;
        const iw = 28, gap = 12;
        const cx0 = px + (PILL_W - (iw + gap + tw)) / 2;
        ICON(ctx, ic, cx0, py + PILL_H / 2 - 14, 28, '#FFFFFF', 2.2);
        txt(ctx, label, cx0 + iw + gap, py + PILL_H / 2 + 1, 25, '#FFFFFF', 600);
        ctx.restore();
      }

      // B. Blazing Incandescent Molten Gold-Orange-Crimson Overlay (when heat > 0!)
      if (heat > 0.005) {
        ctx.save();
        ctx.globalAlpha *= heat;
        ctx.globalCompositeOperation = 'lighter';
        ctx.shadowColor = 'rgba(255, 110, 24, 0.95)';
        ctx.shadowBlur = 46 * heat;
        rr(ctx, px, py, PILL_W, PILL_H, 24);
        const mg = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H * 0.6);
        mg.addColorStop(0, '#FF7B1C');
        mg.addColorStop(0.38, '#FFD26A');
        mg.addColorStop(0.75, '#FFFDF2');
        mg.addColorStop(1, '#FF9E2C');
        ctx.fillStyle = mg;
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    });
    ctx.restore(); // end gap clip

    // ---- 5. Crisp White Hand Pointer Rising & Clicking Center "Verify" Pill!
    if (t >= IT.handIn[0]) {
      const hp = E.outQuint(prog(t, IT.handIn[0], IT.handIn[1]));
      const hx = lerp(984, 966, hp);
      const hy = lerp(740, LK.cy + 26, hp);
      const prs = t >= IT.pillClick && t < IT.pillClick + 0.22
        ? Math.sin(((t - IT.pillClick) / 0.22) * Math.PI)
        : 0;
      drawHandCursor(ctx, hx, hy, prs, clamp(hp * 2.2));
    }
  }
}

// ============================================================================
// ACT 3 PANEL (2.96s – 5.42s):
//   Macro Rim-Lit Dark Glass Box + Molten-Glow Typing + 3D Glide to [↑] Click!
// ============================================================================
const PILLS_BOTTOM = [
  ['shieldcheck', 'OAuth2 Verify'],
  ['radar', 'Anti-VPN & Alt'],
  ['wand', 'Page Builder'],
  ['users', 'Member Recovery'],
];
const SEND_BTN = [BOX.x + BOX.w - 66, BOX.y + BOX.h - 64, 46, 46];
const SEL_BTN = [BOX.x + BOX.w - 256, BOX.y + BOX.h - 59, 178, 38];

const ACT3_CURSOR = [
  [4.38, 1340, 700],
  [IT.sendClick, SEND_BTN[0] + 23, SEND_BTN[1] + 23, true, 0.44],
  [5.40, SEND_BTN[0] + 23, SEND_BTN[1] + 23],
];

export function drawPromptPanel(ctx, t) {
  if (t < IT.whipMacro - 0.02 || t > IT.bam + 0.1) return;

  // ---- A. Greeting Header above prompt box ([Emblem] "Good evening, Alex") revealed as camera glides out
  const gp = E.outQuint(prog(t, 3.82, 4.38));
  if (gp > 0.01) {
    const gy = BOX.y - 68;
    sora(ctx, 44, 600);
    const s1 = 'Good evening, ', s2 = 'Alex';
    const w1 = ctx.measureText(s1).width, w2 = ctx.measureText(s2).width;
    const markH = 46, markW = markH * (552 / 640), gap = 18;
    const gx0 = 960 - (markW + gap + w1 + w2) / 2;

    ctx.save();
    ctx.globalAlpha = gp;
    ctx.translate(0, (1 - gp) * 12);
    logo(ctx, gx0 + markW * 0.5, gy, markH, { glow: 0.8 });
    sora(ctx, 44, 600);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F5F2F3';
    ctx.fillText(s1, gx0 + markW + gap, gy + 2);
    const ag = ctx.createLinearGradient(0, gy - 22, 0, gy + 22);
    ag.addColorStop(0, '#FFFFFF');
    ag.addColorStop(1, '#FF9E8A');
    ctx.fillStyle = ag;
    ctx.fillText(s2, gx0 + markW + gap + w1, gy + 2);
    ctx.restore();
  }

  // ---- B. Dark Obsidian Glass Box with Blazing Molten Left/Top Rim Light (matching @mythiqmotion 03.250!)
  ctx.save();

  // Outer warm orange-crimson rim halation along top-left edge!
  ctx.save();
  ctx.shadowColor = 'rgba(255, 86, 22, 0.52)';
  ctx.shadowBlur = 38;
  ctx.shadowOffsetX = -6;
  ctx.shadowOffsetY = -4;
  rr(ctx, BOX.x, BOX.y, BOX.w, BOX.h, BOX.r);
  ctx.fillStyle = '#070607';
  ctx.fill();
  ctx.restore();

  // Deep pitch-obsidian glass fill with subtle top-right warm reflection
  const bg = ctx.createLinearGradient(BOX.x, BOX.y, BOX.x + BOX.w, BOX.y + BOX.h);
  bg.addColorStop(0, 'rgba(18, 13, 12, 0.96)');
  bg.addColorStop(0.5, 'rgba(9, 8, 10, 0.97)');
  bg.addColorStop(1, 'rgba(24, 11, 12, 0.96)');
  rr(ctx, BOX.x, BOX.y, BOX.w, BOX.h, BOX.r);
  ctx.fillStyle = bg;
  ctx.fill();

  // Razor-sharp molten orange-crimson rim highlight along left & top-left corner, tapering around card!
  const rim = ctx.createLinearGradient(BOX.x, BOX.y, BOX.x + BOX.w * 0.85, BOX.y + BOX.h);
  rim.addColorStop(0, '#FF8428');
  rim.addColorStop(0.22, 'rgba(255, 92, 42, 0.55)');
  rim.addColorStop(0.55, 'rgba(255, 255, 255, 0.12)');
  rim.addColorStop(1, 'rgba(255, 62, 58, 0.38)');
  rr(ctx, BOX.x + 0.75, BOX.y + 0.75, BOX.w - 1.5, BOX.h - 1.5, BOX.r - 0.5);
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // ---- C. Molten-Glow Character-by-Character Typing ("I need secure verification for my Discord.")
  //         Freshly typed characters blaze incandescent orange-amber for 0.24s before cooling to crisp white!
  const [tA, tB] = IT.typeSpan;
  const nChars = PROMPT_TEXT.length;
  font(ctx, 31, 600);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const tx0 = BOX.x + 42, ty0 = BOX.y + 58;
  let curX = tx0;

  for (let i = 0; i < nChars; i++) {
    const tc = tA + (i / nChars) * (tB - tA);
    if (t < tc) break;
    const age = t - tc;
    const pIn = E.out(clamp(age / 0.08));
    const heat = Math.exp(-age * 5.2); // last 4-5 typed characters blaze rich molten orange-amber like @mythiqmotion!
    const ch = PROMPT_TEXT[i];
    const cw = ctx.measureText(ch).width;
    const isSec = i >= SECURE_RANGE[0] && i < SECURE_RANGE[1];

    ctx.save();
    ctx.globalAlpha = clamp(pIn * 2.0);
    if (heat > 0.04) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.shadowColor = `rgba(255, 98, 18, ${0.95 * heat})`;
      ctx.shadowBlur = 24 * heat;
      ctx.fillStyle = heat > 0.55 ? '#FFD98E' : '#FF7624';
      ctx.fillText(ch, curX, ty0 + (1 - pIn) * 4);
      ctx.restore();
    }
    ctx.globalAlpha = clamp(pIn * 2.0) * clamp(1 - heat * 0.68);
    ctx.fillStyle = isSec ? '#FF5252' : '#F5F4F6';
    ctx.fillText(ch, curX, ty0 + (1 - pIn) * 4);
    ctx.restore();

    curX += cw;
  }

  // Molten orange-red caret
  if (t >= tA - 0.04 && t < IT.sendClick + 0.05) {
    const typingNow = t < tB + 0.06;
    if (typingNow || Math.floor((t - tB) / 0.40) % 2 === 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(255, 90, 24, 0.8)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = typingNow ? '#FF7A24' : '#FF3E3E';
      ctx.fillRect(curX + 5, ty0 - 17, 2.8, 34);
      ctx.restore();
    }
  }

  // ---- D. Bottom Toolbar (+ icon, server badge, Ultra Shield 2.0 selector, blazing [↑] Send Button)
  const by = BOX.y + BOX.h - 40;
  ICON(ctx, 'plus', BOX.x + 38, by - 12, 24, 'rgba(244,242,243,0.62)', 2.1);

  const rightVis = E.outQuint(prog(t, 3.65, 4.18));
  if (rightVis > 0.01) {
    ctx.save();
    ctx.globalAlpha *= rightVis;

    rr(ctx, BOX.x + 76, by - 15, 168, 30, 9);
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ICON(ctx, 'discord', BOX.x + 88, by - 8, 15, '#A1A1AA');
    mono(ctx, 12.5, 600);
    ctx.fillStyle = '#C4C4CC';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('nova-arcade', BOX.x + 110, by + 0.5);

    // Ultra Shield 2.0 badge
    rr(ctx, ...SEL_BTN, 10);
    ctx.fillStyle = 'rgba(255, 68, 52, 0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 92, 74, 0.42)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ICON(ctx, 'shieldcheck', SEL_BTN[0] + 12, SEL_BTN[1] + 10, 17, '#FF7668', 2.1);
    font(ctx, 15, 700);
    ctx.fillStyle = '#FF9488';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Ultra Shield 2.0', SEL_BTN[0] + 35, SEL_BTN[1] + 19.5);
    ICON(ctx, 'chevD', SEL_BTN[0] + SEL_BTN[2] - 22, SEL_BTN[1] + 13, 13, '#FF9488', 2.2);

    // Glowing Crimson/Amber [↑] Button
    const [sx, sy, sw, sh] = SEND_BTN;
    const prs = t >= IT.sendClick && t < IT.sendClick + 0.22 ? Math.sin(((t - IT.sendClick) / 0.22) * Math.PI) : 0;
    const fired = prog(t, IT.sendClick, IT.bam);

    ctx.save();
    ctx.translate(sx + sw / 2, sy + sh / 2);
    ctx.scale(1 - 0.10 * prs, 1 - 0.10 * prs);
    ctx.translate(-(sx + sw / 2), -(sy + sh / 2));

    ctx.save();
    ctx.shadowColor = `rgba(255, 68, 32, ${0.52 + 0.45 * fired})`;
    ctx.shadowBlur = 24 + 28 * fired;
    rr(ctx, sx, sy, sw, sh, 12);
    const sg = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
    sg.addColorStop(0, '#FF5A36');
    sg.addColorStop(1, '#C81622');
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.restore();

    rr(ctx, sx + 0.6, sy + 0.6, sw - 1.2, sh - 1.2, 11.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.26)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const ax = sx + sw / 2, ay = sy + sh / 2;
    ctx.beginPath();
    ctx.moveTo(ax, ay + 8.5);
    ctx.lineTo(ax, ay - 8.5);
    ctx.moveTo(ax - 6.8, ay - 2);
    ctx.lineTo(ax, ay - 9);
    ctx.lineTo(ax + 6.8, ay - 2);
    ctx.stroke();
    ctx.restore();

    if (fired > 0) {
      ctx.save();
      const rp = E.outExpo(fired);
      ctx.beginPath();
      ctx.arc(sx + sw / 2, sy + sh / 2, 24 + 210 * rp, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 110, 75, ${(1 - rp) * 0.9})`;
      ctx.lineWidth = 3.2 * (1 - rp) + 0.8;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }
  ctx.restore();

  // ---- E. Capability Pills underneath once camera glides out
  const pillA = E.outQuint(prog(t, 4.00, 4.48));
  if (pillA > 0.01) {
    font(ctx, 15, 600);
    const widths = PILLS_BOTTOM.map(([, lbl]) => ctx.measureText(lbl).width + 52);
    const gap = 12;
    const totW = widths.reduce((a, b) => a + b, 0) + gap * (PILLS_BOTTOM.length - 1);
    let px = 960 - totW / 2;
    const py = BOX.y + BOX.h + 24;

    PILLS_BOTTOM.forEach(([ic, lbl], i) => {
      const p = E.outQuint(prog(t, 4.00 + i * 0.055, 4.42 + i * 0.055));
      const w = widths[i];
      if (p > 0) {
        ctx.save();
        ctx.globalAlpha = p;
        ctx.translate(0, (1 - p) * 10);
        rr(ctx, px, py, w, 38, 11);
        ctx.fillStyle = 'rgba(20, 14, 15, 0.82)';
        ctx.fill();
        rr(ctx, px + 0.5, py + 0.5, w - 1, 37, 10.5);
        ctx.strokeStyle = 'rgba(255, 120, 85, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ICON(ctx, ic, px + 14, py + 10, 17, '#FF725E', 2);
        txt(ctx, lbl, px + 38, py + 19.5, 14.5, '#EAE6E8', 600);
        ctx.restore();
      }
      px += w + gap;
    });
  }

  cursor(ctx, t, ACT3_CURSOR);
}

// ============================================================================
// 3. HDR WEBGL SHADER BACKDROP:
//    - Pure #000000 OLED Black
//    - @mythiqmotion Vertical Fluted / Ribbed Glass Crimson-Amber Curtain (top-left → top-right)
//    - Subtle Bottom Velvet Crimson Horizon Glow in Act 3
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
        vec3 col = vec3(0.008, 0.004, 0.004);

        // ---- A. @mythiqmotion Signature Fine Architectural Reeded-Glass Crimson-Amber Curtain!
        // Moody, deep burnt-orange & dark crimson vertical glass reeds (zero harsh yellow sawtooth spikes!)
        float inMacro = step(2.955, t);
        float glideOut = easeInOut((t - 3.92) / 0.75);

        float ribFreq = mix(320.0, 260.0, inMacro * (1.0 - glideOut));
        float rib1 = 0.5 + 0.5 * sin(uv.x * ribFreq);
        float rib2 = 0.5 + 0.5 * sin(uv.x * 92.0 + 0.7);
        float flute = mix(0.80, 1.14, pow(rib1, 1.25) * 0.65 + rib2 * 0.35);
        float softWave = 0.025 * sin(uv.x * 7.5 + t * 0.45);

        if (inMacro < 0.5) {
          float ignite = easeOut(t / 0.45);
          float pillBoost = 1.0 + 0.18 * sin(sat((t - 1.28) / 1.55) * 3.14159265);
          vec2 src = vec2(0.27 + 0.04 * sin(t * 0.5), 1.08 + softWave);
          vec2 d = (uv - src) * vec2(0.80, 1.48);
          float fall = exp(-dot(d, d) * 2.85);
          float topWash = exp(-(1.0 - uv.y) * 4.8) * smoothstep(0.96, 0.04, uv.x);
          float m = (fall * 0.78 + topWash * 0.28) * flute * ignite * pillBoost;

          vec3 burntAmber = vec3(0.66, 0.145, 0.022);
          vec3 deepCrimson = vec3(0.46, 0.038, 0.010);
          col += mix(deepCrimson, burntAmber, sat(fall * 1.15)) * m;
        } else {
          vec2 topSrc = vec2(mix(0.86, 0.52, glideOut), 1.06 + softWave * 0.6);
          vec2 dTop = (uv - topSrc) * vec2(0.92, 1.65);
          float topGlow = exp(-dot(dTop, dTop) * 3.1) * mix(1.0, flute, 0.50);
          col += mix(vec3(0.48, 0.055, 0.012), vec3(0.76, 0.175, 0.028), sat(topGlow)) * topGlow * (1.0 - 0.42 * glideOut);

          // Bottom velvet crimson silk aurora rising smoothly as camera pulls out to full prompt view
          float aur = glideOut;
          if (aur > 0.001) {
            float crest = (0.25 + 0.045 * sin(uv.x * 3.8 - t * 0.75 + sin(uv.x * 2.1 + t * 0.4) * 0.7)) * aur;
            float body = smoothstep(crest + 0.15, crest - 0.14, uv.y);
            float silk = pow(0.5 + 0.5 * sin(uv.x * 5.4 - uv.y * 7.6 + t * 0.65), 1.85);
            vec3 deepRuby = vec3(0.18, 0.003, 0.007);
            vec3 richCrimson = vec3(0.84, 0.022, 0.024);
            col += mix(deepRuby, richCrimson, silk * smoothstep(-0.03, crest, uv.y + 0.04)) * body * aur;
          }
        }

        gl_FragColor = vec4(col, uAlpha);
      }
    `,
  });

  const bgScene = new THREE.Scene();
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  function updateSubFrame(t) {
    const active = t < IT.bam + 0.08;
    const fadeOut = 1 - E.in(prog(t, IT.bam - 0.05, IT.bam + 0.05));
    bgMat.uniforms.uTime.value = t;
    bgMat.uniforms.uAlpha.value = active ? fadeOut : 0;
  }

  return { bgScene, bgMat, updateSubFrame };
}

// ============================================================================
// 4. 3D CAMERA CHOREOGRAPHY:
//    - Act 1 & 2 (0.00s – 2.955s): Clean 1:1 framing with subtle push on Verify click
//    - Act 3 Whip-Cut (2.96s): Instant hard cut to extreme macro top-left corner of BOX
//      (matching @mythiqmotion 03.167–03.500!) → smooth 3D glide to full card & [↑] click!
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
  IK(0.00, [960, 540], D0 * 1.06, 0.0, 0.0, 0.0),
  IK(0.95, [960, 540], D0 * 1.00, 0.0, 0.0, 0.0),
  IK(1.90, [960, 540], D0 * 1.00, 0.0, 0.0, 0.0),
  IK(2.52, [960, 540], D0 * 0.96, 0.0, 0.4, 0.0),
  IK(2.955, [960, 540], D0 * 0.90, 0.0, 0.6, 0.0),
];

const POST_WHIP_KEYS = [
  // Extreme macro top-left corner of monolithic obsidian prompt slab (identical to @mythiqmotion 03.250!)
  IK(2.96, [695, 548], D0 * 0.41,  0.8, -0.4, 1.2),
  IK(3.68, [775, 548], D0 * 0.45,  0.4,  0.0, 1.2),
  // Smooth 3D glide out & right to reveal [Emblem] Good evening, Alex + Ultra Shield 2.0 + [↑]
  IK(4.58, [985, 550], D0 * 0.88, -2.2,  1.4, 1.0),
  IK(5.08, [1060, 560], D0 * 0.78, -2.5, 1.2, 1.2),
  IK(5.42, [1180, 560], D0 * 0.28,  0.0, 0.0, 0.8),
];

export function getIntroCameraKeys(t) {
  return t < IT.whipMacro ? PRE_WHIP_KEYS : POST_WHIP_KEYS;
}
