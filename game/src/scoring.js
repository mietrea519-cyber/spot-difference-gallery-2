// scoring.js — points, streaks, penalties and star ratings.

const POINTS = {
  find: 150,
  streakBonusPerStep: 40,
  wrongClick: -35,
  hint: -60,
};

function pointsForFind(streak) {
  return POINTS.find + Math.max(0, streak - 1) * POINTS.streakBonusPerStep;
}

// Time bonus for finishing under par, fading to zero at twice par.
function timeBonus(seconds, parSeconds) {
  if (seconds >= parSeconds * 2) return 0;
  return Math.round(400 * (1 - seconds / (parSeconds * 2)));
}

// Three stars for a clean, quick hunt; mistakes and hints each cost.
function starRating({ seconds, parSeconds, mistakes, hintsUsed }) {
  let stars = 3;
  if (seconds > parSeconds * 1.4 || mistakes >= 3 || hintsUsed >= 2) stars = 2;
  if (seconds > parSeconds * 2.2 || mistakes >= 6 || hintsUsed >= 4) stars = 1;
  return stars;
}

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
