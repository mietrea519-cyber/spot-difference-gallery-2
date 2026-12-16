// scenes.js — postcard painters, part one: harbor, market, pine camp.
// Each painter draws the ORIGINAL; flags in `v` switch on the twin's lies
// (one flag per difference, named in differences.js). Ambience animates
// with `t`, but every difference itself stays perfectly still.


/* ---------------- 1 · Harbor Dawn ---------------- */
function paintHarborDawn(ctx, t, seed, v) {
  skyGradient(ctx, [[0, '#8ec9e8'], [0.42, '#f7d9a8'], [0.62, '#ffb37e'], [1, '#ff9d76']]);
  sunWithRays(ctx, 468, 72, 29, v.sun ? '#e86a92' : '#ffc93c', t);
  const drift = (t * 6) % 640;
  cloud(ctx, ((90 + drift) % 640) - 40, 58, 0.9, 'rgba(255,244,224,.92)');
  cloud(ctx, ((330 + drift * 0.6) % 640) - 40, 40, 0.65, 'rgba(255,244,224,.8)');
  cloud(ctx, 205, 108, 0.55, 'rgba(255,238,214,.75)');
  // Distant headland + sea
  polygon(ctx, [[0, 252], [120, 208], [250, 238], [380, 214], [560, 244], [560, 420], [0, 420]], '#7d9bb5');
  rect(ctx, 0, 258, 560, 162, '#2e7fa8');
  rect(ctx, 0, 258, 560, 10, '#57a8c9');
  for (let i = 0; i < 26; i++) {
    const rng = seededRandom(seed + i * 7);
    const x = rng() * 540 + 10, y = 278 + rng() * 118;
    const wob = Math.sin(t * 1.6 + i * 1.7) * 4;
    strokeLine(ctx, x + wob, y, x + 20 + wob, y, 'rgba(255,255,255,.4)', 2.4);
  }
  // Sun path on the water
  for (let i = 0; i < 9; i++) {
    const y = 272 + i * 15, w = 16 + i * 5 + Math.sin(t * 2 + i) * 4;
    strokeLine(ctx, 468 - w / 2, y, 468 + w / 2, y, 'rgba(255,201,60,.55)', 3.4);
  }
  // Lighthouse on its rocks
  polygon(ctx, [[38, 420], [66, 338], [128, 330], [168, 420]], '#5d6b7d');
  polygon(ctx, [[66, 338], [104, 356], [128, 330], [168, 420], [110, 420]], '#4c5a6b');
  polygon(ctx, [[84, 340], [90, 196], [118, 196], [124, 340]], '#f4ead2');
  polygon(ctx, [[88, 300], [89, 262], [120, 262], [121, 300]], '#c8433c');
  polygon(ctx, [[90, 226], [91, 196], [117, 196], [118, 226]], v.stripe ? '#1f7a72' : '#c8433c');
  rect(ctx, 86, 184, 36, 12, '#22304a');
  roundedRect(ctx, 94, 158, 20, 26, 3, '#ffd76e');
  glowDot(ctx, 104, 171, 34, 'rgba(255,215,110,.65)');
  polygon(ctx, [[88, 158], [120, 158], [104, 138]], '#22304a');
  roundedRect(ctx, 98, 308, 13, 24, 6, '#22304a');
  // Big fishing boat, centre
  const bob = Math.sin(t * 1.3) * 3;
  ctx.save(); ctx.translate(0, bob);
  polygon(ctx, [[222, 322], [392, 322], [362, 362], [252, 362]], '#8a4b32');
  polygon(ctx, [[222, 322], [392, 322], [384, 336], [232, 336]], '#c8433c');
  rect(ctx, 258, 292, 52, 30, '#f4ead2');
  rect(ctx, 266, 300, 14, 14, '#57a8c9'); rect(ctx, 288, 300, 14, 14, '#57a8c9');
  polygon(ctx, [[252, 292], [316, 292], [306, 278], [262, 278]], '#22304a');
  strokeLine(ctx, 338, 322, 338, 196, '#6b4a2f', 5);
  polygon(ctx, [[342, 202], [342, 300], [386, 300]], '#fff6e0');
  polygon(ctx, [[334, 214], [334, 300], [300, 300]], '#ffe3b3');
  if (!v.flag) polygon(ctx, [[338, 196], [338, 212], [366, 204]], '#c8433c');
  circle(ctx, 240, 306, 9, '#f4ead2'); circle(ctx, 240, 306, 4.5, '#c8433c');
  ctx.restore();
  ellipse(ctx, 307, 372, 92, 8, 'rgba(255,255,255,.28)');
  // Small rowing boat, right (missing on the twin)
  if (!v.rowboat) {
    const bob2 = Math.sin(t * 1.7 + 2) * 2.4;
    ctx.save(); ctx.translate(0, bob2);
    polygon(ctx, [[414, 312], [494, 312], [476, 334], [430, 334]], '#1f7a72');
    rect(ctx, 414, 304, 80, 9, '#f4ead2');
    strokeLine(ctx, 454, 304, 454, 262, '#6b4a2f', 4);
    polygon(ctx, [[457, 266], [457, 302], [486, 302]], '#ffd76e');
    ctx.restore();
    ellipse(ctx, 454, 342, 48, 6, 'rgba(255,255,255,.25)');
  }
  // Dock foreground with crates and a barrel
  rect(ctx, 0, 384, 560, 36, '#7a5636');
  for (let x = 0; x < 560; x += 46) strokeLine(ctx, x, 384, x, 420, '#654628', 3);
  rect(ctx, 0, 384, 560, 6, '#966f45');
  rect(ctx, 150, 344, 44, 40, '#a9763f'); rect(ctx, 158, 312, 36, 34, '#bd8748');
  strokeLine(ctx, 150, 344, 194, 384, '#7a5636', 3); strokeLine(ctx, 194, 344, 150, 384, '#7a5636', 3);
  if (!v.barrel) {
    roundedRect(ctx, 70, 338, 34, 48, 9, '#8a4b32');
    rect(ctx, 70, 350, 34, 5, '#5d6b7d'); rect(ctx, 70, 370, 34, 5, '#5d6b7d');
  }
  circle(ctx, 520, 362, 15, '#c8433c'); circle(ctx, 520, 362, 7, '#f4ead2');
  // Gulls (the middle one is missing on the twin)
  gull(ctx, 238, 66, 1, '#33506e', t * 5);
  if (!v.gull) gull(ctx, 352, 88, 0.85, '#33506e', t * 5 + 2);
  gull(ctx, 150, 128, 0.7, '#33506e', t * 5 + 4);
}

/* ---------------- 2 · Lantern Market ---------------- */
function hangingLantern(ctx, x, y, color, sway) {
  const dx = Math.sin(sway) * 3;
  strokeLine(ctx, x, y - 16, x + dx, y - 4, '#2b2135', 2);
  ellipse(ctx, x + dx, y + 9, 13, 15, color);
  ellipse(ctx, x + dx - 4, y + 4, 5, 8, 'rgba(255,255,255,.4)');
  rect(ctx, x + dx - 6, y - 7, 12, 4, '#d99a2b');
  strokeLine(ctx, x + dx, y + 24, x + dx, y + 32, '#d99a2b', 2.4);
  glowDot(ctx, x + dx, y + 9, 30, 'rgba(255,190,90,.4)');
}

function paintLanternMarket(ctx, t, seed, v) {
  skyGradient(ctx, [[0, '#2c2a55'], [0.55, '#5b3a6e'], [1, '#8a4a63']]);
  const rng = seededRandom(seed);
  for (let i = 0; i < 40; i++) circle(ctx, rng() * 560, rng() * 130, 1.4, 'rgba(255,255,255,.75)');
  circle(ctx, 512, 44, 17, '#f7ead0'); circle(ctx, 504, 38, 15, '#37315e');
  // Rooftop silhouettes
  polygon(ctx, [[0, 210], [0, 130], [70, 104], [140, 130], [140, 210]], '#3a2c50');
  polygon(ctx, [[420, 210], [420, 122], [492, 96], [560, 124], [560, 210]], '#3a2c50');
  for (const [wx, wy] of [[34, 158], [88, 146], [462, 150], [516, 140]])
    roundedRect(ctx, wx, wy, 17, 22, 2, '#ffd76e');
  // Two strings of lanterns
  for (const [y0, sag] of [[52, 34], [104, 26]]) {
    ctx.strokeStyle = '#241c33'; ctx.lineWidth = 2.4; ctx.beginPath();
    ctx.moveTo(-6, y0); ctx.quadraticCurveTo(280, y0 + sag * 2, 566, y0); ctx.stroke();
    const colors = ['#e8544a', '#f2a03d', '#e86a92', '#3fa7a0', '#f2c94c'];
    for (let i = 0; i < 7; i++) {
      const px = 46 + i * 78;
      const py = y0 + sag * 2 * (1 - Math.pow((px - 280) / 286, 2)) * 0.92;
      let color = colors[(i + (y0 > 60 ? 2 : 0)) % colors.length];
      if (v.lantern && y0 === 52 && i === 1) color = '#3fa7a0';
      hangingLantern(ctx, px, py + 12, color, t * 1.4 + i * 1.3 + y0);
    }
  }
  // Centre sign
  roundedRect(ctx, 196, 128, 168, 44, 9, '#22304a');
  roundedRect(ctx, 202, 134, 156, 32, 6, '#f7ead0');
  label(ctx, v.sign ? 'PIE HOUSE' : 'TEA HOUSE', 280, 151, 24, '#c8433c');
  circle(ctx, 210, 150, 4, '#d99a2b'); circle(ctx, 350, 150, 4, '#d99a2b');
  // Left stall — fruit
  rect(ctx, 34, 238, 12, 128, '#5d4030'); rect(ctx, 196, 238, 12, 128, '#5d4030');
  stripedAwning(ctx, 22, 196, 198, 34, '#1f7a72', '#f4ead2');
  rect(ctx, 30, 316, 182, 16, '#7a5636'); rect(ctx, 38, 332, 166, 52, '#5d4030');
  const fruit = v.fruit ? '#7fb069' : '#f28c28';
  for (const [fx, fy] of [[66, 302], [88, 302], [77, 286], [120, 302], [142, 302], [131, 286]])
    circle(ctx, fx, fy, 13, fx < 100 ? fruit : '#c8433c');
  for (const jx of [168, 190]) { roundedRect(ctx, jx, 278, 17, 38, 4, '#a8d8d2'); rect(ctx, jx, 278, 17, 7, '#d99a2b'); }
  // Hanging plant (missing on the twin)
  if (!v.plant) {
    strokeLine(ctx, 52, 232, 52, 252, '#2b2135', 2);
    polygon(ctx, [[38, 252], [66, 252], [60, 274], [44, 274]], '#c8433c');
    for (const [lx, ly] of [[42, 244], [52, 236], [62, 244], [47, 250], [58, 250]])
      ellipse(ctx, lx, ly, 8, 5, '#3f7d4e');
  }
  // Right stall — cakes and jars
  rect(ctx, 352, 238, 12, 128, '#5d4030'); rect(ctx, 514, 238, 12, 128, '#5d4030');
  stripedAwning(ctx, 340, 196, 198, 34, v.awning ? '#7b5ea7' : '#c8433c', '#f4ead2');
  rect(ctx, 348, 316, 182, 16, '#7a5636'); rect(ctx, 356, 332, 166, 52, '#5d4030');
  for (const [cx, cy, cc] of [[392, 300, '#f7ead0'], [392, 282, '#e86a92'], [440, 300, '#f7ead0'], [440, 282, '#8a5a33']])
    roundedRect(ctx, cx - 22, cy - 9, 44, 18, 5, cc);
  circle(ctx, 392, 268, 6, '#c8433c'); circle(ctx, 440, 268, 6, '#c8433c');
  for (const jx of [478, 500]) { roundedRect(ctx, jx, 278, 17, 38, 4, '#f2c94c'); rect(ctx, jx, 278, 17, 7, '#c8433c'); }
  // Ground, crates, stools, cat
  rect(ctx, 0, 384, 560, 36, '#453155');
  for (let x = 12; x < 560; x += 64) ellipse(ctx, x, 402, 26, 7, 'rgba(255,255,255,.07)');
  rect(ctx, 452, 352, 46, 34, '#a9763f');
  strokeLine(ctx, 452, 352, 498, 386, '#7a5636', 3); strokeLine(ctx, 498, 352, 452, 386, '#7a5636', 3);
  if (!v.cat) catSilhouette(ctx, 474, 340, 0.95, '#2b2135');
  roundedRect(ctx, 244, 356, 34, 10, 4, '#8a5a33'); rect(ctx, 252, 366, 6, 20, '#5d4030'); rect(ctx, 264, 366, 6, 20, '#5d4030');
  roundedRect(ctx, 292, 356, 34, 10, 4, '#8a5a33'); rect(ctx, 300, 366, 6, 20, '#5d4030'); rect(ctx, 312, 366, 6, 20, '#5d4030');
  glowDot(ctx, 280, 300, 190, 'rgba(255,180,90,.16)');
}

/* ---------------- 3 · Pine Camp ---------------- */
function paintPineCamp(ctx, t, seed, v) {
  skyGradient(ctx, [[0, '#1d2b53'], [0.5, '#3d4a7a'], [0.78, '#7a5a7e'], [1, '#b06a5e']]);
  const rng = seededRandom(seed);
  for (let i = 0; i < 70; i++) {
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.2 + i * 2.1));
    circle(ctx, rng() * 560, rng() * 170, 1.5, `rgba(255,255,255,${tw})`);
  }
  // Moon: crescent on the original, full on the twin
  circle(ctx, 484, 62, 24, '#f7ead0');
  if (!v.moon) circle(ctx, 472, 54, 21, '#26335c');
  glowDot(ctx, 484, 62, 52, 'rgba(247,234,208,.35)');
  // Mountains (snow cap missing on the twin)
  polygon(ctx, [[-10, 268], [128, 108], [268, 268]], '#46557e');
  if (!v.snow) polygon(ctx, [[104, 140], [128, 108], [154, 141], [140, 132], [128, 144], [116, 131]], '#f2f5fa');
  polygon(ctx, [[190, 268], [330, 140], [470, 268]], '#3a4a72');
  polygon(ctx, [[308, 166], [330, 140], [354, 167], [341, 158], [330, 169], [319, 157]], '#e8eef7');
  // Forest layers
  for (let i = 0; i < 9; i++) pineTree(ctx, 24 + i * 64, 292, 104, '#24365c', '#2c4470');
  rect(ctx, 0, 282, 560, 138, '#2e4a3a');
  ellipse(ctx, 280, 398, 330, 52, '#38604a');
  pineTree(ctx, 44, 392, 168, '#1d3a2a', '#26503a');
  pineTree(ctx, 522, 396, 182, '#1d3a2a', '#26503a');
  pineTree(ctx, 96, 372, 118, '#22452f', '#2c5a3e');
  // Owl on the right branch (missing on the twin)
  strokeLine(ctx, 478, 176, 528, 158, '#4a3626', 7);
  if (!v.owl) {
    ellipse(ctx, 500, 138, 15, 19, '#8a6a45');
    ellipse(ctx, 500, 146, 9, 12, '#d9c39a');
    circle(ctx, 494, 128, 6.5, '#f7ead0'); circle(ctx, 506, 128, 6.5, '#f7ead0');
    circle(ctx, 494, 128, 3, '#22304a'); circle(ctx, 506, 128, 3, '#22304a');
    polygon(ctx, [[496, 134], [504, 134], [500, 140]], '#d99a2b');
    polygon(ctx, [[487, 116], [491, 106], [496, 115]], '#8a6a45');
    polygon(ctx, [[504, 115], [509, 106], [513, 116]], '#8a6a45');
  }
  // Tent (window light out on the twin)
  polygon(ctx, [[150, 356], [238, 238], [326, 356]], '#d97b3f');
  polygon(ctx, [[238, 238], [326, 356], [272, 356]], '#c4662f');
  polygon(ctx, [[214, 356], [238, 292], [262, 356]], '#7a3b1e');
  polygon(ctx, [[238, 292], [262, 356], [244, 356]], '#93502a');
  circle(ctx, 238, 272, 13, v.tentlight ? '#5a3a26' : '#ffd76e');
  if (!v.tentlight) glowDot(ctx, 238, 272, 30, 'rgba(255,215,110,.55)');
  strokeLine(ctx, 150, 356, 118, 380, '#d9c39a', 2.4);
  strokeLine(ctx, 326, 356, 356, 380, '#d9c39a', 2.4);
  // Signpost (text changes on the twin)
  rect(ctx, 78, 300, 8, 84, '#6b4a2f');
  roundedRect(ctx, 38, 282, 92, 30, 5, '#8a5a33');
  label(ctx, v.sign ? 'PINE →' : 'LAKE →', 84, 298, 19, '#f7ead0');
  // Backpack (colour changes on the twin)
  roundedRect(ctx, 146, 330, 42, 52, 12, v.pack ? '#3a6ea5' : '#c8433c');
  roundedRect(ctx, 156, 352, 22, 22, 6, v.pack ? '#2c5784' : '#a03330');
  roundedRect(ctx, 158, 318, 18, 16, 7, v.pack ? '#2c5784' : '#a03330');
  // Campfire with animated flames
  ellipse(ctx, 416, 388, 74, 15, '#24382c');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI;
    circle(ctx, 416 + Math.cos(a) * 52, 384 + Math.sin(a) * 10, 9, '#6d7684');
  }
  strokeLine(ctx, 386, 386, 446, 372, '#5d4030', 9);
  strokeLine(ctx, 446, 386, 386, 372, '#6b4a2f', 9);
  const flick = Math.sin(t * 9) * 4 + Math.sin(t * 15.7) * 2.5;
  polygon(ctx, [[392, 378], [416, 322 + flick], [440, 378]], '#e86a2e');
  polygon(ctx, [[402, 378], [416, 340 + flick * 0.7], [432, 378]], '#f2a03d');
  polygon(ctx, [[409, 378], [416, 356 + flick * 0.4], [424, 378]], '#ffd76e');
  glowDot(ctx, 416, 362, 88, 'rgba(255,150,60,.35)');
  for (let i = 0; i < 6; i++) {
    const rise = ((t * 22 + i * 17) % 62);
    circle(ctx, 404 + ((i * 23) % 26) + Math.sin(t * 3 + i) * 4, 366 - rise, 2.2,
      `rgba(255,190,90,${0.85 - rise / 80})`);
  }
  // Log seat + mug (mug missing on the twin)
  roundedRect(ctx, 330, 382, 62, 17, 8, '#7a5636');
  circle(ctx, 338, 390, 8, '#c9a06a'); circle(ctx, 338, 390, 4, '#a9763f');
  if (!v.mug) {
    roundedRect(ctx, 366, 362, 17, 19, 3, '#3fa7a0');
    ctx.strokeStyle = '#3fa7a0'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(386, 371, 6, -1.2, 1.2); ctx.stroke();
  }
  // Fireflies
  const frng = seededRandom(seed + 99);
  for (let i = 0; i < 12; i++) {
    const fx = 60 + frng() * 440, fy = 286 + frng() * 96;
    const pulse = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.8 + i * 1.9));
    circle(ctx, fx + Math.sin(t + i) * 5, fy, 2.4, `rgba(255,240,150,${pulse})`);
  }
}
