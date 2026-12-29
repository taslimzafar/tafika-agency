import { play } from './scenes';

/** Services page: the sample beside the list follows the row under the pointer, or the one the keyboard is on. */
if (matchMedia('(min-width: 1024px)').matches) document.querySelectorAll<HTMLElement>('[data-peek]').forEach((band) => {
  const rows = [...band.querySelectorAll<HTMLElement>('[data-row]')], views = [...band.querySelectorAll<HTMLElement>('[data-view]')];
  let now = 0;
  const pick = (at: number) => {
    if (at === now) return;
    now = at;
    rows.forEach((r, i) => r.toggleAttribute('data-on', i === at));
    views.forEach((v, i) => { v.toggleAttribute('data-on', i === at); v.toggleAttribute('data-new', i === at); });
    play(views[at].querySelector('.frame'));
  };
  rows.forEach((r, i) => {
    let wait = 0;
    // A short rest on the row, so that crossing the list does not play every scene.
    r.addEventListener('pointerenter', () => { wait = window.setTimeout(() => pick(i), 80); });
    r.addEventListener('pointerleave', () => clearTimeout(wait));
    r.addEventListener('focus', () => pick(i));
  });
});
