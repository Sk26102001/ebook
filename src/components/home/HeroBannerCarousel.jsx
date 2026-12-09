import React from 'react';
import { Link } from 'react-router-dom';
import { useBannerSlider } from '../../hooks/useBannerSlider';
import BannerSliderControls from './BannerSliderControls';

const DEFAULT_HERO_THEMES = {
  crimson: 'from-rose-500 via-pink-500 to-amber-400',
  indigo: 'from-cyan-500 via-sky-500 to-indigo-500',
  emerald: 'from-emerald-400 via-teal-500 to-cyan-500',
};

/**
 * Continuous finger-slidable & pointer-draggable hero banner carousel.
 * Renders cloned edge slides so sliding left/right or wrapping never exposes a background color gap.
 */
export default function HeroBannerCarousel({ slides = [], heroThemes = DEFAULT_HERO_THEMES }) {
  const {
    hasMultipleSlides,
    extendedSlides,
    activeIndex,
    activeTrackIdx,
    goNext,
    goPrev,
    goToSlide,
    regionProps,
    containerProps,
    trackProps,
  } = useBannerSlider({
    slides,
    autoAdvance: true,
    autoAdvanceMs: 5500,
  });

  const currentSlide = slides[activeIndex] || slides[0];
  if (!currentSlide) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured promotions banner"
      {...regionProps}
      className="px-4 pt-4 sm:px-0 sm:pt-0"
    >
      <div
        {...containerProps}
        className={`relative overflow-hidden select-none touch-pan-y rounded-3xl sm:rounded-none border-2 border-amber-200/80 sm:border-0 shadow-card sm:shadow-none text-white min-h-[235px] sm:min-h-[490px] lg:min-h-[540px] ${
          currentSlide.bannerImage
            ? 'bg-transparent'
            : `bg-gradient-to-br ${heroThemes[currentSlide.theme] || heroThemes.crimson}`
        } ${hasMultipleSlides ? 'cursor-grab active:cursor-grabbing' : ''} flex items-stretch`}
      >
        <div
          {...trackProps}
          className="flex items-stretch w-full min-h-[235px] sm:min-h-[490px] lg:min-h-[540px] will-change-transform"
        >
          {extendedSlides.map((slide, idx) => {
            const isActiveSlot = idx === activeTrackIdx;

            return (
              <div
                key={`${slide.id}-slot-${idx}`}
                aria-hidden={!isActiveSlot}
                className={`w-full shrink-0 relative flex items-end overflow-hidden min-h-[235px] sm:min-h-[490px] lg:min-h-[540px] ${
                  slide.bannerImage
                    ? 'bg-transparent'
                    : `bg-gradient-to-br ${heroThemes[slide.theme] || heroThemes.crimson}`
                }`}
              >
                {slide.bannerImage && (
                  <img
                    src={slide.bannerImage}
                    alt={isActiveSlot ? slide.title || 'Featured E-Book Banner' : ''}
                    loading="eager"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
                  />
                )}

                {slide.showTextOverlay !== false && slide.subtitle && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 sm:h-1/2 z-[1] bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />
                )}

                <Link
                  to={slide.ctaLink || '/ebooks'}
                  draggable={false}
                  tabIndex={isActiveSlot ? undefined : -1}
                  aria-label={slide.title || 'Promotional Banner'}
                  className="relative z-10 w-full h-full min-h-[235px] sm:min-h-[490px] lg:min-h-[540px] flex items-end"
                >
                  {slide.showTextOverlay !== false && slide.subtitle && (
                    <div className="w-full max-w-4xl mx-auto px-4 pb-8 pt-4 sm:px-14 lg:px-16 sm:pb-12 sm:pt-6 text-center">
                      <p className="text-[11px] sm:text-sm md:text-[15px] text-white/95 font-medium leading-snug sm:leading-relaxed line-clamp-2 drop-shadow-sm">
                        {slide.subtitle}
                      </p>
                    </div>
                  )}
                </Link>
              </div>
            );
          })}
        </div>

        <BannerSliderControls
          hasMultipleSlides={hasMultipleSlides}
          slides={slides}
          activeIndex={activeIndex}
          goPrev={goPrev}
          goNext={goNext}
          goToSlide={goToSlide}
          prevLabel="Previous banner slide"
          nextLabel="Next banner slide"
          tabListLabel="Hero banner slides"
        />
      </div>
    </section>
  );
}
