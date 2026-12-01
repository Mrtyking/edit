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
  trace: [0.08, 0.54],       // pixel-exact silhouette neon trace of the NexOAuth2 emblem
  solidEmblem: [0.40, 0.66], // neon silhouette ignites into solid metallic NexOAuth2 mark
  leadSpark: [0.38, 0.56],   // subtle vertical luminous edge right before "NexOAuth2"
  wordIn: [0.46, 0.96],      // smooth left-to-right luminous reveal of "NexOAuth2"
  splitStart: 1.22,          // 5 incandescent pills expand between [Emblem] and "NexOAuth2"
  splitSpan: [1.22, 1.84],   // row expands pushing [Emblem] left & "NexOAuth2" right off-screen
  pillCool: 1.78,            // molten bars cool into sleek rim-lit frosted glass pills
  handIn: [1.96, 2.42],      // crisp white hand pointer rises onto center "Verify" pill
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
// Pixel-Exact Official Emblem Silhouette Edge Extractor & Conic Neon Trace
//   Uses the real official NexOAuth2 emblem (6 beveled hex bars + N2 monogram)
//   so the glowing neon trace matches 100% of the real logo geometry!
// ============================================================================
let EDGE_CACHE = null;
let SWEEP_BUF = null;

function ensureLogoEdgeCache() {
  if (EDGE_CACHE) return EDGE_CACHE;
  const S = 360, C0 = S / 2, H2 = LK.logoH * 2;

  // Render crisp 2x official logo onto solid canvas
  const solid = document.createElement('canvas');
  solid.width = solid.height = S;
  const sctx = solid.getContext('2d');
  logo(sctx, C0, C0, H2, { glow: 0 });

  // Verify logo image was loaded (non-empty center/ring alpha)
  const imgData = sctx.getImageData(0, 0, S, S);
  const src = imgData.data;
  let hasPixels = false;
  for (let i = 3; i < src.length; i += 64) {
    if (src[i] > 10) { hasPixels = true; break; }
  }
  if (!hasPixels) return null;

  // Multi-channel Sobel edge detector across (R, G, B, A) of official assets/logo.png:
  // Captures outer hex perimeter + all 6 beveled red bar inner edges + official N2 monogram strokes!
  const mask = document.createElement('canvas');
  mask.width = mask.height = S;
  const mctx = mask.getContext('2d');
  const outImg = mctx.createImageData(S, S);
  const dst = outImg.data;

  const sig = (x, y) => {
    const idx = (y * S + x) * 4;
    const a = src[idx + 3] / 255;
    // Weight red channel & luminance strongly so both red-bar gaps and metallic N2 bevels pop cleanly
    return (src[idx] * 1.35 + src[idx + 1] * 0.65 + src[idx + 2] * 0.65) * a + a * 140;
  };

  for (let y = 2; y < S - 2; y++) {
    for (let x = 2; x < S - 2; x++) {
      const gx =
        -sig(x - 1, y - 1) + sig(x + 1, y - 1)
        - 2 * sig(x - 1, y) + 2 * sig(x + 1, y)
        - sig(x - 1, y + 1) + sig(x + 1, y + 1);
      const gy =
        -sig(x - 1, y - 1) - 2 * sig(x, y - 1) - sig(x + 1, y - 1)
        + sig(x - 1, y + 1) + 2 * sig(x, y + 1) + sig(x + 1, y + 1);
      const mag = Math.hypot(gx, gy);
      const edgeA = Math.pow(clamp((mag - 245) / 360), 1.35);
      if (edgeA > 0.03) {
        const o = (y * S + x) * 4;
        dst[o] = 255;
        dst[o + 1] = 255;
        dst[o + 2] = 255;
        dst[o + 3] = Math.round(edgeA * 255);
      }
    }
  }
  mctx.putImageData(outImg, 0, 0);

  // Layer 1: Razor-crisp fiery neon orange-crimson filament (interiors stay dark like @mythiqmotion!)
  const core = document.createElement('canvas');
  core.width = core.height = S;
  const cctx = core.getContext('2d');
  cctx.drawImage(mask, 0, 0);
  cctx.globalCompositeOperation = 'source-in';
  const cg = cctx.createLinearGradient(0, C0 - H2 * 0.55, S, C0 + H2 * 0.55);
  cg.addColorStop(0, '#FFD4A6');
  cg.addColorStop(0.45, '#FF6A24');
  cg.addColorStop(1, '#EE2816');
  cctx.fillStyle = cg;
  cctx.fillRect(0, 0, S, S);

  // Layer 2: Subtle crimson-orange outer glow (controlled intensity so lines never blow out)
  const halo = document.createElement('canvas');
  halo.width = halo.height = S;
  const hctx = halo.getContext('2d');
  hctx.filter = 'blur(5px)';
  hctx.globalAlpha = 0.65;
  hctx.drawImage(core, 0, 0);
  hctx.filter = 'none';

  SWEEP_BUF = document.createElement('canvas');
  SWEEP_BUF.width = SWEEP_BUF.height = S;
  EDGE_CACHE = { S, C0, H2, solid, core, halo };
  return EDGE_CACHE;
}

function drawExactEmblemTrace(ctx, cx, cy, traceP, fadeOut) {
  const alpha = clamp(traceP * 5.0) * (1 - fadeOut);
  if (alpha <= 0.005) return;
  const cache = ensureLogoEdgeCache();
  if (!cache) return;

  const { S, C0 } = cache;
  const sb = SWEEP_BUF.getContext('2d');
  sb.setTransform(1, 0, 0, 1, 0, 0);
  sb.clearRect(0, 0, S, S);

  // Angular clockwise sweep from top (-90°), opening cleanly like @mythiqmotion 00:00.167–00:00.500
  const sweepE = E.inOut(clamp(traceP * 1.06));
  const endAng = -Math.PI / 2 + sweepE * Math.PI * 2.05;

  sb.save();
  sb.beginPath();
  sb.moveTo(C0, C0);
  sb.arc(C0, C0, S * 0.5, -Math.PI / 2 - 0.06, endAng, false);
  sb.closePath();
  sb.clip();

  sb.globalCompositeOperation = 'lighter';
  sb.globalAlpha = 0.95 * alpha;
  sb.drawImage(cache.halo, 0, 0);
  sb.globalAlpha = 1.0 * alpha;
  sb.drawImage(cache.core, 0, 0);
  sb.restore();

  // Subtle hot filament spark riding the leading edge of the trace
  if (traceP > 0.02 && traceP < 0.96) {
    const rSpark = LK.logoH * 0.88;
    const sx = C0 + Math.cos(endAng) * rSpark;
    const sy = C0 + Math.sin(endAng) * rSpark;
    const spA = Math.sin(clamp(traceP) * Math.PI) * alpha;
    const g = sb.createRadialGradient(sx, sy, 0, sx, sy, 34);
    g.addColorStop(0, `rgba(255, 250, 235, ${0.95 * spA})`);
    g.addColorStop(0.35, `rgba(255, 115, 38, ${0.55 * spA})`);
    g.addColorStop(1, 'rgba(255, 40, 15, 0)');
    sb.globalCompositeOperation = 'lighter';
    sb.fillStyle = g;
    sb.fillRect(sx - 36, sy - 36, 72, 72);
  }

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(SWEEP_BUF, cx - S / 4, cy - S / 4, S / 2, S / 2);
  ctx.restore();
}

// ============================================================================
// ACT 1 & ACT 2 PANEL (0.06s – 2.82s):
//   Silhouette Neon Trace → "NexOAuth2" Wipe → 5 Molten Pills Split → Hand Click!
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

  // 5-pill row expands between [Emblem] and "NexOAuth2", pushing both cleanly off-screen
  const splitP = E.outQuint(prog(t, IT.splitSpan[0], IT.splitSpan[1]));
  const fullRowW = PILL_ITEMS.length * PILL_W + (PILL_ITEMS.length - 1) * PILL_GAP; // 1368 px
  const gapExpand = splitP * (fullRowW + 640);

  const emblemCX = lerp(baseLeft + lw * 0.5, 960 - gapExpand * 0.5 - lw * 0.6, splitP);
  const wordLeftX = lerp(baseLeft + lw + LK.gap, 960 + gapExpand * 0.5 + 24, splitP);
  const gapLeft = emblemCX + lw * 0.5 + 22;
  const gapRight = wordLeftX - 22;

  // ---- 1. Official Emblem: Exact Silhouette Neon Trace (0.08s..0.54s) → Solid Metallic Emblem
  if (emblemCX > -150) {
    const traceP = prog(t, IT.trace[0], IT.trace[1]);
    const solidP = E.outQuint(prog(t, IT.solidEmblem[0], IT.solidEmblem[1]));
    if (solidP > 0.01) {
      const sc = lerp(0.94, 1.0, solidP);
      ctx.save();
      ctx.translate(emblemCX, LK.cy);
      ctx.scale(sc, sc);
      ctx.translate(-emblemCX, -LK.cy);
      logo(ctx, emblemCX, LK.cy, LK.logoH, {
        glow: 1.05 * solidP,
        shine: prog(t, 0.62, 1.18),
        alpha: solidP,
      });
      ctx.restore();
    }
    if (traceP > 0 && solidP < 0.995) {
      drawExactEmblemTrace(ctx, emblemCX, LK.cy, traceP, E.inOut(solidP));
    }
  }

  // ---- 2. Delicate Silver-White Crescent Arc Right of Emblem (0.38s..0.55s, matching @mythiqmotion 00:00.417)
  const spIn = E.outQuint(prog(t, IT.leadSpark[0], IT.leadSpark[0] + 0.10));
  const spOut = E.inOut(prog(t, IT.wordIn[0] + 0.02, IT.wordIn[0] + 0.16));
  const spA = spIn * (1 - spOut);
  if (spA > 0.01) {
    const cx = wordLeftX + 18;
    ctx.save();
    ctx.globalAlpha *= spA * 0.85;
    ctx.shadowColor = 'rgba(255, 200, 165, 0.65)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(cx + 14, LK.cy, 21, Math.PI * 0.66, Math.PI * 1.34);
    ctx.arc(cx + 19, LK.cy, 20.5, Math.PI * 1.29, Math.PI * 0.71, true);
    ctx.closePath();
    ctx.fillStyle = '#F7F3F0';
    ctx.fill();
    ctx.restore();
  }

  // ---- 3. "NexOAuth2" Smooth Feathered Reveal + Warm Leading-Edge Rim (0.46s..0.96s)
  const wProg = E.outExpo(prog(t, IT.wordIn[0], IT.wordIn[1]));
  if (wProg > 0.01 && wordLeftX < IW + 80) {
    if (!WORD_BUF) {
      WORD_BUF = document.createElement('canvas');
      WORD_BUF.width = 920;
      WORD_BUF.height = 240;
    }
    const wb = WORD_BUF.getContext('2d');
    wb.setTransform(1, 0, 0, 1, 0, 0);
    wb.clearRect(0, 0, 920, 240);

    sora(wb, LK.fontSize, 700);
    wb.textBaseline = 'middle';
    wb.textAlign = 'left';
    const nexoW = wb.measureText('NexO').width;
    const slideX = 40 + (1 - wProg) * -22;

    const gW = wb.createLinearGradient(0, 70, 0, 170);
    gW.addColorStop(0, '#FFFFFF');
    gW.addColorStop(1, '#E4E2E4');
    wb.fillStyle = gW;
    wb.fillText('NexO', slideX, 122);

    const gR = wb.createLinearGradient(0, 70, 0, 170);
    gR.addColorStop(0, '#FF5449');
    gR.addColorStop(1, '#E11924');
    wb.fillStyle = gR;
    wb.fillText('Auth2', slideX + nexoW, 122);

    // Warm incandescent rim right along the moving reveal edge
    const revX = 40 + (ww + 95) * wProg;
    if (wProg < 0.97) {
      wb.globalCompositeOperation = 'source-atop';
      const eg = wb.createLinearGradient(revX - 75, 0, revX + 18, 0);
      eg.addColorStop(0, 'rgba(255, 160, 90, 0)');
      eg.addColorStop(0.68, `rgba(255, 195, 130, ${0.65 * (1 - wProg * 0.5)})`);
      eg.addColorStop(1, 'rgba(255, 245, 225, 0.95)');
      wb.fillStyle = eg;
      wb.fillRect(revX - 80, 40, 105, 160);
    }

    // Soft feathered reveal wipe from left to right
    wb.globalCompositeOperation = 'destination-in';
    const mg = wb.createLinearGradient(0, 0, 920, 0);
    mg.addColorStop(0, 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX - 52) / 920), 'rgba(0,0,0,1)');
    mg.addColorStop(clamp((revX + 18) / 920), 'rgba(0,0,0,0)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    wb.fillStyle = mg;
    wb.fillRect(0, 0, 920, 240);
    wb.globalCompositeOperation = 'source-over';

    ctx.drawImage(WORD_BUF, wordLeftX - 40, LK.cy - 120);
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

      const cool = E.inOut(prog(t, IT.pillCool + i * 0.044, IT.pillCool + 0.32 + i * 0.044));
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

      // A. Cooled Sleek Frosted Dark-Crimson/Amber Glass Pill
      if (heat < 0.995) {
        ctx.save();
        ctx.shadowColor = `rgba(255, 68, 28, ${0.24 + 0.52 * clickWave + 0.16 * hover})`;
        ctx.shadowBlur = 26 + 32 * clickWave;
        rr(ctx, px, py, PILL_W, PILL_H, 23);
        const gf = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H);
        if (clickWave > 0.01) {
          gf.addColorStop(0, `rgba(${Math.round(lerp(56, 232, clickWave))}, ${Math.round(lerp(22, 82, clickWave))}, 18, 0.95)`);
          gf.addColorStop(0.55, `rgba(${Math.round(lerp(26, 152, clickWave))}, ${Math.round(lerp(12, 34, clickWave))}, 12, 0.93)`);
          gf.addColorStop(1, `rgba(${Math.round(lerp(44, 198, clickWave))}, ${Math.round(lerp(16, 52, clickWave))}, 14, 0.95)`);
        } else {
          gf.addColorStop(0, 'rgba(56, 22, 16, 0.88)');
          gf.addColorStop(0.5, 'rgba(22, 10, 10, 0.92)');
          gf.addColorStop(1, 'rgba(46, 18, 14, 0.88)');
        }
        ctx.fillStyle = gf;
        ctx.fill();
        ctx.restore();

        // Crisp luminous rim border
        rr(ctx, px + 1, py + 1, PILL_W - 2, PILL_H - 2, 22);
        const brd = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H);
        const bBoost = 0.40 + 0.48 * clickWave + 0.18 * hover;
        brd.addColorStop(0, `rgba(255, 170, 112, ${bBoost})`);
        brd.addColorStop(0.5, `rgba(255, 88, 52, ${bBoost * 0.55})`);
        brd.addColorStop(1, `rgba(255, 142, 88, ${bBoost * 0.9})`);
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
        ICON(ctx, ic, cx0, py + PILL_H / 2 - 13.5, 27, '#FFFFFF', 2.2);
        txt(ctx, label, cx0 + iw + gap, py + PILL_H / 2 + 1, 24.5, '#FFFFFF', 600);
        ctx.restore();
      }

      // B. Blazing Incandescent Molten Overlay (when heat > 0)
      if (heat > 0.005) {
        ctx.save();
        ctx.globalAlpha *= heat;
        ctx.globalCompositeOperation = 'lighter';
        ctx.shadowColor = 'rgba(255, 106, 24, 0.95)';
        ctx.shadowBlur = 44 * heat;
        rr(ctx, px, py, PILL_W, PILL_H, 23);
        const mg = ctx.createLinearGradient(px, py, px + PILL_W, py + PILL_H * 0.6);
        mg.addColorStop(0, '#FF761B');
        mg.addColorStop(0.38, '#FFD068');
        mg.addColorStop(0.75, '#FFFDF2');
        mg.addColorStop(1, '#FF9A2A');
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
      g.addColorStop(0, '#FF6B63');
      g.addColorStop(0.55, '#FF3B30');
      g.addColorStop(1, '#D71920');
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
    ctx.strokeStyle = '#FF453A';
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
          // Smooth, subtle organic corner glow (upper-left) — zero stripes!
          float ignite = easeOut((t - 0.14) / 0.52);
          float pillPulse = 1.0 + 0.16 * sin(sat((t - 1.22) / 1.50) * 3.14159265);
          vec2 src = vec2(0.22 + 0.03 * sin(t * 0.45), 1.08);
          vec2 d = (uv - src) * vec2(0.85, 1.55);
          float fall = exp(-dot(d, d) * 3.4);

          // Very soft center ember warmth behind the emblem & pills
          vec2 dc = (uv - vec2(0.5, 0.5)) * vec2(1.1, 1.8);
          float centerWarm = exp(-dot(dc, dc) * 4.5) * 0.16 * easeOut(t / 0.35);

          vec3 warmAmber = vec3(0.42, 0.088, 0.018);
          vec3 deepCrimson = vec3(0.28, 0.024, 0.010);
          col += mix(deepCrimson, warmAmber, sat(fall * 1.1)) * fall * ignite * pillPulse;
          col += vec3(0.24, 0.035, 0.012) * centerWarm;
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
