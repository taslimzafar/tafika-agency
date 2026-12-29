import { haptic } from './haptic';

/** Six steps on a line: the dot, the explanation and the example follow the chosen step. */
document.querySelectorAll<HTMLElement>('[data-steps]').forEach((root) => {
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const heads = steps.map((s) => s.querySelector<HTMLButtonElement>('h3 button')!);
  const kinds = [...root.querySelectorAll<HTMLElement>('[data-kind]')];
  const dot = root.querySelector<HTMLElement>('[data-dot]')!, rail = dot.parentElement!;
  const wide = matchMedia('(min-width: 1024px)'), top = document.querySelector<HTMLElement>('[data-header]')!;
  let now = 0;

  const only = (all: HTMLElement[], at: number, fresh: boolean) => all.forEach((el, i) => { el.toggleAttribute('data-on', i === at); el.toggleAttribute('data-new', fresh && i === at); });
  /** Upright, the dot goes straight to where the name will stand once the other steps have closed. */
  const place = () => {
    let x = 0, y = 0, done = 0;
    if (wide.matches) { x = heads[now].offsetLeft + 10; done = x / rail.offsetWidth; }
    else { y = heads.slice(0, now).reduce((sum, h) => sum + h.offsetHeight, 0) + heads[now].offsetHeight / 2; done = y / 100; }
    dot.style.transform = `translate(${x}px, ${y}px)`;
    rail.style.setProperty('--done', String(done));
  };
  const go = (at: number, focus = false) => {
    const fresh = at !== now;
    // Upright, a step that closes above pulls the chosen one up. It must not disappear behind the header.
    if (fresh && !wide.matches) {
      const closing = now < at ? steps[now].querySelector<HTMLElement>('.more')!.offsetHeight : 0;
      const hidden = heads[at].getBoundingClientRect().top - closing - top.offsetHeight - 12;
      if (hidden < 0) scrollBy({ top: hidden, behavior: document.documentElement.classList.contains('motion') ? 'smooth' : 'instant' });
    }
    now = at;
    only(steps, at, fresh);
    heads.forEach((h, i) => h.setAttribute('aria-expanded', String(i === at)));
    kinds.forEach((k) => only([...k.querySelectorAll<HTMLElement>('[data-line]')], at, fresh));
    place();
    if (focus) heads[at].focus({ preventScroll: true });
  };

  heads.forEach((h, i) => {
    h.addEventListener('click', () => { if (i !== now) haptic('pick'); go(i); });
    h.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: heads.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); go((to + heads.length) % heads.length, true); }
    });
  });
  root.querySelectorAll<HTMLElement>('[data-next]').forEach((b) => b.addEventListener('click', () => { haptic('pick'); go(Number(b.dataset.next), true); }));
  root.querySelectorAll<HTMLInputElement>('input[name=kind]').forEach((r) => {
    const show = (fresh: boolean) => only(kinds, kinds.findIndex((k) => k.dataset.kind === r.value), fresh);
    r.addEventListener('change', () => { haptic('pick'); show(true); });
    if (r.checked) show(false); // the browser may remember another choice
  });
  // The size of the names, not of the whole list: that one changes in every frame while a step opens.
  const names = new ResizeObserver(place);
  heads.forEach((h) => names.observe(h));
});
