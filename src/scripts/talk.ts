const dialog = document.querySelector<HTMLDialogElement>('[data-dialog]')!;
const pill = document.querySelector<HTMLElement>('[data-pill]');
const about = dialog.querySelector<HTMLElement>('[data-about]')!;
const topic = dialog.querySelector<HTMLInputElement>('[data-topic]')!;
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
  dialog.querySelector('[data-scroll]')!.scrollTop = 0;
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
  const back = opener?.checkVisibility({ visibilityProperty: true }) ? opener : document.querySelector<HTMLElement>('[data-burger]');
  back?.focus({ preventScroll: true });
});

// showModal() makes the page behind inert; this also keeps Tab from leaving for the browser's own buttons.
dialog.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const stops = [...dialog.querySelectorAll<HTMLElement>('button, a[href], input:not([type=hidden]), select, textarea')].filter((x) => !x.matches(':disabled') && x.checkVisibility());
  const [first, last] = [stops[0], stops[stops.length - 1]];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// The old frame's floating button steps aside where a contact form is already on screen.
if (pill) {
  const near = new Set<Element>();
  const watch = new IntersectionObserver((entries) => {
    for (const x of entries) x.isIntersecting ? near.add(x.target) : near.delete(x.target);
    pill.toggleAttribute('data-away', near.size > 0);
  }, { rootMargin: '0px 0px -80px' });
  document.querySelectorAll('[data-hide-pill]').forEach((el) => watch.observe(el));
}
