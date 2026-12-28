const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Picture rail: rests 4.3s, slides one width in 0.9s, loops ---------- */
const rail = document.querySelector<HTMLElement>('[data-rail]');
const track = rail?.querySelector<HTMLElement>('[data-track]');
const toggle = rail?.querySelector<HTMLButtonElement>('[data-rail-toggle]');

if (rail && track && toggle) {
  const REST = 4300, SLIDE = 900;
  const count = track.children.length;
  const clone = track.children[0].cloneNode(true) as HTMLElement;
  clone.setAttribute('aria-hidden', 'true');
  track.append(clone); // the first scene again, so the loop never rewinds in view

  let index = 0, timer = 0, stopped = false, moving = false;
  const holds = new Set<string>();

  const place = (animate: boolean) => {
    track.style.transition = animate ? `transform ${SLIDE}ms cubic-bezier(.65,0,.2,1)` : 'none';
    track.style.transform = `translate3d(${-100 * index}%,0,0)`;
  };
  const schedule = () => {
    clearTimeout(timer);
    if (!stopped && !moving && !holds.size && !reduced.matches) timer = window.setTimeout(next, REST);
  };
  const settle = () => {
    moving = false;
    if (index === count) { index = 0; place(false); void track.offsetWidth; }
    schedule();
  };
  function next() {
    moving = true; index += 1; place(true);
    window.setTimeout(settle, SLIDE + 40);
  }
  const hold = (why: string, on: boolean) => { on ? holds.add(why) : holds.delete(why); schedule(); };

  const label = () => {
    const state = reduced.matches ? 'next' : stopped ? 'play' : '';
    state ? (toggle.dataset.state = state) : delete toggle.dataset.state;
    toggle.setAttribute('aria-label', state === 'next' ? 'Show the next picture' : state === 'play' ? 'Play the pictures' : 'Pause the pictures');
  };
  toggle.addEventListener('click', () => {
    if (reduced.matches) { index = (index + 1) % count; place(false); return; }
    stopped = !stopped; label(); schedule();
  });
  rail.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold('hover', true));
  rail.addEventListener('pointerleave', () => hold('hover', false));
  rail.addEventListener('focusin', () => hold('focus', toggle.matches(':focus-visible')));
  rail.addEventListener('focusout', () => hold('focus', false));
  document.addEventListener('visibilitychange', () => hold('tab', document.hidden));
  new IntersectionObserver(([e]) => hold('view', !e.isIntersecting)).observe(rail);
  reduced.addEventListener('change', () => { label(); schedule(); });
  label();
}

/* ---------- Light pulses that travel along the 56px background grid ---------- */
const hero = document.querySelector<HTMLElement>('[data-hero]');
const canvas = hero?.querySelector<HTMLCanvasElement>('[data-pulses]');
const ctx = canvas?.getContext('2d');

if (hero && canvas && ctx) {
  const CELL = 56;
  const COLORS = ['80,72,229', '80,72,229', '80,72,229', '245,165,36'];
  interface Pulse { across: boolean; line: number; at: number; dir: 1 | -1; speed: number; tail: number; rgb: string; wait: number }
  let w = 0, h = 0, raf = 0, last = 0, seen = false;
  let pulses: Pulse[] = [];

  const spawn = (first: boolean): Pulse => {
    const across = Math.random() < .6, dir = Math.random() < .5 ? 1 : -1;
    const long = across ? w : h, lanes = Math.floor((across ? h : w) / CELL);
    return {
      across, dir, line: (1 + Math.floor(Math.random() * Math.max(1, lanes - 1))) * CELL - .5,
      at: first ? Math.random() * long : dir > 0 ? 0 : long,
      speed: 90 + Math.random() * 120, tail: 90 + Math.random() * 110,
      rgb: COLORS[Math.floor(Math.random() * COLORS.length)], wait: first ? 0 : Math.random() * 2.500,
    };
  };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pulses = Array.from({ length: w < 768 ? 6 : 13 }, () => spawn(true));
  };
  const draw = (now: number) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    pulses.forEach((p, i) => {
      if (p.wait > 0) { p.wait -= dt; return; }
      p.at += p.dir * p.speed * dt;
      const end = p.at - p.dir * p.tail, long = p.across ? w : h;
      if (p.dir > 0 ? end > long : end < 0) { pulses[i] = spawn(false); return; }
      const [x1, y1, x2, y2] = p.across ? [p.at, p.line, end, p.line] : [p.line, p.at, p.line, end];
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, `rgba(${p.rgb},.6)`); g.addColorStop(1, `rgba(${p.rgb},0)`);
      ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.fillStyle = `rgba(${p.rgb},.5)`; ctx.fillRect(x1 - 1, y1 - 1, 2, 2);
    });
    raf = requestAnimationFrame(draw);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (reduced.matches) { ctx.clearRect(0, 0, w, h); return; }
    if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw); }
  };
  new ResizeObserver(() => { if (hero.clientWidth !== w || hero.clientHeight !== h) { size(); run(); } }).observe(hero);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener('visibilitychange', run);
  reduced.addEventListener('change', run);
}
