import { follow } from './loop';

/** How we work: the line fills down to the middle of the screen, and a stop lights up when the line reaches it. */
if (document.documentElement.classList.contains('motion')) {
  const way = document.querySelector<HTMLElement>('[data-way]')!;
  const stops = [...way.querySelectorAll<HTMLElement>('[data-stop]')].map((el) => ({ el, dot: el.querySelector<HTMLElement>('.line i')!, bar: el.querySelector<HTMLElement>('.line b') }));
  let at: number[] = [], mark = 0;
  follow({
    read: () => { mark = innerHeight * .62; at = stops.map(({ dot }) => dot.getBoundingClientRect().top); },
    write: () => stops.forEach(({ el, bar }, i) => {
      el.toggleAttribute('data-on', at[i] <= mark);
      bar?.style.setProperty('--go', Math.min(1, Math.max(0, (mark - at[i]) / (at[i + 1] - at[i]))).toFixed(4));
    }),
  }, way);
}
