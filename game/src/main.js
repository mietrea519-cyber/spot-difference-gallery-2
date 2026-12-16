// main.js — The Paired Postcard Club. Album (level select), the hunt
// itself, and the solved-pair celebration. State lives here; painting,
// scoring, hints, sound and input each keep their own file.


const $ = id => document.getElementById(id);
const leftCanvas = $('panel-left'), rightCanvas = $('panel-right');
const leftCtx = leftCanvas.getContext('2d'), rightCtx = rightCanvas.getContext('2d');

const progress = createProgress(SCENES.length);
const game = {
  screen: 'levels',          // 'levels' | 'play'
  sceneIndex: 0,
  seed: 7,
  found: new Map(),          // difference id -> time found
  wrongMarks: [], sparkles: [],
  score: 0, streak: 0, mistakes: 0, hintsUsed: 0,
  startedAt: 0, elapsedBeforePause: 0, finished: false,
  hint: createHintState(),
  cursor: createKeyboardCursor(),
  message: '',
};

const scene = () => SCENES[game.sceneIndex];
const nowSeconds = () => performance.now() / 1000;
const elapsed = () => game.elapsedBeforePause +
  (game.finished ? 0 : nowSeconds() - game.startedAt);
const remaining = () => scene().differences.length - game.found.size;

/* ---------------- Album (level select) ---------------- */
function buildAlbum() {
  const grid = $('level-grid');
  grid.innerHTML = '';
  SCENES.forEach((sc, i) => {
    const card = document.createElement('button');
    card.className = 'level-card';
    const thumb = document.createElement('canvas');
    thumb.width = 380; thumb.height = 202;
    drawThumbnail(thumb, sc, 11 + i * 13);
    const meta = document.createElement('div');
    meta.className = 'level-meta';
    meta.innerHTML = `<span class="level-name">${i + 1}. ${sc.name}</span>
      <span class="level-stars">${starString(progress.stars[i])}</span>`;
    const sub = document.createElement('div');
    sub.className = 'level-sub';
    sub.innerHTML = `<span>${sc.place} · ${sc.differences.length} lies</span>
      <span class="level-diff">${sc.difficulty.toUpperCase()}</span>`;
    card.append(thumb, meta, sub);
    card.addEventListener('click', () => startScene(i));
    grid.appendChild(card);
  });
  refreshClubCard();
}

function refreshClubCard() {
  $('club-score').textContent = progress.clubScore.toLocaleString('en-US');
  $('club-stars').textContent =
    '★'.repeat(Math.min(6, Math.ceil(totalStars(progress) / 3))) +
    '☆'.repeat(Math.max(0, 6 - Math.ceil(totalStars(progress) / 3)));
}

function showAlbum() {
  game.screen = 'levels';
  $('screen-levels').classList.remove('hidden');
  $('screen-play').classList.add('hidden');
  $('overlay-complete').classList.add('hidden');
  buildAlbum();
}

/* ---------------- The hunt ---------------- */
function startScene(index, keepSeed = false) {
  game.sceneIndex = index;
  if (!keepSeed) game.seed = 1 + Math.floor(Math.random() * 100000);
  game.found = new Map();
  game.wrongMarks = []; game.sparkles = [];
  game.score = 0; game.streak = 0; game.mistakes = 0; game.hintsUsed = 0;
  game.hint = createHintState();
  game.cursor = createKeyboardCursor();
  game.finished = false;
  game.elapsedBeforePause = 0;
  game.startedAt = nowSeconds();
  game.screen = 'play';
  $('screen-levels').classList.add('hidden');
  $('screen-play').classList.remove('hidden');
  $('overlay-complete').classList.add('hidden');
  setMessage(`Postcard No. ${index + 1} from ${scene().place}. ` +
    `${scene().differences.length} lies are hiding — click where the twins disagree.`);
  playPaperFlip();
  refreshHud();
}

function setMessage(text) {
  game.message = text;
  $('message').textContent = text;
}

function refreshHud() {
  const sc = scene();
  $('scene-name').textContent = sc.name;
  $('scene-sub').textContent =
    `Postcard No. ${game.sceneIndex + 1} · ${sc.place} · ${sc.difficulty}`;
  $('counter-big').textContent = `${remaining()} of ${sc.differences.length} left`;
  $('counter-dots').textContent =
    sc.differences.map(d => game.found.has(d.id) ? '●' : '○').join('');
  $('hud-score').textContent = game.score.toLocaleString('en-US');
  const streakEl = $('hud-streak');
  streakEl.textContent = game.streak >= 2 ? `🔥 ×${game.streak}` : '—';
  streakEl.classList.toggle('hot', game.streak >= 3);
  const foundLabels = sc.differences
    .filter(d => game.found.has(d.id)).map(d => `✓ ${d.label}`);
  $('found-list').textContent = foundLabels.length
    ? foundLabels[foundLabels.length - 1] : '';
  const hintBtn = $('btn-hint');
  const ready = hintReady(game.hint, nowSeconds()) && !game.finished;
  hintBtn.disabled = !ready;
  hintBtn.textContent = game.finished ? '💡 Hint'
    : ready ? '💡 Hint (−60)'
    : `💡 Hint ${hintCooldownLeft(game.hint, nowSeconds())}s`;
}

function markAt(x, y, isTwin) {
  if (game.screen !== 'play' || game.finished) return;
  const t = nowSeconds();
  const diff = differenceAt(scene(), new Set(game.found.keys()), x, y);
  if (diff) {
    game.found.set(diff.id, t);
    game.streak += 1;
    const gained = pointsForFind(game.streak);
    game.score += gained;
    game.sparkles.push({ x: diff.x, y: diff.y, at: t, seed: Math.random() * 6 });
    playFindChime(game.streak);
    if (remaining() === 0) { finishScene(); }
    else setMessage(`Found it — ${diff.label}! +${gained} points. ` +
      `${remaining()} still hiding.`);
  } else {
    game.mistakes += 1;
    game.streak = 0;
    game.score = Math.max(0, game.score + POINTS.wrongClick);
    game.wrongMarks.push({ x, y, twin: isTwin, at: t });
    playMissThud();
    setMessage(`No — those match. ${POINTS.wrongClick} points, streak lost. ` +
      `Compare that spot again…`);
  }
  refreshHud();
}

function useHint() {
  if (game.screen !== 'play' || game.finished) return;
  const pick = requestHint(game.hint, scene(),
    new Set(game.found.keys()), nowSeconds());
  if (!pick) return;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score + POINTS.hint);
  playHintSparkle();
  setMessage('The magnifying glass glows over one hiding spot — quickly!');
  refreshHud();
}

function finishScene() {
  game.elapsedBeforePause = elapsed();
  game.finished = true;
  const sc = scene();
  const bonus = timeBonus(game.elapsedBeforePause, sc.parSeconds);
  game.score += bonus;
  const stars = starRating({
    seconds: game.elapsedBeforePause, parSeconds: sc.parSeconds,
    mistakes: game.mistakes, hintsUsed: game.hintsUsed,
  });
  recordResult(progress, game.sceneIndex, stars, game.score);
  playCompleteFanfare();
  $('complete-title').textContent = `${sc.name}, solved!`;
  $('complete-stars').textContent = starString(stars);
  $('complete-stats').innerHTML = `
    <div class="complete-stat"><b>${formatClock(game.elapsedBeforePause)}</b><span>TIME</span></div>
    <div class="complete-stat"><b>${game.score.toLocaleString('en-US')}</b><span>SCORE</span></div>
    <div class="complete-stat"><b>+${bonus}</b><span>SPEED BONUS</span></div>
    <div class="complete-stat"><b>${game.mistakes}</b><span>MISTAKES</span></div>`;
  $('btn-next').textContent = game.sceneIndex + 1 < SCENES.length
    ? 'Next postcard →' : 'Back to the album';
  setTimeout(() => $('overlay-complete').classList.remove('hidden'), 650);
  refreshHud();
}

/* ---------------- Wiring ---------------- */
leftCanvas.addEventListener('click', e => {
  const p = panelPoint(leftCanvas, e); markAt(p.x, p.y, false);
});
rightCanvas.addEventListener('click', e => {
  const p = panelPoint(rightCanvas, e); markAt(p.x, p.y, true);
});
$('btn-hint').addEventListener('click', useHint);
$('btn-levels').addEventListener('click', showAlbum);
$('btn-restart').addEventListener('click', () => startScene(game.sceneIndex));
$('btn-replay').addEventListener('click', () => startScene(game.sceneIndex));
$('btn-album').addEventListener('click', showAlbum);
$('btn-next').addEventListener('click', () => {
  if (game.sceneIndex + 1 < SCENES.length) startScene(game.sceneIndex + 1);
  else showAlbum();
});
window.addEventListener('keydown', e => {
  if (game.screen !== 'play') return;
  const action = handleKey(game.cursor, e);
  if (action === 'mark') markAt(game.cursor.x, game.cursor.y, game.cursor.twin);
  else if (action === 'hint') useHint();
  else if (action === 'levels') showAlbum();
  else if (action === 'restart') startScene(game.sceneIndex);
});

/* ---------------- Render loop ---------------- */
function frame() {
  const t = nowSeconds();
  if (game.screen === 'play') {
    const view = {
      found: game.found,
      wrongMarks: game.wrongMarks,
      sparkles: game.sparkles,
      hintDiff: glowingDifference(game.hint, scene(), t),
      cursor: game.cursor,
    };
    drawPanel(leftCtx, scene(), t, game.seed, false, view);
    drawPanel(rightCtx, scene(), t, game.seed, true, view);
    $('hud-time').textContent = formatClock(elapsed());
    if (!hintReady(game.hint, t) || $('btn-hint').disabled) refreshHud();
  }
  requestAnimationFrame(frame);
}

/* ---------------- Screenshot staging (?shot=…) ----------------
   Harmless deep-links that pose the game for the club's own photos:
   cover / scene / levels / complete. No effect without the parameter. */
function stageScreenshot(shot) {
  progress.stars = [3, 3, 2, 0, 0, 0];
  progress.bestScores = [1420, 1380, 1090, 0, 0, 0];
  progress.clubScore = 3890;
  refreshClubCard();
  if (shot === 'levels') {
    showAlbum();
    return;
  }
  if (shot === 'scene') {
    startScene(4, true); game.seed = 42;
    const t = nowSeconds();
    game.found.set('neon', t - 4); game.found.set('umbrella', t - 2);
    game.score = 340; game.streak = 2;
    game.elapsedBeforePause = 58; game.startedAt = t;
    setMessage('Found it — the umbrella changed colour! +190 points. 6 still hiding.');
    refreshHud();
    return;
  }
  if (shot === 'complete') {
    startScene(2, true); game.seed = 23;
    const t = nowSeconds();
    for (const d of scene().differences) game.found.set(d.id, t - 5);
    game.score = 1210; game.streak = 7; game.mistakes = 1;
    game.elapsedBeforePause = 74; game.startedAt = t;
    finishScene();
    $('overlay-complete').classList.remove('hidden');
    return;
  }
  // cover: first postcard, mid-hunt, three rings on and three to go
  startScene(0, true); game.seed = 17;
  const t = nowSeconds();
  game.found.set('sun', t - 6);
  game.found.set('rowboat', t - 4);
  game.found.set('flag', t - 2);
  game.score = 530; game.streak = 3;
  game.elapsedBeforePause = 47; game.startedAt = t;
  setMessage('Found it — the red flag is gone! +230 points. 3 still hiding.');
  refreshHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageScreenshot(shot); else showAlbum();
requestAnimationFrame(frame);
