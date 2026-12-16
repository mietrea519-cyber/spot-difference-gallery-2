// input.js — mouse clicks on either postcard, plus a full keyboard
// hunt: arrows move the crosshair, Tab swaps panels, Enter marks.


// Convert a mouse event on a panel canvas to postcard coordinates.
function panelPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) / box.width * POSTCARD_W,
    y: (event.clientY - box.top) / box.height * POSTCARD_H,
  };
}

function createKeyboardCursor() {
  return { x: POSTCARD_W / 2, y: POSTCARD_H / 2, twin: false, visible: false };
}

const ARROW_STEPS = {
  ArrowLeft: [-16, 0], ArrowRight: [16, 0],
  ArrowUp: [0, -16], ArrowDown: [0, 16],
};

// Returns 'mark', 'hint', 'levels', 'restart' or null for the caller.
function handleKey(cursor, event) {
  const key = event.key;
  if (ARROW_STEPS[key]) {
    const [dx, dy] = ARROW_STEPS[key];
    const step = event.shiftKey ? 3 : 1;
    cursor.x = Math.min(POSTCARD_W - 8, Math.max(8, cursor.x + dx * step));
    cursor.y = Math.min(POSTCARD_H - 8, Math.max(8, cursor.y + dy * step));
    cursor.visible = true;
    event.preventDefault();
    return null;
  }
  if (key === 'Tab') {
    cursor.twin = !cursor.twin;
    cursor.visible = true;
    event.preventDefault();
    return null;
  }
  if (key === 'Enter' || key === ' ') { event.preventDefault(); return 'mark'; }
  if (key === 'h' || key === 'H') return 'hint';
  if (key === 'l' || key === 'L' || key === 'Escape') return 'levels';
  if (key === 'r' || key === 'R') return 'restart';
  return null;
}
