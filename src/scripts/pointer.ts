import { follow, wake } from './loop';

/** Desktop only, with a mouse: the large buttons lean a few pixels towards the pointer, and so do the layers of the opening picture. */
function lean(el: HTMLElement, layers: { el: HTMLElement; by: number }[]) {
  let box: DOMRect, gx = 0, gy = 0, x = 0, y = 0;
  el.addEventListener('pointerenter', () => { box = el.getBoundingClientRect(); });
  el.addEventListener('pointermove', (e) => {
    box ??= el.getBoundingClientRect();
    // -1 to 1 from the middle to the edge
    gx = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1));
    gy = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height) * 2 - 1));
    wake();
  }, { passive: true });
  el.addEventListener('pointerleave', () => { gx = gy = 0; wake(); });
  follow({
    write: (dt) => {
      if (x === gx && y === gy) return false;
      const k = 1 - Math.exp(-dt / 110);
      x += (gx - x) * k; y += (gy - y) * k;
      if (Math.abs(gx - x) + Math.abs(gy - y) < .004) { x = gx; y = gy; }
      for (const l of layers) l.el.style.translate = x || y ? `${(x * l.by).toFixed(2)}px ${(y * l.by).toFixed(2)}px` : '';
      return x !== gx || y !== gy;
    },
  }, el);
}
document.querySelectorAll<HTMLElement>('main .btn, footer .btn').forEach((b) => lean(b, [{ el: b, by: 5 }]));
document.querySelectorAll<HTMLElement>('[data-loose]').forEach((s) => lean(s, [...s.querySelectorAll<HTMLElement>('[data-deep]')].map((el) => ({ el, by: Number(el.dataset.deep) }))));
