/**
 * The sample pictures tell a short story once, when they come on the screen or are chosen: parts marked `data-s` arrive in
 * the order of their `--t` (see "Stories" in ui.css), and then the picture stands still. Off the screen it waits.
 */
export function play(frame: HTMLElement | null) { if (frame) frame.dataset.play ??= ''; }

if (document.documentElement.classList.contains('motion')) {
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio, intersectionRect, boundingClientRect, rootBounds } of entries) {
      const frame = target as HTMLElement;
      frame.toggleAttribute('data-away', !isIntersecting);
      if (intersectionRect.width < boundingClientRect.width * .5) continue; // the next one in a row only shows its edge
      // Two fifths of the picture, or of the screen when the picture is taller.
      if (intersectionRatio < .4 && intersectionRect.height < (rootBounds?.height ?? 1e4) * .4) continue;
      if (frame.checkVisibility({ visibilityProperty: true })) play(frame);
    }
  }, { threshold: [0, .2, .4, .6] });
  document.querySelectorAll<HTMLElement>('.frame').forEach((f) => seen.observe(f));
}
