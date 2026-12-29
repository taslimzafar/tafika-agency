import { haptic } from './haptic';
import { stay } from './stay';

/** Solutions: one row is open at a time. The heights change softly where CSS can do it (see "Folds" in ui.css), elsewhere at once. */
const list = document.querySelector<HTMLElement>('[data-fit]')!;
const rows = [...list.querySelectorAll<HTMLDetailsElement>('details')];

rows.forEach((row) => {
  const bar = row.querySelector('summary')!;
  bar.addEventListener('click', (e) => {
    e.preventDefault();
    haptic('pick');
    stay(bar);
    row.open = !row.open;
    // Older browsers do not know `name` on <details>
    if (row.open) rows.forEach((r) => { if (r !== row) r.open = false; });
  });
});

/** Links such as /solutions#retail open that row and start at its name. */
function follow(scroll: boolean) {
  const row = location.hash.length > 1 ? document.getElementById(location.hash.slice(1))?.closest('details') : null;
  if (!row) return;
  list.dataset.still = ''; // the place of the row has to be right at once
  rows.forEach((r) => { r.open = r === row; });
  if (scroll) row.scrollIntoView({ behavior: 'instant' });
  requestAnimationFrame(() => requestAnimationFrame(() => { delete list.dataset.still; }));
}
const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
follow(!nav || nav.type === 'navigate');
addEventListener('hashchange', () => follow(true));
