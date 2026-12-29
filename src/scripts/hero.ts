import { thread } from './thread';

/** The loose line in the hero. A part is drawn on arrival, the rest as the page scrolls. */
if (document.documentElement.classList.contains('motion')) {
  for (const stage of document.querySelectorAll<HTMLElement>('[data-loose]')) {
    const notes = [...stage.querySelectorAll<HTMLElement>('[data-note]')];
    // Two drawings, one for each shape of screen. CSS shows one of them.
    for (const svg of stage.querySelectorAll('svg[data-thread]')) {
      const wide = svg.hasAttribute('data-wide');
      thread(svg as SVGSVGElement, () => {
        if (!svg.checkVisibility()) return 0;
        const { top, height } = stage.getBoundingClientRect(), y = scrollY + top;
        // From the first screen to the moment the drawing's middle passes the middle of the screen.
        const end = Math.max(1, y + height / 2 - innerHeight / 2);
        return .3 + .7 * (scrollY / end);
      }, (p) => {
        if (!svg.checkVisibility()) return;
        // A note stands straight once the line has gone round it.
        notes.forEach((n) => n.toggleAttribute('data-held', p >= Number(wide ? n.dataset.wide : n.dataset.tall)));
      });
    }
  }
}
