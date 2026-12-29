import { haptic } from './haptic';
import { play } from './scenes';
import { stay } from './stay';

/**
 * Services page. Large screens: the sample beside the list follows the row under the pointer, or the one the keyboard is on.
 * Phones and tablets: a row opens its sample in place, with a separate link to the page. The samples are in the page once
 * and move into their row the first time it is opened.
 */
const narrow = matchMedia('(max-width: 1023px)');

document.querySelectorAll<HTMLElement>('[data-peek]').forEach((band) => {
  const rows = [...band.querySelectorAll<HTMLAnchorElement>('[data-bar]')], views = [...band.querySelectorAll<HTMLElement>('[data-view]')];
  const stack = views[0].parentElement!, items = rows.map((r) => r.closest('li')!);
  let now = 0;

  const pick = (at: number) => {
    if (at === now) return;
    now = at;
    rows.forEach((r, i) => r.toggleAttribute('data-on', i === at));
    views.forEach((v, i) => { v.toggleAttribute('data-on', i === at); v.toggleAttribute('data-new', i === at); });
    play(views[at].querySelector('.frame'));
  };
  /** `at` is -1 when all rows are closed. */
  const open = (at: number) => {
    const last = now;
    if (at >= 0) {
      const slot = items[at].querySelector<HTMLElement>('[data-slot]')!;
      if (views[at].parentElement !== slot) slot.append(views[at]);
      if (last !== at) stay(rows[at]);
    }
    now = at;
    items.forEach((li, i) => { li.toggleAttribute('data-open', i === at); rows[i].setAttribute('aria-expanded', String(i === at)); });
  };

  const turn = () => {
    if (narrow.matches) {
      rows.forEach((r, i) => { r.setAttribute('role', 'button'); r.setAttribute('aria-controls', `more-${i}-${band.id}`); });
      open(now);
    } else {
      rows.forEach((r) => ['role', 'aria-controls', 'aria-expanded'].forEach((a) => r.removeAttribute(a)));
      views.forEach((v) => { if (v.parentElement !== stack) stack.append(v); });
      const at = Math.max(0, now);
      now = -1;
      pick(at);
    }
  };

  rows.forEach((r, i) => {
    let wait = 0;
    // A short rest on the row, so that crossing the list does not play every scene.
    r.addEventListener('pointerenter', () => { if (!narrow.matches) wait = window.setTimeout(() => pick(i), 80); });
    r.addEventListener('pointerleave', () => clearTimeout(wait));
    r.addEventListener('focus', () => { if (!narrow.matches) pick(i); });
    r.addEventListener('click', (e) => {
      if (!narrow.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      haptic('pick');
      open(i === now ? -1 : i);
    });
    r.addEventListener('keydown', (e) => { if (e.key === ' ' && narrow.matches) { e.preventDefault(); r.click(); } });
  });
  if (narrow.matches) turn();
  narrow.addEventListener('change', turn);
});
