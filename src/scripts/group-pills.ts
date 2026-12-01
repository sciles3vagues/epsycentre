/** Short delay so sweeping the pointer across the grid doesn't open every pill on the way. */
const HOVER_INTENT_MS = 120;

/**
 * `<details data-group-pill>`: expands in place on mouse hover and on click. A click pins it open
 * (stays open after the pointer leaves); a second click closes it. Touch and keyboard only use the click.
 */
function setup(pill: HTMLDetailsElement): void {
  const summary = pill.querySelector('summary');
  if (summary === null) {
    return;
  }

  let isPinned = false;
  let isHoverSuppressed = false;
  let hoverTimer: number | undefined;

  const cancelHover = (): void => {
    window.clearTimeout(hoverTimer);
    hoverTimer = undefined;
  };

  pill.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || isHoverSuppressed) {
      return;
    }
    cancelHover();
    hoverTimer = window.setTimeout(() => {
      pill.open = true;
    }, HOVER_INTENT_MS);
  });

  pill.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') {
      return;
    }
    cancelHover();
    isHoverSuppressed = false;
    if (!isPinned) {
      pill.open = false;
    }
  });

  summary.addEventListener('click', event => {
    event.preventDefault();
    cancelHover();
    if (isPinned) {
      isPinned = false;
      // Closing with the mouse must not be undone by the pointer still hovering the pill.
      isHoverSuppressed = event.detail > 0;
      pill.open = false;
      return;
    }
    isPinned = true;
    pill.open = true;
  });
}

export function initGroupPills(): void {
  for (const pill of document.querySelectorAll<HTMLDetailsElement>('details[data-group-pill]')) {
    setup(pill);
  }
}
