// renderer.js — draws one postcard panel: the painted scene, then the
// game's ink on top (found rings, hint glow, wrong-click crosses,
// sparkles and the keyboard crosshair). Both panels share this code,
// so a find is ringed on the original and the twin alike.


const RING_GREEN = '#2e9e5b';
const RING_RED = '#c8433c';

function drawFoundRing(ctx, diff, foundAt, now) {
  const age = now - foundAt;
  const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.35 : 1;
  const r = Math.max(20, diff.r * 0.72) * pop;
  ctx.save();
  ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = RING_GREEN; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
  // Check badge on the ring's shoulder
  const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
  ctx.fillStyle = RING_GREEN;
  ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5, by); ctx.lineTo(bx - 1.5, by + 4); ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.stroke();
  ctx.restore();
}

function drawHintGlow(ctx, diff, now) {
  const pulse = 0.6 + 0.4 * Math.sin(now * 9);
  const r = Math.max(24, diff.r * 0.85) * (1 + 0.12 * Math.sin(now * 9));
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.strokeStyle = '#ffd76e'; ctx.lineWidth = 8;
  ctx.setLineDash([10, 8]); ctx.lineDashOffset = -now * 46;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawWrongMark(ctx, mark, now) {
  const age = now - mark.at;
  if (age > 0.8) return;
  const alpha = 1 - age / 0.8;
  const s = 11 + age * 7;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = RING_RED; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
  ctx.restore();
}

function drawSparkles(ctx, sparkles, now) {
  for (const sp of sparkles) {
    const age = now - sp.at;
    if (age < 0 || age > 0.75) continue;
    const k = age / 0.75;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + sp.seed;
      const dist = 8 + k * 42;
      const x = sp.x + Math.cos(a) * dist;
      const y = sp.y + Math.sin(a) * dist - k * 12;
      ctx.save();
      ctx.globalAlpha = 1 - k;
      ctx.fillStyle = i % 2 ? '#ffd76e' : '#2e9e5b';
      ctx.translate(x, y); ctx.rotate(a + k * 2.4);
      ctx.fillRect(-4.5, -1.6, 9, 3.2);
      ctx.fillRect(-1.6, -4.5, 3.2, 9);
      ctx.restore();
    }
  }
}

function drawCrosshair(ctx, cursor) {
  if (!cursor.visible) return;
  ctx.save();
  ctx.strokeStyle = '#22304a'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 5;
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(cursor.x + dx * 10, cursor.y + dy * 10);
    ctx.lineTo(cursor.x + dx * 24, cursor.y + dy * 24);
    ctx.stroke();
  }
  ctx.strokeStyle = '#c8433c'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(cursor.x + dx * 10, cursor.y + dy * 10);
    ctx.lineTo(cursor.x + dx * 24, cursor.y + dy * 24);
    ctx.stroke();
  }
  ctx.restore();
}

// view: { found: Map(id->foundAt), wrongMarks, sparkles, hintDiff, cursor }
function drawPanel(ctx, scene, t, seed, isTwin, view) {
  ctx.clearRect(0, 0, POSTCARD_W, POSTCARD_H);
  scene.paint(ctx, t, seed, isTwin ? twinFlags(scene) : {});
  if (view.hintDiff) drawHintGlow(ctx, view.hintDiff, t);
  for (const diff of scene.differences) {
    if (view.found.has(diff.id)) drawFoundRing(ctx, diff, view.found.get(diff.id), t);
  }
  for (const mark of view.wrongMarks) {
    if (mark.twin === isTwin) drawWrongMark(ctx, mark, t);
  }
  drawSparkles(ctx, view.sparkles, t);
  if (view.cursor && view.cursor.twin === isTwin) drawCrosshair(ctx, view.cursor);
}

// Small still render for the album cards.
function drawThumbnail(canvas, scene, seed) {
  const ctx = canvas.getContext('2d');
  const scale = Math.max(canvas.width / POSTCARD_W, canvas.height / POSTCARD_H);
  ctx.save();
  ctx.translate((canvas.width - POSTCARD_W * scale) / 2,
    (canvas.height - POSTCARD_H * scale) / 2);
  ctx.scale(scale, scale);
  scene.paint(ctx, 2.4, seed, {});
  ctx.restore();
}
