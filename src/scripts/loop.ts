/**
 * One loop for everything that follows a scroll. In each frame every part reads first, then every part writes, so the
 * browser never has to measure the page twice. Parts off the screen are left out, and the loop sleeps when nothing moves.
 */
export interface Part {
  /** Look at the page (positions, scroll). No changes here. */
  read?: () => void;
  /** Change the page. Return true to ask for one more frame. `dt` is the time since the last one, in ms. */
  write: (dt: number) => boolean | void;
}
const near = new Map<Element, Set<Part>>(), awake = new Set<Part>(), leaving = new Set<Part>();
let frame = 0, last = 0;

function tick(t: number) {
  const dt = Math.min(64, t - last), now = [...awake];
  last = t; frame = 0;
  now.forEach((p) => p.read?.());
  let more = false;
  now.forEach((p) => { if (p.write(dt)) more = true; });
  leaving.forEach((p) => awake.delete(p));
  leaving.clear();
  if (more) wake(false);
}
export function wake(fresh = true) {
  if (frame) return;
  if (fresh) last = performance.now();
  frame = requestAnimationFrame(tick);
}
addEventListener('scroll', () => wake(), { passive: true });
addEventListener('resize', () => wake());

const seen = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) near.get(target)!.forEach((p) => {
    // A part that leaves gets one last turn, so that a fast scroll does not leave it half done.
    if (isIntersecting) { awake.add(p); leaving.delete(p); } else if (awake.has(p)) leaving.add(p);
  });
  wake();
}, { rootMargin: '20% 0px' });

/** Runs `part` while `el` is on the screen or close to it. Without `el` it always runs. */
export function follow(part: Part, el?: Element) {
  if (!el) { awake.add(part); wake(); return; }
  const set = near.get(el) ?? new Set<Part>();
  near.set(el, set.add(part));
  seen.observe(el);
}
