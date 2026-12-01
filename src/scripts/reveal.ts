/**
 * Reveals `[data-reveal]` elements once, as they scroll into view.
 * Elements are only hidden after this runs (`html[data-reveal-ready]`), so content stays visible
 * without JS, without IntersectionObserver, or with prefers-reduced-motion.
 */
export function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement | SVGElement>('[data-reveal]');
  const canAnimate = 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (elements.length === 0 || !canAnimate) {
    return;
  }

  // A `wipe` element is clipped to zero width until revealed, so it never intersects: observe its parent instead.
  const revealedBy = new Map<Element, Element[]>();

  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        // Pinned scroll-steps sections reveal their own content (src/scripts/scroll-steps.ts).
        if (!entry.isIntersecting || entry.target.closest('[data-scroll-steps][data-pinned="true"]') !== null) {
          continue;
        }
        for (const element of revealedBy.get(entry.target) ?? []) {
          element.setAttribute('data-revealed', 'true');
        }
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -15% 0px' }
  );

  document.documentElement.dataset.revealReady = 'true';
  for (const element of elements) {
    const target = element.dataset.reveal === 'wipe' ? (element.parentElement ?? element) : element;
    revealedBy.set(target, [...(revealedBy.get(target) ?? []), element]);
    observer.observe(target);
  }
}
