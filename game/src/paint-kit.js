// paint-kit.js — small canvas brushes shared by every postcard painter.
// All scenes are drawn in a fixed 560x420 postcard space.

const POSTCARD_W = 560;
const POSTCARD_H = 420;

// Deterministic scatter: the same seed decorates both twins identically,
// while a fresh seed re-shuffles stars, flowers and other set dressing.
function seededRandom(seed) {
  let state = (seed * 2654435761) >>> 0 || 1;
  return function nextRandom() {
    state ^= state << 13; state >>>= 0;
    state ^= state >> 17;
    state ^= state << 5; state >>>= 0;
    return state / 4294967296;
  };
}

function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, POSTCARD_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, POSTCARD_W, POSTCARD_H);
}

function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}

function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function roundedRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath(); ctx.fill();
}

function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}

function strokeLine(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

function label(ctx, text, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 15 * scale, color);
  ellipse(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 11 * scale, color);
  ellipse(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 12 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 24 * scale, 13 * scale, color);
}

function pineTree(ctx, x, baseY, height, dark, light) {
  rect(ctx, x - 4, baseY - height * 0.16, 8, height * 0.16, '#6b4a2f');
  for (let i = 0; i < 3; i++) {
    const w = height * (0.46 - i * 0.11);
    const yBase = baseY - height * (0.12 + i * 0.27);
    polygon(ctx, [[x - w / 2, yBase], [x + w / 2, yBase], [x, yBase - height * 0.42]], i % 2 ? light : dark);
  }
}

function roundTree(ctx, x, baseY, r, dark, light) {
  rect(ctx, x - 5, baseY - r * 1.1, 10, r * 1.1, '#6b4a2f');
  circle(ctx, x, baseY - r * 1.55, r, dark);
  circle(ctx, x - r * 0.55, baseY - r * 1.15, r * 0.62, light);
  circle(ctx, x + r * 0.55, baseY - r * 1.2, r * 0.66, light);
  circle(ctx, x - r * 0.2, baseY - r * 1.85, r * 0.5, light);
}

function sunWithRays(ctx, x, y, r, color, t) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(t * 0.05);
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 7), Math.sin(a) * (r + 7));
    ctx.lineTo(Math.cos(a) * (r + 17), Math.sin(a) * (r + 17));
    ctx.stroke();
  }
  ctx.restore();
  circle(ctx, x, y, r, color);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,.35)');
}

function gull(ctx, x, y, scale, color, flap) {
  const lift = Math.sin(flap) * 4 * scale;
  ctx.strokeStyle = color; ctx.lineWidth = 2.4 * scale; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * scale, y - lift);
  ctx.quadraticCurveTo(x - 5 * scale, y + 3 * scale, x, y);
  ctx.quadraticCurveTo(x + 5 * scale, y + 3 * scale, x + 13 * scale, y - lift);
  ctx.stroke();
}

function catSilhouette(ctx, x, y, scale, color) {
  // Sitting cat: haunch, chest, head, ears, curled tail.
  ellipse(ctx, x, y, 15 * scale, 12 * scale, color);
  ellipse(ctx, x + 7 * scale, y - 12 * scale, 10 * scale, 14 * scale, color);
  circle(ctx, x + 9 * scale, y - 28 * scale, 9.5 * scale, color);
  polygon(ctx, [[x + 2 * scale, y - 34 * scale], [x + 4 * scale, y - 44 * scale], [x + 9 * scale, y - 36 * scale]], color);
  polygon(ctx, [[x + 12 * scale, y - 36 * scale], [x + 17 * scale, y - 44 * scale], [x + 18 * scale, y - 33 * scale]], color);
  ctx.strokeStyle = color; ctx.lineWidth = 4.5 * scale; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * scale, y + 6 * scale);
  ctx.quadraticCurveTo(x - 26 * scale, y + 2 * scale, x - 22 * scale, y - 12 * scale);
  ctx.stroke();
}

function stripedAwning(ctx, x, y, w, h, colorA, colorB, stripes = 7) {
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    polygon(ctx, [[sx, y + h], [sx + w / stripes, y + h],
      [sx + w / stripes - 7, y], [sx - 7, y]], i % 2 ? colorB : colorA);
  }
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * (i + 0.5);
    ctx.fillStyle = i % 2 ? colorB : colorA;
    ctx.beginPath(); ctx.arc(sx, y + h, w / stripes / 2, 0, Math.PI); ctx.fill();
  }
}

function glowDot(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
