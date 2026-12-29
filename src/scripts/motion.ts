/** Set to false to go back to the browser's own wheel scrolling. Then `lenis` can be removed from package.json too. */
const SMOOTH_WHEEL = true;

const root = document.documentElement;

/* ---------- Reveals: each [data-r] plays once, a little after it enters the screen ---------- */
if (root.classList.contains('motion')) {
  const show = (el: HTMLElement, how: 'play' | 'done') => { el.dataset.in = how; seen.unobserve(el); };
  const seen = new IntersectionObserver((entries) => {
    const turn = new Map<Element | null, number>();
    for (const { isIntersecting, boundingClientRect: box, target } of entries) {
      if (!isIntersecting) continue;
      const el = target as HTMLElement;
      // Already above the screen (a # link, a reload further down, a fast scroll): no show for nobody.
      if (box.bottom < 0) { show(el, 'done'); continue; }
      const n = turn.get(el.parentElement) ?? 0;
      turn.set(el.parentElement, n + 1);
      if (n) el.style.setProperty('--d', `calc(var(--stagger) * ${Math.min(n, 6)})`);
      show(el, 'play');
    }
  }, { rootMargin: '100000px 0px -8% 0px' });
  document.querySelectorAll<HTMLElement>('[data-r]').forEach((el) => seen.observe(el));
  // The keyboard may arrive before the scroll does.
  document.addEventListener('focusin', (e) => {
    for (let el = (e.target as Element).closest<HTMLElement>('[data-r]'); el; el = el.parentElement?.closest<HTMLElement>('[data-r]') ?? null) if (!el.dataset.in) show(el, 'done');
  });

  /* ---------- Smooth wheel, for a mouse on a large screen ---------- */
  if (SMOOTH_WHEEL && matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) {
    import('lenis').then(({ default: Lenis }) => new Lenis({
      lerp: .1, autoRaf: true,
      // Dialogs and menus scroll on their own, and the page behind them stays put.
      prevent: (node) => node.matches('dialog, .mega, .sheet'),
      virtualScroll: () => !document.querySelector('dialog[open], .mega[data-open], .sheet[data-open]'),
    }));
  }
}
root.dataset.ready = 'yes';
