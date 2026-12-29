/** Turning a phone or tablet changes the height of every section. Afterwards the same part of the page is in front again. */
const marks = [...document.querySelectorAll<HTMLElement>('main section:not([data-panel]), .spot, footer')];
const page = document.documentElement;

if (marks.length && matchMedia('(any-pointer: coarse)').matches) {
  let wide = 0, at = 0, part = 0, timer = 0; // nothing is measured before the first scroll
  /** Where each section starts, and at the end the height of the page. */
  const tops = () => [...marks.map((m) => m.getBoundingClientRect().top + scrollY), page.scrollHeight];
  const line = () => innerHeight * .4;
  const note = () => {
    if (wide && page.clientWidth !== wide) return;
    wide = page.clientWidth;
    const all = tops(), y = scrollY + line();
    at = Math.max(0, all.findLastIndex((top, i) => i < marks.length && top <= y));
    part = (y - all[at]) / (all[at + 1] - all[at] || 1);
  };
  addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(note, 160); }, { passive: true });
  addEventListener('resize', () => {
    if (!wide || page.clientWidth === wide) return; // only the bar of the browser came or went
    clearTimeout(timer);
    // Two frames later the panels and steps have found their new layout.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      wide = page.clientWidth;
      if (scrollY < 8) return;
      const all = tops();
      scrollTo({ top: all[at] + part * (all[at + 1] - all[at]) - line(), behavior: 'instant' });
    }));
  });
}
