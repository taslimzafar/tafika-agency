/** Solutions: one row is open at a time. Closing a row above must not move the one that was just chosen. */
const rows = [...document.querySelectorAll<HTMLDetailsElement>('[data-fit] details')];

for (const row of rows) {
  const bar = row.querySelector('summary')!;
  bar.addEventListener('click', (e) => {
    e.preventDefault();
    const before = bar.getBoundingClientRect().top;
    row.open = !row.open;
    // Older browsers do not know `name` on <details>
    if (row.open) rows.forEach((r) => { if (r !== row) r.open = false; });
    scrollBy({ top: bar.getBoundingClientRect().top - before, behavior: 'instant' });
  });
}

/** Links such as /solutions#retail open that row and start at its name. */
function follow(scroll: boolean) {
  const row = location.hash.length > 1 ? document.getElementById(location.hash.slice(1))?.closest('details') : null;
  if (!row) return;
  rows.forEach((r) => { r.open = r === row; });
  if (scroll) row.scrollIntoView({ behavior: 'instant' });
}
const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
follow(!nav || nav.type === 'navigate');
addEventListener('hashchange', () => follow(true));
