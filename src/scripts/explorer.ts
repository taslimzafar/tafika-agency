/**
 * Services explorer: three tabs, each with an accordion that also changes the picture.
 * The tour is timed by the thin line under the open service (a CSS animation), so the
 * line and the change can never drift apart, and holding one holds the other.
 */
const root = document.querySelector<HTMLElement>('[data-explorer]');

if (root) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-tour-toggle]')!;
  const label = toggle.querySelector<HTMLElement>('[data-tour-label]')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const groups = tabs.map((tab) => {
    const panel = document.getElementById(tab.getAttribute('aria-controls')!)!;
    return {
      tab, panel, open: 0,
      items: [...panel.querySelectorAll<HTMLElement>('[data-item]')],
      pics: [...panel.querySelectorAll<HTMLElement>('[data-pic]')],
    };
  });
  let current = 0, frame = 0;
  let counting: { el: HTMLElement; to: number }[] = [];

  function countUp(pic: HTMLElement) {
    cancelAnimationFrame(frame);
    counting.forEach((c) => { c.el.textContent = String(c.to); }); // never leave a half-counted number behind
    counting = [];
    if (reduced.matches) return;
    counting = [...pic.querySelectorAll<HTMLElement>('[data-count]')].map((el) => ({ el, to: Number(el.textContent) }));
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, now - start) / 900), eased = 1 - (1 - t) ** 3;
      counting.forEach((c) => { c.el.textContent = String(Math.round(c.to * eased)); });
      if (t < 1) frame = requestAnimationFrame(step); else counting = [];
    };
    frame = requestAnimationFrame(step);
  }

  function show(g: number, item = groups[g].open) {
    groups.forEach((x, i) => {
      const on = i === g;
      x.tab.setAttribute('aria-selected', String(on));
      x.tab.tabIndex = on ? 0 : -1;
      x.panel.toggleAttribute('data-on', on);
    });
    const group = groups[g];
    group.open = item;
    group.items.forEach((el, i) => {
      el.toggleAttribute('data-on', i === item);
      el.querySelector('button')!.setAttribute('aria-expanded', String(i === item));
    });
    group.pics.forEach((el, i) => el.toggleAttribute('data-on', i === item));
    current = g;
    countUp(group.pics[item]);
  }

  /* ---------- Tour ---------- */
  let stopped = false;
  const holds = new Set<string>();
  const hold = (why: string, on: boolean) => {
    on ? holds.add(why) : holds.delete(why);
    refresh();
  };
  function refresh() {
    toggle.hidden = reduced.matches;
    toggle.toggleAttribute('data-stopped', stopped);
    label.textContent = stopped ? 'Play the tour' : 'Pause the tour';
    root!.toggleAttribute('data-touring', !stopped && !reduced.matches);
    // The small tile drawing follows the same switch, so "pause" stops everything that loops.
    root!.style.setProperty('--run', stopped || holds.size ? 'paused' : 'running');
  }
  const stop = () => { if (!stopped) { stopped = true; refresh(); } };

  // Each lap shows the next service of every group.
  stage.addEventListener('animationend', (e) => {
    if (stopped || reduced.matches || !(e.target as Element).matches('[data-line]')) return;
    const group = groups[current];
    const after = (group.open + 1) % group.items.length;
    show((current + 1) % groups.length);
    // Move the group we left on by one, ready for its next turn (its panel is hidden now).
    group.open = after;
  });
  toggle.addEventListener('click', () => { stopped = !stopped; refresh(); });

  /* ---------- Visitor ---------- */
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      stop(); show(i);
      // On phones the panel sits below all three tiles: bring it into view.
      const { panel } = groups[i];
      if (panel.getBoundingClientRect().top > innerHeight * .8) panel.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
    });
    tab.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      stop();
      const next = (to + tabs.length) % tabs.length;
      show(next);
      tabs[next].focus();
    });
  });
  groups.forEach((g, gi) => g.items.forEach((el, i) => {
    el.querySelector('button')!.addEventListener('click', () => { stop(); if (g.open !== i) show(gi, i); });
  }));
  stage.addEventListener('focusin', (e) => { if ((e.target as Element).matches(':focus-visible')) stop(); });
  stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold('hover', true); });
  stage.addEventListener('pointerleave', () => hold('hover', false));

  let met = false;
  holds.add('view');
  new IntersectionObserver(([e]) => {
    hold('view', !e.isIntersecting);
    if (e.isIntersecting && !met) { met = true; show(current); }
  }, { rootMargin: '-25% 0px' }).observe(stage);
  reduced.addEventListener('change', refresh);
  refresh();
}
