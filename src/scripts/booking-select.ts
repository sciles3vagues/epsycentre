/** Shows the `[data-booking-panel="<value>"]` matching the `select[data-booking-select]` in the same dialog. */
export function initBookingSelect(): void {
  for (const select of document.querySelectorAll<HTMLSelectElement>('select[data-booking-select]')) {
    if (select.dataset.bookingReady === 'true') {
      continue;
    }
    select.dataset.bookingReady = 'true';

    const scope = select.closest('dialog') ?? document;
    const panels = scope.querySelectorAll<HTMLElement>('[data-booking-panel]');

    const update = (): void => {
      for (const panel of panels) {
        panel.hidden = panel.dataset.bookingPanel !== select.value;
      }
    };

    select.addEventListener('change', update);
    // The browser may restore a previous selection (back/forward cache, form restoration).
    update();
  }
}
