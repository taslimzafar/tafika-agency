/**
 * The thread: a line drawn by the scroll position, with a dot at its tip.
 * `reach` says how much of it should be drawn now (0 to 1). The line follows softly, and stops working when nothing changes.
 */
export function thread(svg: SVGSVGElement, reach: () => number, onTip?: (p: number) => void) {
  const path = svg.querySelector<SVGPathElement>('path')!, dot = svg.querySelector<SVGCircleElement>('circle')!;
  const length = path.getTotalLength();
  let now = 0, last = 0, frame = 0, seen = false;
  path.style.strokeDasharray = `${length} ${length}`;
  const draw = () => {
    path.style.strokeDashoffset = String(length * (1 - now));
    const { x, y } = path.getPointAtLength(length * now);
    dot.style.transform = `translate(${x}px, ${y}px)`;
    onTip?.(now);
  };
  const step = (t: number) => {
    const goal = Math.min(1, Math.max(0, reach())), dt = Math.min(64, t - last); last = t;
    now += (goal - now) * (1 - Math.exp(-dt / 160));
    if (Math.abs(goal - now) < .0005) now = goal;
    draw();
    frame = now === goal ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { if (seen && !frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, { rootMargin: '20% 0px' }).observe(svg);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  draw();
}
