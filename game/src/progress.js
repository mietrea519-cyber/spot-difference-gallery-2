// progress.js — the club album's memory: stars and best scores per
// postcard, kept in memory for the session (the game runs offline).

function createProgress(sceneCount) {
  return {
    stars: new Array(sceneCount).fill(0),
    bestScores: new Array(sceneCount).fill(0),
    clubScore: 0,
  };
}

// Record a solved postcard; returns true when it earned new stars.
function recordResult(progress, sceneIndex, stars, score) {
  const improved = stars > progress.stars[sceneIndex];
  progress.stars[sceneIndex] = Math.max(progress.stars[sceneIndex], stars);
  if (score > progress.bestScores[sceneIndex]) {
    progress.clubScore += score - progress.bestScores[sceneIndex];
    progress.bestScores[sceneIndex] = score;
  }
  return improved;
}

function totalStars(progress) {
  return progress.stars.reduce((sum, s) => sum + s, 0);
}

function starString(stars, of = 3) {
  return '★'.repeat(stars) + '☆'.repeat(Math.max(0, of - stars));
}
