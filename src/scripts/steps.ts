/** Six steps on a line: the dot, the explanation and the example follow the chosen step. */
document.querySelectorAll<HTMLElement>('[data-steps]').forEach((root) => {
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const heads = steps.map((s) => s.querySelector<HTMLButtonElement>('h3 button')!);
  const kinds = [...root.querySelectorAll<HTMLElement>('[data-kind]')];
  const dot = root.querySelector<HTMLElement>('[data-dot]')!, rail = dot.parentElement!;
  const wide = matchMedia('(min-width: 1024px)');
  let now = 0;

  const only = (all: HTMLElement[], at: number, fresh: boolean) => all.forEach((el, i) => { el.toggleAttribute('data-on', i === at); el.toggleAttribute('data-new', fresh && i === at); });
  const place = () => {
    const from = rail.getBoundingClientRect(), to = heads[now].getBoundingClientRect();
    const x = wide.matches ? to.left - from.left + 10 : 0, y = wide.matches ? 0 : to.top - from.top + to.height / 2;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    rail.style.setProperty('--done', String(wide.matches ? x / from.width : y / from.height));
  };
  const go = (at: number, focus = false) => {
    const fresh = at !== now;
    now = at;
    only(steps, at, fresh);
    heads.forEach((h, i) => h.setAttribute('aria-expanded', String(i === at)));
    kinds.forEach((k) => only([...k.querySelectorAll<HTMLElement>('[data-line]')], at, fresh));
    place();
    if (focus) heads[at].focus();
  };

  heads.forEach((h, i) => {
    h.addEventListener('click', () => go(i));
    h.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: heads.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); go((to + heads.length) % heads.length, true); }
    });
  });
  root.querySelectorAll<HTMLElement>('[data-next]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.next), true)));
  root.querySelectorAll<HTMLInputElement>('input[name=kind]').forEach((r) => {
    r.addEventListener('change', () => only(kinds, kinds.findIndex((k) => k.dataset.kind === r.value), true));
    if (r.checked) only(kinds, kinds.findIndex((k) => k.dataset.kind === r.value), false); // the browser may remember another choice
  });
  new ResizeObserver(place).observe(root);
});
