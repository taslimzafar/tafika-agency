import { haptic } from './haptic';
import { play } from './scenes';
import { swipe } from './swipe';

/**
 * A service panel. Each name is a link that becomes a tab and brings in its scene. On a large screen the scenes lie on top of
 * each other; below that they stand in a row that is swiped, and the names follow. The page itself never moves.
 */
const row = matchMedia('(max-width: 1023px)'), chips = matchMedia('(max-width: 639px)');

const panels = [...document.querySelectorAll<HTMLElement>('[data-panel]')];
for (const panel of panels) {
  const list = panel.querySelector<HTMLElement>('[data-list]')!;
  const picks = [...panel.querySelectorAll<HTMLAnchorElement>('[data-pick]')];
  const views = [...panel.querySelectorAll<HTMLElement>('[data-view]')];
  let now = -1;

  const show = (i: number) => {
    if (i === now) return;
    const first = now < 0;
    now = i;
    picks.forEach((p, n) => { p.setAttribute('aria-selected', String(n === i)); p.tabIndex = n === i ? 0 : -1; });
    views.forEach((v, n) => { v.toggleAttribute('data-on', n === i); v.toggleAttribute('data-new', !first && n === i); v.inert = n !== i; });
    if (first) return;
    if (!row.matches) play(views[i].querySelector('.frame'));
    if (chips.matches) {
      const chip = picks[i].parentElement!;
      list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2, behavior: document.documentElement.classList.contains('motion') ? 'smooth' : 'instant' });
    }
  };
  const bring = swipe(panel.querySelector<HTMLElement>('[data-row]')!, show, () => row.matches);
  const pick = (i: number, focus = false) => {
    show(i);
    bring(i);
    if (focus) picks[i].focus({ preventScroll: row.matches });
  };

  list.setAttribute('role', 'tablist');
  const turn = () => list.setAttribute('aria-orientation', chips.matches ? 'horizontal' : 'vertical');
  turn();
  chips.addEventListener('change', turn);
  picks.forEach((p, i) => {
    p.parentElement!.setAttribute('role', 'presentation');
    p.setAttribute('role', 'tab');
    p.setAttribute('aria-controls', views[i].id);
    views[i].setAttribute('role', 'tabpanel');
    views[i].setAttribute('aria-labelledby', p.id);
    p.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (i !== now) haptic('pick');
      pick(i);
    });
    p.addEventListener('keydown', (e) => {
      const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: picks.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); pick((to + picks.length) % picks.length, true); }
      else if (e.key === ' ') { e.preventDefault(); pick(i); }
    });
  });
  show(0);

  // While the next sheet slides over this one, nothing at its lower end may stay hidden (see .panel in ServicePanel.astro).
  new ResizeObserver(() => panel.style.setProperty('--tall', `${panel.offsetHeight}px`)).observe(panel);

  // The keyboard may go back to a sheet that is already covered: uncover it first.
  panel.addEventListener('focusin', (e) => {
    const on = e.target as Element, next = panels[panels.indexOf(panel) + 1];
    if (next && on.matches(':focus-visible') && next.getBoundingClientRect().top < on.getBoundingClientRect().bottom) panel.previousElementSibling?.scrollIntoView();
  });
}
