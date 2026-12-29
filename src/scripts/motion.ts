import './press';
import './turn';

/** Set to false to go back to the browser's own wheel scrolling. Then `lenis` can be removed from package.json too. */
const SMOOTH_WHEEL = true;

const root = document.documentElement;

/** Cuts a heading into its lines for the moment in which they rise, then puts back the plain text (better for screen readers and copying). */
function byLine(head: HTMLElement) {
  const plain = head.cloneNode(true) as HTMLElement, words: HTMLElement[] = [], texts: Text[] = [];
  const walk = document.createTreeWalker(head, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) texts.push(walk.currentNode as Text);
  for (const text of texts) {
    text.replaceWith(...text.data.split(/(\s+)/).filter(Boolean).map((part) => {
      if (!part.trim()) return part;
      const word = document.createElement('span');
      word.className = 'rise'; word.textContent = part;
      words.push(word);
      return word;
    }));
  }
  const tops = words.map((w) => w.offsetTop), lines = [...new Set(tops)].sort((a, b) => a - b);
  words.forEach((w, i) => w.style.setProperty('--l', String(lines.indexOf(tops[i]))));
  Promise.allSettled(words.flatMap((w) => w.getAnimations()).map((a) => a.finished)).then(() => head.replaceChildren(...plain.childNodes));
}

/* ---------- Reveals: each [data-r] plays once, a little after it enters the screen ---------- */
if (root.classList.contains('motion')) {
  // Headings on the first screen rise in one piece: putting their text back later would count as the largest paint, seconds too late.
  let used = false;
  for (const e of ['scroll', 'pointerdown', 'keydown']) addEventListener(e, () => { used = true; }, { once: true, passive: true });
  const show = (el: HTMLElement, how: 'play' | 'done') => {
    seen.unobserve(el);
    const lines = used && how === 'play' && el.dataset.r === 'head';
    el.dataset.in = lines ? 'lines' : how;
    if (lines) byLine(el);
  };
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
  }, { rootMargin: '100000px 0px -6% 0px' });
  document.querySelectorAll<HTMLElement>('[data-r]:not([data-in])').forEach((el) => seen.observe(el));
  // The keyboard may arrive before the scroll does.
  document.addEventListener('focusin', (e) => {
    for (let el = (e.target as Element).closest<HTMLElement>('[data-r]'); el; el = el.parentElement?.closest<HTMLElement>('[data-r]') ?? null) if (!el.dataset.in) show(el, 'done');
  });

  /* ---------- Smooth wheel, for a mouse on a large screen ---------- */
  if (matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) {
    if (SMOOTH_WHEEL) import('lenis').then(({ default: Lenis }) => new Lenis({
      lerp: .1, autoRaf: true,
      // Dialogs and menus scroll on their own, and the page behind them stays put.
      prevent: (node) => node.matches('dialog, .mega, .sheet'),
      virtualScroll: () => !document.querySelector('dialog[open], .mega[data-open], .sheet[data-open]'),
    }));
    import('./pointer');
  }
}

/* ---------- The bar of a phone's browser takes the colour of the section under it ---------- */
const bar = document.querySelector<HTMLMetaElement>('meta[name=theme-color]');
if (bar && matchMedia('(pointer: coarse)').matches) {
  const under = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) bar.content = getComputedStyle(e.target).getPropertyValue('--page').trim() || bar.content;
  }, { rootMargin: '0px 0px -99.5% 0px' });
  document.querySelectorAll('main section, footer').forEach((s) => under.observe(s));
}
root.dataset.ready = 'yes';
