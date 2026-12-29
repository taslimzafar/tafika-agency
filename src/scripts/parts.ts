/** Privacy and terms: marks the part being read in the list beside the text. */
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-parts] nav a')];
const heads = links.map((a) => document.getElementById(a.hash.slice(1))!);
let now = -1;
const mark = () => {
  const end = innerHeight + scrollY >= document.querySelector('.prose')!.getBoundingClientRect().bottom + scrollY + 200;
  let at = heads.findLastIndex((h) => h.getBoundingClientRect().top < innerHeight * .35);
  if (end) at = heads.length - 1;
  if (at < 0) at = 0;
  if (at === now) return;
  links[now]?.removeAttribute('aria-current');
  links[now = at].setAttribute('aria-current', 'true');
};
addEventListener('scroll', mark, { passive: true });
mark();
