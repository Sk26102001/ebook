import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Shared prev/next arrow buttons and pagination dots for banner sliders.
 */
export default function BannerSliderControls({
  hasMultipleSlides,
  slides,
  activeIndex,
  goPrev,
  goNext,
  goToSlide,
  showArrowsOnMobile = false,
  prevLabel = 'Previous slide',
  nextLabel = 'Next slide',
  tabListLabel = 'Banner slides',
}) {
  if (!hasMultipleSlides) return null;

  const arrowVisibility = showArrowsOnMobile ? 'flex' : 'hidden sm:flex';

  return (
    <>
      <button
        type="button"
        data-no-drag="true"
        onClick={goPrev}
        aria-label={prevLabel}
        className={`${arrowVisibility} absolute left-2.5 sm:left-3 lg:left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-950/40 hover:bg-slate-950/70 border border-white/40 text-white backdrop-blur-xs items-center justify-center transition-all shadow-md`}
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      <button
        type="button"
        data-no-drag="true"
        onClick={goNext}
        aria-label={nextLabel}
        className={`${arrowVisibility} absolute right-2.5 sm:right-3 lg:right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-950/40 hover:bg-slate-950/70 border border-white/40 text-white backdrop-blur-xs items-center justify-center transition-all shadow-md`}
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <div
        role="tablist"
        aria-label={tabListLabel}
        className="absolute bottom-2 sm:bottom-4 inset-x-0 z-20 flex items-center justify-center gap-1.5 pointer-events-none"
      >
        {slides.map((s, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              data-no-drag="true"
              aria-selected={isSelected}
              aria-label={`Go to slide ${idx + 1}: ${s.title || s.badgeTop || 'Slide'}`}
              onClick={() => goToSlide(idx)}
              className="pointer-events-auto p-1 focus:outline-none"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  isSelected
                    ? 'w-7 bg-amber-300 shadow-sm'
                    : 'w-2 bg-white/65 hover:bg-white/95'
                }`}
              />
            </button>
          );
        })}
      </div>
    </>
  );
}
