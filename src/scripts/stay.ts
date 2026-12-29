/**
 * For lists in which one part is open at a time: while the open part above closes, the chosen name stays under the finger.
 * A touch, the wheel or a key gives the page back at once. Call it just before the change.
 */
let last = () => {};
export function stay(name: HTMLElement) {
  last();
  const place = name.getBoundingClientRect().top, until = performance.now() + 600, free = new AbortController();
  last = () => free.abort();
  for (const e of ['pointerdown', 'wheel', 'keydown']) addEventListener(e, last, { signal: free.signal, passive: true });
  const hold = () => {
    if (free.signal.aborted) return;
    const off = name.getBoundingClientRect().top - place;
    if (Math.abs(off) > .5) scrollBy({ top: off, behavior: 'instant' });
    if (performance.now() < until) requestAnimationFrame(hold); else free.abort();
  };
  requestAnimationFrame(hold);
}
