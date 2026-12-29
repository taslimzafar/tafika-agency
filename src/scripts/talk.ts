import { haptic } from './haptic';

const dialog = document.querySelector<HTMLDialogElement>('[data-dialog]')!;
const about = dialog.querySelector<HTMLElement>('[data-about]')!;
const topic = dialog.querySelector<HTMLInputElement>('[data-topic]')!;
const scroller = dialog.querySelector<HTMLElement>('[data-scroll]')!;
let opener: HTMLElement | null = null;

/** The contact page has the whole form on it, so there the buttons lead to that one. */
const onPage = document.querySelector<HTMLElement>('[data-page-form]');

function open(from: HTMLElement) {
  if (onPage) {
    onPage.scrollIntoView();
    onPage.querySelector<HTMLElement>('input:not([type=hidden])')!.focus({ preventScroll: true });
    return;
  }
  opener = from;
  // Buttons on a service page choose that service in the list. Others leave the visitor's own choice alone.
  if (from.dataset.service) dialog.querySelector<HTMLSelectElement>('select')!.value = from.dataset.service;
  topic.value = from.dataset.talk ?? '';
  about.hidden = !topic.value;
  about.querySelector('b')!.textContent = topic.value;
  dialog.showModal();
  scroller.scrollTop = 0;
  haptic('sheet');
  // With a mouse, start in the first field. On touch, start at the title so the keyboard does not cover the dialog.
  const first = matchMedia('(pointer: fine) and (min-width: 768px)').matches ? 'input:not([type=hidden])' : 'h2';
  dialog.querySelector<HTMLElement>(first)!.focus({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-talk]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  open(link);
});

dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
// A press that starts and ends on the backdrop closes it; dragging a text selection out of a field does not.
let pressed = false;
dialog.addEventListener('pointerdown', (e) => { pressed = e.target === dialog; });
dialog.addEventListener('click', (e) => { if (pressed && e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  haptic('sheet');
  const back = opener?.checkVisibility({ visibilityProperty: true }) ? opener : document.querySelector<HTMLElement>('[data-burger]');
  back?.focus({ preventScroll: true });
});

/* ---------- On a phone the window is a sheet: a finger can pull it down and away ---------- */
const phone = matchMedia('(max-width: 639px)');
let start: { x: number; y: number } | null = null, free = false, pulling = false, pull = 0, speed = 0, then = 0;

dialog.addEventListener('touchstart', (e) => {
  const on = e.target as Element, [t] = e.touches;
  start = phone.matches && e.touches.length === 1 && !on.closest('textarea') ? { x: t.clientX, y: t.clientY } : null;
  // Inside the form a pull down first scrolls back to its top. Only from there does it move the sheet.
  free = !!on.closest('[data-grip]') || scroller.scrollTop <= 0;
  pull = speed = 0; then = e.timeStamp;
}, { passive: true });
dialog.addEventListener('touchmove', (e) => {
  if (!start) return;
  const [t] = e.touches, dx = t.clientX - start.x, dy = t.clientY - start.y;
  if (!pulling) {
    if (!dx && !dy) return;
    if (!free || dy <= 0 || Math.abs(dx) > dy || !e.cancelable) { start = null; return; } // this finger is scrolling
    pulling = true;
    start.y = t.clientY - 1;
    dialog.setAttribute('data-pull', '');
  }
  e.preventDefault();
  const to = Math.max(0, t.clientY - start.y);
  speed = .6 * speed + .4 * ((to - pull) / Math.max(1, e.timeStamp - then));
  pull = to; then = e.timeStamp;
  dialog.style.transform = `translateY(${pull}px)`;
  dialog.style.setProperty('--shade', String(1 - pull / dialog.offsetHeight));
}, { passive: false });
const drop = (e: TouchEvent) => {
  start = null;
  if (!pulling) return;
  pulling = false;
  const away = e.type === 'touchend' && (pull > dialog.offsetHeight * .3 || (pull > 40 && speed > .5));
  dialog.removeAttribute('data-pull');
  if (away) dialog.close();
  dialog.style.transform = ''; // from here the usual transition brings it back up, or the rest of the way down
  dialog.style.removeProperty('--shade');
};
dialog.addEventListener('touchend', drop);
dialog.addEventListener('touchcancel', drop);

// showModal() makes the page behind inert; this also keeps Tab from leaving for the browser's own buttons.
dialog.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const stops = [...dialog.querySelectorAll<HTMLElement>('button, a[href], input:not([type=hidden]), select, textarea')].filter((x) => !x.matches(':disabled') && x.checkVisibility());
  const [first, last] = [stops[0], stops[stops.length - 1]];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
