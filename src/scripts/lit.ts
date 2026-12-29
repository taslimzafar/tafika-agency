import { follow } from './loop';

/**
 * Text that lights up word by word: the first word near the bottom of the screen, the last when the text has reached the middle.
 * Browsers with scroll timelines do this in CSS (see Statement.astro); this is for the others.
 */
if (document.documentElement.classList.contains('motion') && !CSS.supports('animation-timeline: view()')) {
  document.querySelectorAll<HTMLElement>('[data-lit]').forEach((el) => {
    const words = el.childElementCount;
    let lit = 0, shown = -1;
    follow({
      read: () => {
        const { top, height } = el.getBoundingClientRect(), h = innerHeight;
        lit = Math.min(1, Math.max(0, (h * .88 - top) / (height + h * .32))) * (words + 1);
      },
      write: () => { if (lit !== shown) { shown = lit; el.style.setProperty('--lit', lit.toFixed(2)); el.dataset.live = ''; } },
    }, el);
  });
}
