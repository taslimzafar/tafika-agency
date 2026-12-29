/** The list in a service panel: each row is a link that becomes a tab, and brings in its scene. */
const narrow = matchMedia('(max-width: 1023px)');
for (const panel of document.querySelectorAll<HTMLElement>('[data-panel]')) {
  const list = panel.querySelector<HTMLElement>('[data-list]')!;
  const picks = [...panel.querySelectorAll<HTMLAnchorElement>('[data-pick]')];
  const views = [...panel.querySelectorAll<HTMLElement>('[data-view]')];
  let now = 0;

  const pick = (i: number, focus = false) => {
    picks.forEach((p, n) => { p.setAttribute('aria-selected', String(n === i)); p.tabIndex = n === i ? 0 : -1; });
    if (focus) picks[i].focus();
    if (i === now) return;
    now = i;
    views.forEach((v, n) => { v.toggleAttribute('data-on', n === i); v.toggleAttribute('data-new', n === i); });
    // On a phone the picture is above the list, and may have been scrolled away.
    if (narrow.matches) views[i].parentElement!.scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('motion') ? 'smooth' : 'auto' });
  };

  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-orientation', 'vertical');
  picks.forEach((p, i) => {
    p.parentElement!.setAttribute('role', 'presentation');
    p.setAttribute('role', 'tab');
    p.setAttribute('aria-controls', views[i].id);
    views[i].setAttribute('role', 'tabpanel');
    views[i].setAttribute('aria-labelledby', p.id);
    p.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      pick(i);
    });
    p.addEventListener('keydown', (e) => {
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: picks.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); pick((to + picks.length) % picks.length, true); }
      else if (e.key === ' ') { e.preventDefault(); pick(i); }
    });
  });
  pick(0);

  // While the next sheet slides over this one, nothing at its lower end may stay hidden.
  const hold = () => panel.style.setProperty('--stick', `${Math.min(0, innerHeight - panel.offsetHeight)}px`);
  new ResizeObserver(hold).observe(panel);
  addEventListener('resize', hold);

  // The keyboard may go back to a sheet that is already covered: uncover it first.
  panel.addEventListener('focusin', (e) => {
    const next = panel.nextElementSibling, spot = panel.previousElementSibling;
    if (next && spot && next.getBoundingClientRect().top < (e.target as Element).getBoundingClientRect().bottom) spot.scrollIntoView();
  });
}
