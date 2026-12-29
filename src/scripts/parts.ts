import { follow } from './loop';

/** Privacy and terms: a dot in the list beside the text moves to the part being read. */
const list = document.querySelector<HTMLElement>('[data-parts] nav ol')!, prose = document.querySelector<HTMLElement>('.prose')!;
const links = [...list.querySelectorAll<HTMLAnchorElement>('a')];
const heads = links.map((a) => document.getElementById(a.hash.slice(1))!);
let now = -1, at = 0, y = 0;
follow({
  read: () => {
    at = Math.max(0, heads.findLastIndex((h) => h.getBoundingClientRect().top < innerHeight * .35));
    if (innerHeight >= prose.getBoundingClientRect().bottom + 200) at = heads.length - 1;
    if (at !== now) y = links[at].offsetTop + links[at].offsetHeight / 2;
  },
  write: () => {
    if (at === now) return;
    links[now]?.removeAttribute('aria-current');
    links[now = at].setAttribute('aria-current', 'true');
    list.style.setProperty('--y', `${y}px`);
  },
}, document.querySelector('[data-parts]')!);
