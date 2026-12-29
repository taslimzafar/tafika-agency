import { swipe } from './swipe';

/** The three plans: beside each other where there is room, otherwise a row to swipe with a count under it. */
const row = document.querySelector<HTMLElement>('[data-plans]')!, at = document.querySelector<HTMLElement>('[data-plan-at]')!;
const narrow = matchMedia('(max-width: 899px)');
swipe(row, (i) => { at.textContent = String(i + 1); }, () => narrow.matches);
