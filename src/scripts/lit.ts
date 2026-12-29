/** Text that lights up word by word: the first word near the bottom of the screen, the last when the text has reached the middle. */
if (document.documentElement.classList.contains('motion')) {
  document.querySelectorAll<HTMLElement>('[data-lit]').forEach((el) => {
    const words = el.childElementCount;
    const draw = () => {
      const { top, height } = el.getBoundingClientRect(), h = innerHeight;
      const done = (h * .88 - top) / (height + h * .32);
      el.style.setProperty('--lit', (Math.min(1, Math.max(0, done)) * (words + 1)).toFixed(2));
    };
    draw();
    el.dataset.live = '';
    new IntersectionObserver(([e]) => {
      removeEventListener('scroll', draw);
      draw();
      if (e.isIntersecting) addEventListener('scroll', draw, { passive: true });
    }, { rootMargin: '10% 0px' }).observe(el);
    addEventListener('resize', draw);
  });
}
