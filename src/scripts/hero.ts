import { thread } from './thread';

/**
 * The loose line in the hero. It is drawn as far down as the screen shows, so on a tablet the whole story plays on arrival
 * and on a phone it follows the reader. `WAY` turns a height in the drawing (0 to 1) into a length along the line.
 */
const WAY = {
  wide: [[0, .24], [1, 1]],
  tall: [[0, .12], [.36, .66], [.42, .7], [.64, .78], [.69, .81], [.84, .95], [.93, 1]],
};
const along = (way: number[][], y: number) => {
  const i = way.findIndex(([at]) => y < at);
  if (i < 1) return way[i ? way.length - 1 : 0][1];
  const [[a, p], [b, q]] = [way[i - 1], way[i]];
  return p + ((q - p) * (y - a)) / (b - a);
};

if (document.documentElement.classList.contains('motion')) {
  for (const stage of document.querySelectorAll<HTMLElement>('[data-loose]')) {
    // Two drawings, one for each shape of screen. CSS shows one of them.
    for (const svg of stage.querySelectorAll<SVGSVGElement>('svg[data-thread]')) {
      const wide = svg.hasAttribute('data-wide');
      const notes = [...stage.querySelectorAll<HTMLElement>('[data-note]')].map((el) => ({ el, at: Number(wide ? el.dataset.wide : el.dataset.tall), held: false }));
      thread(svg, () => {
        const { top, bottom, height } = stage.getBoundingClientRect();
        if (bottom <= innerHeight + 4) return 1; // all of it is on the screen, so the story is told to its end
        return along(wide ? WAY.wide : WAY.tall, (innerHeight * (wide ? .9 : .8) - top) / height);
      }, (p) => {
        // A loose end stands straight once the line has gone round it, and a card arrives when the line does.
        for (const n of notes) if (p >= n.at !== n.held) { n.held = !n.held; n.el.toggleAttribute('data-held', n.held); }
      });
    }
  }
}
