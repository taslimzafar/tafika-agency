/** Folded questions open smoothly by CSS where the browser can do it (see "Folds" in ui.css). This does the same elsewhere. */
if (document.documentElement.classList.contains('motion') && !CSS.supports('interpolate-size', 'allow-keywords')) {
  document.addEventListener('click', (e) => {
    const bar = (e.target as Element).closest('summary'), box = bar?.parentElement as HTMLDetailsElement | undefined;
    if (!bar || !box || !box.matches('[data-fold]') || e.defaultPrevented) return;
    e.preventDefault();
    const body = [...box.children].filter((x) => x !== bar) as HTMLElement[], opening = !box.open;
    const from = box.offsetHeight;
    if (opening) box.open = true;
    const to = opening ? box.offsetHeight : from - body.reduce((sum, x) => sum + x.offsetHeight, 0);
    box.style.overflow = 'clip';
    body.forEach((x) => x.animate({ opacity: opening ? [0, 1] : [1, 0] }, { duration: 260 }));
    box.animate({ height: [`${from}px`, `${to}px`] }, { duration: 340, easing: 'cubic-bezier(.22, 1, .36, 1)' })
      .finished.finally(() => { if (!opening) box.open = false; box.style.overflow = ''; });
  });
}
