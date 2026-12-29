/**
 * A very short vibration to confirm a choice, on phones that allow it (Android). Safari on the iPhone has no vibration for
 * websites: there the press and the snap have to be enough. It stays quiet with a mouse, with reduced motion, and until
 * the visitor has tapped the page once (browsers refuse it before that).
 */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let touch = false, tapped = false;
if ('vibrate' in navigator) {
  addEventListener('pointerdown', (e) => { touch = e.pointerType === 'touch'; }, { passive: true, capture: true });
  addEventListener('click', () => { if (touch) tapped = true; }, { capture: true });
}
const beats = { pick: 10, land: 8, sheet: 12, sent: 12, error: [12, 70, 12] };

export function haptic(kind: keyof typeof beats) {
  if (!touch || !tapped || calm.matches || document.hidden) return;
  navigator.vibrate?.(beats[kind]);
}
