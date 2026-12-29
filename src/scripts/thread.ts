import { follow } from './loop';

/**
 * The thread: a line drawn by the scroll position, with a dot at its tip.
 * `reach` says how much of it should be drawn now (0 to 1). The line follows softly, and rests when nothing changes.
 */
export function thread(svg: SVGSVGElement, reach: () => number, onTip?: (p: number) => void) {
  const path = svg.querySelector<SVGPathElement>('path')!, dot = svg.querySelector<SVGCircleElement>('circle')!;
  const length = path.getTotalLength();
  let now = 0, goal = 0;
  path.style.strokeDasharray = `${length} ${length}`;
  const draw = () => {
    path.style.strokeDashoffset = (length * (1 - now)).toFixed(1);
    const { x, y } = path.getPointAtLength(length * now);
    dot.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    onTip?.(now);
  };
  follow({
    read: () => { goal = Math.min(1, Math.max(0, reach())); },
    write: (dt) => {
      if (now === goal) return false;
      const step = (goal - now) * (1 - Math.exp(-dt / 190)), most = dt / 1500; // the whole line never takes less than 1.5 seconds
      now += Math.max(-most, Math.min(most, step));
      if (Math.abs(goal - now) < .0005) now = goal;
      draw();
      return now !== goal;
    },
  }, svg);
  draw();
  svg.setAttribute('data-ready', '');
}
