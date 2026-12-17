export function bindMinimap(
  mm: HTMLElement | null,
  lens: HTMLElement | null,
  target: Window | HTMLElement | null
): () => void {
  if (!mm || !lens || !target) {
    return () => {};
  }

  const isWindow = target === window;
  const paddingTop = 28;
  const paddingBottom = 10;

  let dragging = false;
  let grabOffset = 0;

  function getMetrics() {
    const mmRect = mm!.getBoundingClientRect();
    const trackHeight = Math.max(40, mm!.clientHeight - paddingTop - paddingBottom);

    let viewport = 1;
    let scrollHeight = 1;
    let scrollTop = 0;

    if (isWindow) {
      const docEl = document.documentElement;
      viewport = window.innerHeight;
      scrollHeight = Math.max(docEl.scrollHeight, document.body?.scrollHeight ?? 0, viewport);
      scrollTop = window.scrollY;
    } else {
      const el = target as HTMLElement;
      viewport = el.clientHeight;
      scrollHeight = Math.max(el.scrollHeight, viewport);
      scrollTop = el.scrollTop;
    }

    const maxScroll = Math.max(0, scrollHeight - viewport);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    const lensHeight =
      maxScroll > 0
        ? Math.max(44, Math.min(trackHeight * 0.65, (viewport / scrollHeight) * trackHeight))
        : trackHeight;
    const travel = Math.max(0, trackHeight - lensHeight);

    return { mmRect, trackHeight, maxScroll, ratio, lensHeight, travel };
  }

  function sync() {
    const { maxScroll, ratio, lensHeight, travel } = getMetrics();
    lens!.style.height = `${lensHeight}px`;
    lens!.style.top = `${paddingTop + ratio * travel}px`;
    lens!.style.opacity = maxScroll > 0 ? '1' : '0.35';
  }

  function scrollToClientY(clientY: number) {
    const { mmRect, maxScroll, travel } = getMetrics();
    if (maxScroll <= 0 || travel <= 0) return;
    const trackTop = mmRect.top + paddingTop;
    const desiredLensTop = clientY - trackTop - grabOffset;
    const clampedRatio = Math.max(0, Math.min(1, desiredLensTop / travel));
    const nextScrollTop = clampedRatio * maxScroll;

    if (isWindow) {
      window.scrollTo({ top: nextScrollTop, behavior: 'auto' });
    } else {
      (target as HTMLElement).scrollTop = nextScrollTop;
    }
  }

  mm.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    dragging = true;
    mm.classList.add('dragging');
    try {
      mm.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    const lensRect = lens.getBoundingClientRect();
    const hitLens = e.clientY >= lensRect.top && e.clientY <= lensRect.bottom;
    grabOffset = hitLens ? e.clientY - lensRect.top : lensRect.height / 2;

    scrollToClientY(e.clientY);
    sync();
  });

  mm.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    scrollToClientY(e.clientY);
    sync();
  });

  function stopDrag(e: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    mm!.classList.remove('dragging');
    try {
      if (mm!.hasPointerCapture(e.pointerId)) {
        mm!.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  }

  mm.addEventListener('pointerup', stopDrag);
  mm.addEventListener('pointercancel', stopDrag);

  const scrollTarget: EventTarget = isWindow ? window : (target as HTMLElement);
  scrollTarget.addEventListener('scroll', sync, { passive: true });
  if (!isWindow) {
    (target as HTMLElement).addEventListener('minimap:sync', sync);
  }
  window.addEventListener('resize', sync, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(sync);
    ro.observe(mm);
    if (isWindow && document.body) {
      ro.observe(document.body);
    } else if (!isWindow) {
      ro.observe(target as HTMLElement);
    }
  }

  sync();
  return sync;
}
