import { follow, wake } from './loop';
import { haptic } from './haptic';

/**
 * A row of cards that is swiped with the browser's own scrolling and CSS scroll snap, so a finger that moves up or down
 * always moves the page. `on` hears which card is in front. The returned function brings a card to the front.
 * `active` tells whether the cards stand in a row at all on this screen.
 */
export function swipe(row: HTMLElement, on: (at: number) => void, active: () => boolean = () => true) {
  const cards = [...row.children] as HTMLElement[], last = cards.length - 1;
  let left = 0, room = 1, wide = 0, now = 0, landed = 0, aim = -1, rest = 0;

  const put = (at: number, soft: boolean) => {
    aim = at;
    row.scrollTo({ left: cards[at].offsetLeft - cards[0].offsetLeft, behavior: soft && document.documentElement.classList.contains('motion') ? 'smooth' : 'instant' });
    wake();
  };
  const settle = () => {
    clearTimeout(rest);
    if (aim < 0 && landed !== now) haptic('land');
    aim = -1; landed = now;
  };
  // A turned tablet gives the cards a new width: the same card stays in front.
  new ResizeObserver(() => {
    if (!active() || row.clientWidth === wide) return;
    wide = row.clientWidth; room = Math.max(1, row.scrollWidth - wide);
    put(now, false);
  }).observe(row);
  follow({
    read: () => { left = row.scrollLeft; },
    write: () => {
      if (!active()) return;
      const at = Math.min(last, Math.max(0, Math.round((left / room) * last)));
      if (at === aim) { now = at; settle(); }
      if (aim >= 0 || at === now) return;
      now = at;
      on(at);
    },
  }, row);
  const ends = 'onscrollend' in window;
  row.addEventListener('scroll', () => { wake(); if (!ends) { clearTimeout(rest); rest = window.setTimeout(settle, 140); } }, { passive: true });
  if (ends) row.addEventListener('scrollend', settle);
  row.addEventListener('pointerdown', () => { aim = -1; }, { passive: true });

  return (at: number, soft = true) => {
    if (active()) put(at, soft); else now = landed = at;
  };
}
