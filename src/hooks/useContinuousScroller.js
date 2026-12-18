import { useEffect, useRef, useCallback } from 'react';

/**
 * Shared seamless horizontal marquee scroller with continuous automatic glide
 * plus manual touch swipe, mouse drag, and wheel/trackpad scrolling.
 */
export function useContinuousScroller({
  itemCount = 0,
  speedPxPerSec = 36,
  resumeDelayMs = 1500,
} = {}) {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const loopWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const lastTouchTimeRef = useRef(0);
  const resumeTimerRef = useRef(null);
  const suppressClickUntilRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const wrapPosition = useCallback((value, loopWidth) => {
    if (loopWidth <= 0) return value;
    let next = value;
    while (next >= loopWidth * 2) next -= loopWidth;
    while (next < loopWidth) next += loopWidth;
    return next;
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || itemCount === 0) return undefined;

    const measureAndCenter = () => {
      const singleWidth = el.scrollWidth / 3;
      if (singleWidth > 0) {
        loopWidthRef.current = singleWidth;
        if (posRef.current === 0) {
          posRef.current = singleWidth;
          el.scrollLeft = singleWidth;
        } else {
          posRef.current = wrapPosition(el.scrollLeft, singleWidth);
          el.scrollLeft = posRef.current;
        }
      }
    };

    measureAndCenter();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureAndCenter) : null;
    if (ro) ro.observe(el);
    window.addEventListener('resize', measureAndCenter);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measureAndCenter);
    };
  }, [itemCount, wrapPosition]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || itemCount === 0) return undefined;

    let rafId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const dtSec = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const loopWidth = loopWidthRef.current || el.scrollWidth / 3;
      if (
        loopWidth > 0 &&
        !isHoveredRef.current &&
        !isTouchingRef.current &&
        !dragStateRef.current.active
      ) {
        loopWidthRef.current = loopWidth;
        const nextPos = wrapPosition(posRef.current + speedPxPerSec * dtSec, loopWidth);
        posRef.current = nextPos;
        el.scrollLeft = nextPos;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [itemCount, speedPxPerSec, wrapPosition]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleManualScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const loopWidth = loopWidthRef.current || el.scrollWidth / 3;
    if (Math.abs(el.scrollLeft - posRef.current) > 4) {
      let synced = el.scrollLeft;
      if (loopWidth > 0 && (synced >= loopWidth * 2 || synced < loopWidth * 0.5)) {
        synced = wrapPosition(synced, loopWidth);
        el.scrollLeft = synced;
      }
      posRef.current = synced;
    }
  };

  const pauseTemporarilyAfterTouch = () => {
    lastTouchTimeRef.current = Date.now();
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      isTouchingRef.current = false;
    }, resumeDelayMs);
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') return;
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current;
    const el = trackRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId || !el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 5 && !drag.moved) {
      drag.moved = true;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
    if (drag.moved) {
      const next = wrapPosition(drag.startScrollLeft - dx, loopWidthRef.current);
      posRef.current = next;
      el.scrollLeft = next;
    }
  };

  const handlePointerEnd = (e) => {
    const drag = dragStateRef.current;
    if (drag.moved) {
      suppressClickUntilRef.current = Date.now() + 250;
    }
    try {
      if (e?.pointerId != null && trackRef.current?.hasPointerCapture?.(e.pointerId)) {
        trackRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
    dragStateRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startScrollLeft: 0,
      moved: false,
    };
  };

  const handleClickCapture = (e) => {
    if (Date.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return {
    trackRef,
    dragStateRef,
    viewportProps: {
      onPointerEnter: (e) => {
        if (e.pointerType !== 'mouse') return;
        if (Date.now() - lastTouchTimeRef.current < 1000) return;
        if (typeof window !== 'undefined' && window.matchMedia?.('(hover: none)').matches) return;
        isHoveredRef.current = true;
      },
      onPointerLeave: (e) => {
        if (e.pointerType === 'mouse') {
          isHoveredRef.current = false;
        }
        handlePointerEnd();
      },
    },
    scrollerProps: {
      ref: trackRef,
      onScroll: handleManualScroll,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onTouchStart: () => {
        lastTouchTimeRef.current = Date.now();
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        isTouchingRef.current = true;
      },
      onTouchEnd: pauseTemporarilyAfterTouch,
      onTouchCancel: pauseTemporarilyAfterTouch,
      onFocus: () => {
        isHoveredRef.current = true;
      },
      onBlur: () => {
        isHoveredRef.current = false;
      },
      onClickCapture: handleClickCapture,
      onDragStart: (e) => e.preventDefault(),
    },
  };
}
