/**
 * Everything that can be tapped gives way the moment a finger lands (see "Press" in ui.css). The browser's own :active comes
 * late on touch and is over too soon after a quick tap; `data-down` starts at once and stays long enough to be seen.
 */
const TARGET = 'a[href], button:not(:disabled), summary, label:has(input[type=radio])', HOLD = 110;
let down: Element | null = null, since = 0;

const release = () => {
  if (!down) return;
  const el = down;
  down = null;
  setTimeout(() => { if (el !== down) el.removeAttribute('data-down'); }, Math.max(0, HOLD - (performance.now() - since)));
};
addEventListener('pointerdown', (e) => {
  release();
  if (e.button) return;
  down = (e.target as Element).closest?.(TARGET) ?? null;
  since = performance.now();
  down?.setAttribute('data-down', '');
}, { passive: true });
for (const over of ['pointerup', 'pointercancel', 'dragstart', 'blur', 'pagehide']) addEventListener(over, release, { passive: true });
// Safari on the iPhone shows :active only when the page listens for touches.
addEventListener('touchstart', () => {}, { passive: true });
