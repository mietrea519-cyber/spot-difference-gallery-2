// scenes-more.js — postcard painters, part two: workshop, rainy street,
// rooftop garden. Same contract as scenes.js: flags in `v` are the lies.


/* ---------------- 4 · The Clockmaker's Workshop ---------------- */
function wallGear(ctx, x, y, r, color, angle) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.rotate((i / 8) * Math.PI * 2);
    ctx.fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.34);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e9dcc0';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  circle(ctx, x, y, r * 0.16, '#5d4030');
}

function paintClockmakersWorkshop(ctx, t, seed, v) {
  rect(ctx, 0, 0, 560, 420, '#e9dcc0');
  for (let x = 0; x < 560; x += 56) strokeLine(ctx, x, 0, x, 300, 'rgba(120,90,50,.12)', 2);
  rect(ctx, 0, 300, 560, 120, '#8a5a33');
  for (let x = 0; x < 560; x += 70) strokeLine(ctx, x, 300, x - 26, 420, 'rgba(60,35,15,.35)', 3);
  rect(ctx, 0, 292, 560, 10, '#6b4a2f');
  // Poster (word changes on the twin)
  roundedRect(ctx, 52, 62, 128, 150, 4, '#f7ead0');
  rect(ctx, 52, 62, 128, 14, '#c8433c');
  label(ctx, v.poster ? 'MAKE' : 'FIX', 116, 118, 40, '#22304a');
  label(ctx, '· it ·', 116, 152, 20, '#c8433c');
  label(ctx, 'EST. 1962', 116, 188, 14, '#4a5872');
  // Big wall clock (hands tell a different time on the twin)
  circle(ctx, 288, 122, 62, '#6b4a2f');
  circle(ctx, 288, 122, 54, '#fffaf0');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx, 288 + Math.sin(a) * 45, 122 - Math.cos(a) * 45,
      288 + Math.sin(a) * 51, 122 - Math.cos(a) * 51, '#22304a', i % 3 ? 2.4 : 4.4);
  }
  const hourA = (v.clock ? 9.35 : 4.1) / 12 * Math.PI * 2;
  const minA = (v.clock ? 52 : 8) / 60 * Math.PI * 2;
  strokeLine(ctx, 288, 122, 288 + Math.sin(hourA) * 30, 122 - Math.cos(hourA) * 30, '#22304a', 6);
  strokeLine(ctx, 288, 122, 288 + Math.sin(minA) * 44, 122 - Math.cos(minA) * 44, '#c8433c', 4);
  circle(ctx, 288, 122, 5.5, '#22304a');
  // Wall gears, slowly turning (one changes metal on the twin)
  wallGear(ctx, 414, 96, 30, v.gear ? '#3fa7a0' : '#d99a2b', t * 0.25);
  wallGear(ctx, 466, 140, 21, '#b08a4f', -t * 0.36);
  wallGear(ctx, 404, 158, 16, '#8a6a45', -t * 0.45);
  // Shelves with jars, books and a plant (flower missing on the twin)
  for (const sy of [216, 262]) {
    rect(ctx, 392, sy + 34, 148, 8, '#6b4a2f');
    rect(ctx, 400, sy + 42, 8, 14, '#5d4030'); rect(ctx, 524, sy + 42, 8, 14, '#5d4030');
  }
  const jarColors = ['#a8d8d2', '#f2c94c', '#e86a92'];
  jarColors.forEach((c, i) => {
    roundedRect(ctx, 402 + i * 30, 218, 22, 32, 4, c);
    rect(ctx, 402 + i * 30, 218, 22, 6, '#6b4a2f');
  });
  polygon(ctx, [[508, 250], [534, 250], [528, 226], [514, 226]], '#c8433c');
  for (const [lx, ly] of [[512, 218], [521, 208], [530, 218]])
    ellipse(ctx, lx, ly, 8, 5.5, '#3f7d4e');
  if (!v.flower) { circle(ctx, 521, 202, 7, '#e86a92'); circle(ctx, 521, 202, 3, '#ffd76e'); }
  const bookColors = ['#c8433c', '#1f7a72', '#22304a', '#d99a2b', '#7b5ea7'];
  bookColors.forEach((c, i) => rect(ctx, 404 + i * 19, 262, 15, 34, c));
  roundedRect(ctx, 506, 270, 30, 26, 3, '#8a5a33');
  label(ctx, '⚙', 521, 284, 17, '#f7ead0');
  // Workbench with tools
  rect(ctx, 60, 330, 360, 16, '#7a5636');
  rect(ctx, 76, 346, 14, 58, '#5d4030'); rect(ctx, 390, 346, 14, 58, '#5d4030');
  rect(ctx, 60, 386, 360, 9, '#5d4030');
  // Desk lamp (lit on the original, dark on the twin)
  strokeLine(ctx, 104, 330, 128, 272, '#22304a', 6);
  strokeLine(ctx, 128, 272, 158, 252, '#22304a', 6);
  ellipse(ctx, 104, 332, 22, 6, '#22304a');
  polygon(ctx, [[140, 236], [182, 248], [166, 272], [132, 258]], '#1f7a72');
  if (!v.lamp) {
    circle(ctx, 158, 262, 9, '#ffd76e');
    glowDot(ctx, 158, 262, 74, 'rgba(255,215,110,.55)');
    polygon(ctx, [[150, 268], [176, 276], [230, 330], [120, 330]], 'rgba(255,220,140,.2)');
  }
  // Open clock case, screwdrivers, magnifier
  circle(ctx, 238, 312, 21, '#d99a2b'); circle(ctx, 238, 312, 15, '#fffaf0');
  strokeLine(ctx, 238, 312, 238, 300, '#22304a', 3);
  strokeLine(ctx, 238, 312, 247, 316, '#c8433c', 3);
  for (const [tx, tc] of [[282, '#c8433c'], [300, '#1f7a72']]) {
    strokeLine(ctx, tx, 326, tx + 16, 310, '#9aa5b5', 4);
    strokeLine(ctx, tx - 8, 334, tx, 326, tc, 7);
  }
  // Wrench (missing on the twin)
  if (!v.wrench) {
    ctx.save(); ctx.translate(352, 318); ctx.rotate(-0.5);
    roundedRect(ctx, -6, -4, 44, 9, 4, '#9aa5b5');
    circle(ctx, -10, 0, 10, '#9aa5b5');
    polygon(ctx, [[-20, -8], [-8, 0], [-20, 8]], '#e9dcc0');
    ctx.restore();
  }
  // Stool, rug, sleeping cat (cat missing on the twin)
  roundedRect(ctx, 196, 368, 52, 12, 6, '#c8433c');
  strokeLine(ctx, 206, 380, 198, 410, '#5d4030', 6);
  strokeLine(ctx, 238, 380, 246, 410, '#5d4030', 6);
  ellipse(ctx, 468, 392, 82, 20, '#7b5ea7');
  ellipse(ctx, 468, 392, 60, 13, '#9378bd');
  if (!v.cat) {
    ellipse(ctx, 462, 378, 34, 15, '#e8a04c');
    circle(ctx, 494, 370, 14, '#e8a04c');
    polygon(ctx, [[484, 360], [486, 348], [493, 358]], '#e8a04c');
    polygon(ctx, [[497, 358], [503, 348], [506, 360]], '#e8a04c');
    ctx.strokeStyle = '#c47f30'; ctx.lineWidth = 3;
    for (const sx of [444, 458, 472]) {
      ctx.beginPath(); ctx.moveTo(sx, 366); ctx.lineTo(sx + 3, 380); ctx.stroke();
    }
    label(ctx, 'z z', 512, 344, 15, '#4a5872');
  }
  // Pendant light
  strokeLine(ctx, 288, 0, 288, 34, '#22304a', 3);
  polygon(ctx, [[262, 58], [314, 58], [298, 34], [278, 34]], '#c8433c');
  circle(ctx, 288, 62, 8, '#ffd76e');
  glowDot(ctx, 288, 66, 60, 'rgba(255,215,110,.35)');
}

/* ---------------- 5 · Rainy Night Street ---------------- */
function paintRainyNightStreet(ctx, t, seed, v) {
  skyGradient(ctx, [[0, '#141c38'], [0.6, '#24304f'], [1, '#33415e']]);
  if (!v.moon) {
    circle(ctx, 502, 50, 21, '#f7ead0');
    circle(ctx, 491, 43, 18, '#182242');
    glowDot(ctx, 502, 50, 46, 'rgba(247,234,208,.3)');
  }
  cloud(ctx, 120, 52, 1.1, 'rgba(40,52,84,.95)');
  cloud(ctx, 330, 34, 0.9, 'rgba(40,52,84,.9)');
  // Far skyline
  const rng = seededRandom(seed);
  for (let i = 0; i < 7; i++) {
    const bw = 62 + rng() * 30, bh = 150 + rng() * 110, bx = i * 82 - 12;
    rect(ctx, bx, 330 - bh, bw, bh, '#1d2947');
    for (let wy = 330 - bh + 16; wy < 312; wy += 26)
      for (let wx = bx + 10; wx < bx + bw - 12; wx += 22)
        if (rng() > 0.45) rect(ctx, wx, wy, 11, 15, rng() > 0.3 ? '#ffd76e' : '#9fc6e8');
  }
  // Left building with shop (one window goes dark; awning changes)
  rect(ctx, 0, 96, 216, 252, '#4a3550');
  rect(ctx, 0, 96, 216, 12, '#382740');
  for (const [wx, wy] of [[28, 128], [92, 128], [156, 128], [28, 182], [92, 182], [156, 182]]) {
    const dark = v.window && wx === 92 && wy === 128;
    roundedRect(ctx, wx, wy, 38, 42, 3, dark ? '#241a30' : '#ffd76e');
    strokeLine(ctx, wx + 19, wy, wx + 19, wy + 42, '#382740', 3);
    strokeLine(ctx, wx, wy + 21, wx + 38, wy + 21, '#382740', 3);
  }
  stripedAwning(ctx, 14, 240, 188, 30, v.awning ? '#1f7a72' : '#c8433c', '#f4ead2', 6);
  roundedRect(ctx, 26, 282, 110, 66, 4, '#ffe9b0');
  label(ctx, 'BAKERY', 81, 300, 17, '#8a4b32');
  for (const bx of [48, 76, 104]) ellipse(ctx, bx, 328, 12, 8, '#d99a2b');
  roundedRect(ctx, 152, 282, 42, 66, 4, '#382740');
  circle(ctx, 186, 316, 3.5, '#ffd76e');
  // Right building with neon sign (word changes) and window cat
  rect(ctx, 392, 78, 168, 270, '#2e3a5c');
  rect(ctx, 392, 78, 168, 12, '#222c47');
  for (const [wx, wy] of [[416, 112], [492, 112], [416, 176], [492, 176], [416, 240], [492, 240]]) {
    roundedRect(ctx, wx, wy, 40, 44, 3, (wx + wy) % 3 ? '#ffd76e' : '#9fc6e8');
    strokeLine(ctx, wx + 20, wy, wx + 20, wy + 44, '#222c47', 3);
  }
  if (!v.cat) catSilhouette(ctx, 512, 208, 0.72, '#141c38');
  const neonFlicker = 0.82 + 0.18 * Math.sin(t * 7) * Math.sin(t * 2.3);
  roundedRect(ctx, 344, 92, 44, 148, 10, '#1a1430');
  ctx.save();
  ctx.globalAlpha = neonFlicker;
  const word = v.neon ? 'CAFÉ' : 'BAR';
  [...word].forEach((ch, i) => label(ctx, ch, 366, 124 + i * 34, 27, '#ff7eb0'));
  ctx.restore();
  glowDot(ctx, 366, 166, 78, 'rgba(255,110,170,.32)');
  // Street + puddles
  rect(ctx, 0, 348, 560, 72, '#232c44');
  for (let x = 20; x < 560; x += 92) rect(ctx, x, 380, 44, 6, 'rgba(247,234,208,.5)');
  ellipse(ctx, 150, 398, 66, 11, 'rgba(140,180,230,.4)');
  ellipse(ctx, 420, 406, 84, 12, 'rgba(255,140,190,.3)');
  ellipse(ctx, 300, 366, 52, 8, 'rgba(140,180,230,.35)');
  // Streetlamp (glow colour changes on the twin)
  strokeLine(ctx, 252, 356, 252, 206, '#141c38', 7);
  strokeLine(ctx, 252, 206, 282, 192, '#141c38', 6);
  circle(ctx, 288, 192, 11, v.lamp ? '#8fe3b0' : '#ffd76e');
  glowDot(ctx, 288, 192, 62, v.lamp ? 'rgba(120,230,160,.5)' : 'rgba(255,215,110,.55)');
  // Traffic cone (missing on the twin)
  if (!v.cone) {
    polygon(ctx, [[132, 392], [150, 348], [168, 392]], '#e86a2e');
    polygon(ctx, [[141, 372], [159, 372], [163, 382], [137, 382]], '#f7ead0');
    rect(ctx, 126, 392, 48, 7, '#c85a24');
  }
  // Figure with umbrella (umbrella colour changes)
  const walk = Math.sin(t * 2.2) * 2;
  strokeLine(ctx, 322, 356, 310 + walk, 392, '#141c38', 8);
  strokeLine(ctx, 322, 356, 336 - walk, 392, '#141c38', 8);
  polygon(ctx, [[306, 358], [312, 306], [334, 306], [340, 358]], '#3a6ea5');
  circle(ctx, 323, 292, 13, '#e8b48c');
  polygon(ctx, [[310, 288], [336, 288], [330, 274], [316, 274]], '#c8433c');
  const umb = v.umbrella ? '#f2c94c' : '#c8433c';
  ctx.fillStyle = umb;
  ctx.beginPath(); ctx.arc(323, 282, 56, Math.PI, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i <= 4; i++) {
    const a = Math.PI + (i / 4) * Math.PI;
    strokeLine(ctx, 323, 282, 323 + Math.cos(a) * 56, 282 + Math.sin(a) * 56, 'rgba(0,0,0,.18)', 2.4);
  }
  strokeLine(ctx, 323, 226, 323, 330, '#141c38', 3.4);
  ellipse(ctx, 323, 398, 44, 7, 'rgba(140,180,230,.35)');
  // Rain
  ctx.strokeStyle = 'rgba(180,210,240,.5)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  const rrng = seededRandom(seed + 7);
  ctx.beginPath();
  for (let i = 0; i < 90; i++) {
    const rx = (rrng() * 600 + t * 130) % 600 - 20;
    const ry = (rrng() * 460 + t * 420) % 460 - 20;
    ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 13);
  }
  ctx.stroke();
}

/* ---------------- 6 · Rooftop Garden ---------------- */
function sunflower(ctx, x, baseY, headY, withHead) {
  strokeLine(ctx, x, baseY, x, headY, '#3f7d4e', 5);
  ellipse(ctx, x - 13, (baseY + headY) / 2 + 12, 14, 6, '#4c9459');
  ellipse(ctx, x + 13, (baseY + headY) / 2 - 8, 14, 6, '#3f7d4e');
  if (!withHead) return;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 19, headY + Math.sin(a) * 19, 11, 6, '#f2c94c');
  }
  circle(ctx, x, headY, 15, '#6b4a2f');
  circle(ctx, x - 4, headY - 4, 2.4, '#8a6a45'); circle(ctx, x + 5, headY + 3, 2.4, '#8a6a45');
}

function paintRooftopGarden(ctx, t, seed, v) {
  skyGradient(ctx, [[0, '#7ec8e8'], [0.55, '#bfe6f2'], [1, '#fdf0d0']]);
  sunWithRays(ctx, 66, 60, 26, '#ffc93c', t);
  const drift = (t * 5) % 640;
  cloud(ctx, ((250 + drift) % 640) - 40, 52, 0.85, 'rgba(255,255,255,.95)');
  cloud(ctx, ((480 + drift * 0.55) % 640) - 40, 96, 0.6, 'rgba(255,255,255,.85)');
  // Distant skyline
  const rng = seededRandom(seed);
  for (let i = 0; i < 10; i++) {
    const bw = 44 + rng() * 34, bh = 66 + rng() * 86, bx = i * 58 - 8;
    rect(ctx, bx, 252 - bh, bw, bh, 'rgba(110,140,175,.55)');
    for (let wy = 252 - bh + 12; wy < 240; wy += 20)
      for (let wx = bx + 8; wx < bx + bw - 10; wx += 17)
        if (rng() > 0.5) rect(ctx, wx, wy, 8, 11, 'rgba(255,255,255,.55)');
  }
  // Bunting across the top (one flag changes colour)
  ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(6, 34); ctx.quadraticCurveTo(280, 104, 554, 30); ctx.stroke();
  const flagColors = ['#c8433c', '#f2c94c', '#1f7a72', '#e86a92', '#3a6ea5'];
  for (let i = 0; i < 11; i++) {
    const fx = 34 + i * 50;
    const fy = 40 + 58 * (1 - Math.pow((fx - 280) / 286, 2)) * 0.92;
    let color = flagColors[i % flagColors.length];
    if (v.bunting && i === 5) color = '#7b5ea7';
    const sway = Math.sin(t * 2 + i) * 2;
    polygon(ctx, [[fx - 13, fy], [fx + 13, fy], [fx + sway, fy + 27]], color);
  }
  // Fence + rooftop floor
  rect(ctx, 0, 246, 560, 12, '#a9763f');
  for (let x = 8; x < 560; x += 38) rect(ctx, x, 232, 9, 66, '#bd8748');
  rect(ctx, 0, 290, 560, 10, '#a9763f');
  rect(ctx, 0, 356, 560, 64, '#c9b18c');
  for (let x = 0; x < 560; x += 64) strokeLine(ctx, x, 356, x - 20, 420, 'rgba(120,90,50,.3)', 3);
  // Birdhouse on the right post (missing on the twin)
  if (!v.birdhouse) {
    rect(ctx, 486, 196, 44, 42, '#3a6ea5');
    polygon(ctx, [[480, 198], [536, 198], [508, 172]], '#c8433c');
    circle(ctx, 508, 214, 9, '#22304a');
    strokeLine(ctx, 498, 230, 518, 230, '#6b4a2f', 4);
    circle(ctx, 508, 224, 6, '#e86a92'); circle(ctx, 508, 218, 4.5, '#f2a0bc');
  }
  // Sunflower planter, left (middle head missing on the twin)
  roundedRect(ctx, 36, 330, 128, 44, 6, '#b05a3a');
  rect(ctx, 36, 330, 128, 10, '#8a4430');
  sunflower(ctx, 62, 334, 222, true);
  sunflower(ctx, 100, 334, 196, !v.sunflower);
  sunflower(ctx, 138, 334, 230, true);
  // Tomato trellis, centre (tomatoes missing on the twin)
  for (const tx of [216, 262, 308]) strokeLine(ctx, tx, 356, tx, 216, '#8a6a45', 4);
  for (const ty of [244, 282, 320]) strokeLine(ctx, 208, ty, 316, ty, '#8a6a45', 3);
  const leafRng = seededRandom(seed + 31);
  for (let i = 0; i < 26; i++)
    ellipse(ctx, 216 + leafRng() * 92, 228 + leafRng() * 116, 13, 8,
      i % 2 ? '#3f7d4e' : '#4c9459');
  if (!v.tomatoes) {
    for (const [tx, ty] of [[236, 268], [262, 292], [288, 262], [248, 318], [292, 316]])
      { circle(ctx, tx, ty, 10, '#d9402e'); circle(ctx, tx - 3, ty - 3, 3.4, 'rgba(255,255,255,.5)'); }
  }
  roundedRect(ctx, 204, 348, 120, 30, 6, '#7a5636');
  // Herb boxes, right
  roundedRect(ctx, 352, 336, 128, 40, 6, '#1f7a72');
  rect(ctx, 352, 336, 128, 9, '#17635c');
  const herbRng = seededRandom(seed + 53);
  for (let i = 0; i < 16; i++) {
    const hx = 362 + herbRng() * 108;
    ellipse(ctx, hx, 322 - herbRng() * 22, 11, 7, i % 3 ? '#4c9459' : '#7fb069');
  }
  for (const [fx, fc] of [[386, '#e86a92'], [424, '#f2c94c'], [456, '#e86a92']])
    circle(ctx, fx, 306, 7, fc);
  // Planter sign (word changes on the twin)
  roundedRect(ctx, 150, 316, 86, 34, 5, '#f7ead0');
  rect(ctx, 188, 350, 8, 26, '#6b4a2f');
  label(ctx, v.sign ? 'BLOOM' : 'GROW', 193, 334, 20, '#1f7a72');
  // Watering can (colour changes on the twin)
  const can = v.can ? '#c8433c' : '#1f7a72';
  roundedRect(ctx, 496, 366, 46, 34, 7, can);
  polygon(ctx, [[496, 374], [466, 352], [458, 360], [492, 388]], can);
  circle(ctx, 460, 356, 8, can);
  ctx.strokeStyle = can; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(519, 364, 17, Math.PI, 0); ctx.stroke();
  for (let i = 0; i < 5; i++)
    circle(ctx, 448 - i * 3, 372 + ((t * 60 + i * 9) % 26), 2.2, 'rgba(90,160,220,.8)');
  // Bee (missing on the twin) + butterfly (colour changes)
  if (!v.bee) {
    const bx = 336 + Math.sin(t * 1.7) * 16, by = 158 + Math.cos(t * 2.3) * 9;
    ellipse(ctx, bx, by, 11, 8, '#f2c94c');
    strokeLine(ctx, bx - 3, by - 7, bx - 3, by + 7, '#22304a', 4);
    strokeLine(ctx, bx + 4, by - 7, bx + 4, by + 7, '#22304a', 4);
    ellipse(ctx, bx - 2, by - 11, 8, 5, 'rgba(255,255,255,.75)');
  }
  const bfx = 412 + Math.sin(t * 0.9) * 20, bfy = 196 + Math.sin(t * 2.6) * 8;
  const flap = 0.45 + 0.55 * Math.abs(Math.sin(t * 9));
  const wing = v.butterfly ? '#7b5ea7' : '#e8862e';
  ellipse(ctx, bfx - 10 * flap, bfy - 5, 11 * flap + 3, 8, wing);
  ellipse(ctx, bfx + 10 * flap, bfy - 5, 11 * flap + 3, 8, wing);
  ellipse(ctx, bfx, bfy, 3.4, 9, '#22304a');
  // Potted seedlings along the front
  for (const px of [66, 300, 398]) {
    polygon(ctx, [[px - 15, 392], [px + 15, 392], [px + 11, 416], [px - 11, 416]], '#b05a3a');
    ellipse(ctx, px - 6, 384, 9, 5, '#4c9459');
    ellipse(ctx, px + 6, 382, 9, 5, '#3f7d4e');
  }
}
