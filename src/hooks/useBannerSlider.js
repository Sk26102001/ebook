import { useState, useEffect, useRef, useCallback } from 'react';

const SWIPE_LOCK_PX = 6;

/**
 * Reusable carousel slider state + 1:1 pointer/touch swipe mechanics with edge clones.
 * Supports optional automatic advance (`autoAdvance: true`) or strictly manual sliding (`autoAdvance: false`).
 */
export function useBannerSlider({
  slides = [],
  autoAdvance = true,
  autoAdvanceMs = 5500,
  transitionMs = 460,
} = {}) {
  const slideCount = slides.length;
  const hasMultipleSlides = slideCount > 1;
  const extendedSlides = hasMultipleSlides
    ? [slides[slideCount - 1], ...slides, slides[0]]
    : slides;

  const [trackIndex, setTrackIndex] = useState(hasMultipleSlides ? 1 : 0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const suppressClickUntilRef = useRef(0);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastDx: 0,
    axis: null,
    didDrag: false,
    startTime: 0,
  });

  const activeIndex = hasMultipleSlides
    ? trackIndex <= 0
      ? slideCount - 1
      : trackIndex >= slideCount + 1
        ? 0
        : trackIndex - 1
    : 0;

  useEffect(() => {
    setIsTransitioning(false);
    setDragOffset(0);
    setIsDragging(false);
    setTrackIndex(hasMultipleSlides ? 1 : 0);
  }, [slideCount, hasMultipleSlides]);

  const triggerSlideTransition = useCallback(
    (computeNext) => {
      if (!hasMultipleSlides) return;
      if (trackIndex <= 0 || trackIndex >= slideCount + 1) {
        const normalized = trackIndex <= 0 ? slideCount : 1;
        setIsTransitioning(false);
        setTrackIndex(normalized);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(true);
            setTrackIndex(computeNext(normalized));
          });
        });
        return;
      }
      setIsTransitioning(true);
      setTrackIndex((prev) => computeNext(prev));
    },
    [hasMultipleSlides, slideCount, trackIndex]
  );

  const goNext = useCallback(() => {
    triggerSlideTransition((base) => Math.min(slideCount + 1, base + 1));
  }, [triggerSlideTransition, slideCount]);

  const goPrev = useCallback(() => {
    triggerSlideTransition((base) => Math.max(0, base - 1));
  }, [triggerSlideTransition]);

  const goToSlide = useCallback(
    (targetIdx) => {
      if (!hasMultipleSlides || targetIdx === activeIndex) return;
      triggerSlideTransition(() => targetIdx + 1);
    },
    [hasMultipleSlides, activeIndex, triggerSlideTransition]
  );

  useEffect(() => {
    if (!autoAdvance || !hasMultipleSlides || isPaused || isDragging) return;
    const timer = setTimeout(goNext, autoAdvanceMs);
    return () => clearTimeout(timer);
  }, [autoAdvance, autoAdvanceMs, hasMultipleSlides, isPaused, isDragging, trackIndex, goNext]);

  useEffect(() => {
    if (!hasMultipleSlides || isDragging) return;
    if (trackIndex > 0 && trackIndex < slideCount + 1) return;
    const resetTimer = setTimeout(() => {
      setIsTransitioning(false);
      setTrackIndex(trackIndex <= 0 ? slideCount : 1);
    }, transitionMs + 80);
    return () => clearTimeout(resetTimer);
  }, [hasMultipleSlides, isDragging, trackIndex, slideCount, transitionMs]);

  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    setIsTransitioning(false);
    if (!hasMultipleSlides) return;
    if (trackIndex <= 0) {
      setTrackIndex(slideCount);
    } else if (trackIndex >= slideCount + 1) {
      setTrackIndex(1);
    }
  };

  const handlePointerDown = (e) => {
    if (!hasMultipleSlides) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('button, [data-no-drag="true"]')) return;

    if (trackIndex <= 0 || trackIndex >= slideCount + 1) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex <= 0 ? slideCount : 1);
    }

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastDx: 0,
      axis: null,
      didDrag: false,
      startTime: Date.now(),
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.axis === null) {
      if (Math.abs(dx) < SWIPE_LOCK_PX && Math.abs(dy) < SWIPE_LOCK_PX) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.1) {
        drag.axis = 'y';
        drag.active = false;
        return;
      }
      drag.axis = 'x';
      drag.didDrag = true;
      setIsTransitioning(false);
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    if (drag.axis === 'x') {
      const containerWidth = containerRef.current?.clientWidth || 360;
      const maxDrag = containerWidth * 0.96;
      const clampedDx = Math.max(-maxDrag, Math.min(maxDrag, dx));
      drag.lastDx = clampedDx;
      setDragOffset(clampedDx);
    }
  };

  const finishDrag = (e) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const wasHorizontal = drag.axis === 'x';
    const finalDx = wasHorizontal ? drag.lastDx : 0;
    const elapsed = Math.max(1, Date.now() - drag.startTime);
    const velocity = Math.abs(finalDx) / elapsed;
    const containerWidth = containerRef.current?.clientWidth || 360;
    const threshold = Math.min(72, containerWidth * 0.16);

    if (wasHorizontal) {
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
      suppressClickUntilRef.current = Date.now() + 300;
      setIsDragging(false);
      setDragOffset(0);
      setIsTransitioning(true);

      if (finalDx < -threshold || (finalDx < -22 && velocity > 0.35)) {
        setTrackIndex((prev) => Math.min(slideCount + 1, prev + 1));
      } else if (finalDx > threshold || (finalDx > 22 && velocity > 0.35)) {
        setTrackIndex((prev) => Math.max(0, prev - 1));
      }
    }

    dragRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastDx: 0,
      axis: null,
      didDrag: false,
      startTime: 0,
    };
  };

  const handleClickCapture = (e) => {
    if (Date.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleKeyDown = (e) => {
    if (!hasMultipleSlides) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return {
    slideCount,
    hasMultipleSlides,
    extendedSlides,
    activeIndex,
    activeTrackIdx: !hasMultipleSlides ? 0 : trackIndex,
    goNext,
    goPrev,
    goToSlide,
    regionProps: {
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => setIsPaused(false),
      onFocusCapture: () => setIsPaused(true),
      onBlurCapture: () => setIsPaused(false),
      onKeyDown: handleKeyDown,
    },
    containerProps: {
      ref: containerRef,
      'data-active-slide': activeIndex,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onClickCapture: handleClickCapture,
      onDragStart: (e) => e.preventDefault(),
    },
    trackProps: {
      ref: trackRef,
      onTransitionEnd: handleTransitionEnd,
      style: {
        transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
        transition: isTransitioning
          ? `transform ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
          : 'none',
      },
    },
  };
}
