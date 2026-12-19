import React from 'react';
import { Palette, Sparkles } from 'lucide-react';
import kidsDrawingHeroImg from '../../assets/kids-drawing-hero.jpg';
import heroBanner1Img from '../../assets/hero/hero-banner-1.jpg';
import heroBanner2Img from '../../assets/hero/hero-banner-2.jpg';
import heroBanner3Img from '../../assets/hero/hero-banner-3.jpg';
import { useBannerSlider } from '../../hooks/useBannerSlider';
import BannerSliderControls from './BannerSliderControls';

const SHOWCASE_SLIDES = [
  {
    id: 'showcase-drawing',
    image: kidsDrawingHeroImg,
    alt: 'Happy cartoon child coloring and drawing inside an open sketchbook',
    badgeTop: 'Print & Color PDF Books',
    badgeBottom: 'Cartoon Drawing & Crayons',
  },
  {
    id: 'showcase-rainbow-club',
    image: heroBanner1Img,
    alt: 'Three cartoon kids coloring a rainbow picture together with crayons',
    badgeTop: 'Kids Coloring Club',
    badgeBottom: 'Rainbows, Stars & Crayons',
  },
  {
    id: 'showcase-studio',
    image: heroBanner2Img,
    alt: 'Children painting space rockets and smiling planets together',
    badgeTop: 'Little Artist Studio',
    badgeBottom: 'Space Rockets & Painting',
  },
  {
    id: 'showcase-outdoor',
    image: heroBanner3Img,
    alt: 'Children drawing outdoors with woodland animals near a treehouse',
    badgeTop: 'Nature & Story Packs',
    badgeBottom: 'Forest Treehouse & Pals',
  },
];

/**
 * Full-width manual-only slidable showcase banner for the Little Artists section.
 * Strictly user-controlled (finger swipe, pointer drag, arrows, dots) with no auto-advance.
 */
export default function ShowcaseBannerSlider() {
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
    slides: SHOWCASE_SLIDES,
    autoAdvance: false,
  });

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Little artists drawing showcase banner"
      tabIndex={0}
      {...regionProps}
      className="w-full focus:outline-none"
    >
      <div
        {...containerProps}
        className="relative w-full overflow-hidden select-none touch-pan-y bg-amber-50 min-h-[290px] sm:min-h-[400px] lg:min-h-[480px] cursor-grab active:cursor-grabbing flex items-stretch"
      >
        <div
          {...trackProps}
          className="flex items-stretch w-full min-h-[290px] sm:min-h-[400px] lg:min-h-[480px] will-change-transform"
        >
          {extendedSlides.map((slide, idx) => {
            const isActiveSlot = idx === activeTrackIdx;
            return (
              <div
                key={`${slide.id}-slot-${idx}`}
                aria-hidden={!isActiveSlot}
                className="w-full shrink-0 relative overflow-hidden min-h-[290px] sm:min-h-[400px] lg:min-h-[480px]"
              >
                <img
                  src={slide.image}
                  alt={isActiveSlot ? slide.alt : ''}
                  loading="eager"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/40 to-transparent z-[1]" />

                {/* <span className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-amber-200 text-amber-900 text-xs font-extrabold shadow-sm pointer-events-none">
                  <Palette className="w-3.5 h-3.5 text-brand-600" />
                  {slide.badgeTop}
                </span> */}

                <span className="hidden sm:inline-flex absolute bottom-3.5 right-4 z-10 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-600/95 text-white text-xs font-extrabold shadow-sm pointer-events-none">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  {slide.badgeBottom}
                </span>
              </div>
            );
          })}
        </div>

        <BannerSliderControls
          hasMultipleSlides={hasMultipleSlides}
          slides={SHOWCASE_SLIDES}
          activeIndex={activeIndex}
          goPrev={goPrev}
          goNext={goNext}
          goToSlide={goToSlide}
          showArrowsOnMobile
          prevLabel="Previous showcase banner"
          nextLabel="Next showcase banner"
          tabListLabel="Showcase banner slides"
        />
      </div>
    </div>
  );
}
