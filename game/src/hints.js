// hints.js — the hint system: one hiding spot glows, then the
// magnifying glass needs a rest before it can be used again.

const HINT_COOLDOWN_SECONDS = 15;
const HINT_GLOW_SECONDS = 1.6;

function createHintState() {
  return { glowingId: null, glowUntil: 0, readyAt: 0 };
}

function hintReady(hint, nowSeconds) {
  return nowSeconds >= hint.readyAt;
}

function hintCooldownLeft(hint, nowSeconds) {
  return Math.max(0, Math.ceil(hint.readyAt - nowSeconds));
}

// Pick a random unfound difference to reveal and start the cooldown.
function requestHint(hint, scene, foundIds, nowSeconds) {
  if (!hintReady(hint, nowSeconds)) return null;
  const hiding = scene.differences.filter(d => !foundIds.has(d.id));
  if (!hiding.length) return null;
  const pick = hiding[Math.floor(Math.random() * hiding.length)];
  hint.glowingId = pick.id;
  hint.glowUntil = nowSeconds + HINT_GLOW_SECONDS;
  hint.readyAt = nowSeconds + HINT_COOLDOWN_SECONDS;
  return pick;
}

function glowingDifference(hint, scene, nowSeconds) {
  if (!hint.glowingId || nowSeconds > hint.glowUntil) return null;
  return scene.differences.find(d => d.id === hint.glowingId) || null;
}
