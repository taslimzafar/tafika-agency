import { follow } from './loop';
import { haptic } from './haptic';

const header = document.querySelector<HTMLElement>('[data-header]')!;
const scrim = document.querySelector<HTMLElement>('[data-scrim]')!;

let far = false, was = false;
follow({
  read: () => { far = scrollY > 24; },
  write: () => { if (far !== was) { was = far; header.toggleAttribute('data-scrolled', far); } },
});

/* ---------- Desktop menus: hover, click and keyboard ---------- */
const OPEN_AFTER = 90, CLOSE_AFTER = 220;
const menus = [...header.querySelectorAll<HTMLElement>('[data-menu]')].map((root) => ({
  root,
  button: root.querySelector<HTMLButtonElement>('button')!,
  panel: root.querySelector<HTMLElement>('.mega')!,
}));
type Menu = (typeof menus)[number];
let current: Menu | null = null, pinned = false, timer = 0;

function show(menu: Menu | null, pin = false) {
  clearTimeout(timer);
  pinned = pin;
  if (menu === current) return;
  const swap = !!menu && !!current;
  for (const m of menus) {
    const on = m === menu;
    m.panel.toggleAttribute('data-swap', swap);
    m.panel.toggleAttribute('data-open', on);
    m.button.setAttribute('aria-expanded', String(on));
    if (on) m.panel.scrollTop = 0;
  }
  scrim.toggleAttribute('data-on', !!menu);
  current = menu;
}
const later = (fn: () => void, ms: number) => { clearTimeout(timer); timer = window.setTimeout(fn, ms); };

for (const m of menus) {
  m.root.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (current === m) clearTimeout(timer);
    else later(() => show(m), OPEN_AFTER);
  });
  m.root.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !pinned) later(() => show(null), CLOSE_AFTER);
  });
  // A click on a menu that hover already opened keeps it open; the next click closes it.
  m.button.addEventListener('click', () => (current === m && pinned ? show(null) : show(m, true)));
  m.root.addEventListener('focusout', (e) => {
    const to = e.relatedTarget as Node | null;
    if (current === m && to && !m.root.contains(to)) show(null);
  });
  m.panel.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) show(null); });
}

const items = [...header.querySelectorAll<HTMLElement>('.desk .item')];
header.addEventListener('keydown', (e) => {
  const at = items.indexOf(document.activeElement as HTMLElement);
  const menu = menus.find((m) => m.button === document.activeElement);
  if (e.key === 'ArrowDown' && menu) {
    e.preventDefault(); show(menu, true); menu.panel.querySelector('a')?.focus();
  } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && at >= 0) {
    e.preventDefault(); items[(at + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length].focus();
  }
});
scrim.addEventListener('click', () => show(null));

/* ---------- Mobile sheet ---------- */
const burger = header.querySelector<HTMLButtonElement>('[data-burger]')!;
const sheet = document.querySelector<HTMLElement>('[data-sheet]')!;
const behind = document.querySelectorAll<HTMLElement>('main, footer');

function toggleSheet(on: boolean) {
  sheet.toggleAttribute('data-open', on);
  header.toggleAttribute('data-sheet-open', on); // the bar is whole again above the open sheet
  burger.setAttribute('aria-expanded', String(on));
  burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  document.documentElement.style.overflow = on ? 'hidden' : '';
  behind.forEach((el) => { el.inert = on; });
  if (on) sheet.scrollTop = 0;
  haptic('sheet');
}
const sheetOpen = () => sheet.hasAttribute('data-open');
burger.addEventListener('click', () => toggleSheet(!sheetOpen()));
sheet.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) toggleSheet(false); });
matchMedia('(min-width: 1024px)').addEventListener('change', () => { if (sheetOpen()) toggleSheet(false); show(null); });

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (current) { const { button, root } = current; if (root.contains(document.activeElement)) button.focus(); show(null); }
  if (sheetOpen()) { toggleSheet(false); burger.focus(); }
});
