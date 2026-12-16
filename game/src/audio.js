// audio.js — tiny WebAudio postroom sounds, synthesised, no files.

let audioContext = null;

function ensureContext() {
  if (!audioContext) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioContext = new AC();
  }
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(freq, start, duration, type = 'sine', volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + duration + 0.05);
}

// A find: two-note chime that climbs with the streak.
function playFindChime(streak) {
  const base = 660 + Math.min(streak, 6) * 55;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.09, 0.3, 'sine', 0.16);
}

// A wrong click: soft paper thud, never a harsh buzz.
function playMissThud() {
  tone(150, 0, 0.18, 'triangle', 0.14);
  tone(105, 0.02, 0.22, 'triangle', 0.1);
}

function playHintSparkle() {
  tone(1180, 0, 0.16, 'sine', 0.1);
  tone(1560, 0.1, 0.22, 'sine', 0.09);
}

// Scene complete: a little posthorn fanfare.
function playCompleteFanfare() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.17));
  tone(1318, 0.55, 0.6, 'sine', 0.13);
}

function playPaperFlip() {
  tone(420, 0, 0.09, 'triangle', 0.06);
  tone(560, 0.05, 0.1, 'triangle', 0.05);
}
