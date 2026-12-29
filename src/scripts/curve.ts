/** A smooth SVG path through the given points. Used while building, so the page only gets the finished path. */
export type Point = readonly [number, number];
export function curve(points: readonly Point[], pull = 1) {
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = `M${r(points[0][0])} ${r(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i - 1] ?? points[i], b = points[i], c = points[i + 1], e = points[i + 2] ?? c, k = pull / 6;
    d += `C${r(b[0] + (c[0] - a[0]) * k)} ${r(b[1] + (c[1] - a[1]) * k)} ${r(c[0] - (e[0] - b[0]) * k)} ${r(c[1] - (e[1] - b[1]) * k)} ${r(c[0])} ${r(c[1])}`;
  }
  return d;
}
