// "Roniel227" signature: small handwritten mark with a pen flourish in the top-right corner, translucent.
// It leaves before the credits, where the name appears full size.
import { clamp, prog, ES } from './lib.js';

const RIGHT = 1876, Y = 52, ALPHA = 0.52, SIZE = 31;

export function drawWatermark(x, t, px) {
  const on = clamp((t - 0.25) / 0.5) * (ES ? 1 : 1 - prog(t, 90.9, 91.4)); if (on <= 0) return;
  x.save(); x.globalAlpha = ALPHA * on;
  x.shadowColor = 'rgba(0,0,0,0.75)'; x.shadowBlur = 3 * px; x.shadowOffsetX = 0; x.shadowOffsetY = 1.2 * px;   // a hair of edge so it reads on the white scenes
  x.font = `${SIZE}px "Segoe Script", "Ink Free", cursive`; x.textBaseline = 'middle'; x.textAlign = 'left';
  const name = 'Roniel227', w = x.measureText(name).width;
  x.translate(RIGHT - w / 2, Y); x.rotate(-0.05);
  x.fillStyle = '#FFFFFF'; x.fillText(name, -w / 2, 0);
  // the flourish under the name, thick in the middle and gone at both tips
  const l = -w / 2 - 6, r = w / 2 + 2;
  x.beginPath(); x.moveTo(l, 27);
  x.bezierCurveTo(l + w * 0.30, 20, l + w * 0.68, 18, r, 15);
  x.bezierCurveTo(l + w * 0.70, 22, l + w * 0.34, 24, l, 27);
  x.closePath(); x.fill();
  x.restore();
}
