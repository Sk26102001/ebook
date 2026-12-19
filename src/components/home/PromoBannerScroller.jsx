import React from 'react';
import { Link } from 'react-router-dom';
import kidsDrawingHeroImg from '../../assets/kids-drawing-hero.jpg';
import { useContinuousScroller } from '../../hooks/useContinuousScroller';

function parsePromoVideo(url) {
  const raw = String(url || '').trim();
  if (!raw) return null;

  const ytMatch = raw.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return {
      kind: 'embed',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1&loop=1&playlist=${ytMatch[1]}`,
    };
  }

  const vimeoMatch = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'embed',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1&loop=1`,
    };
  }

  return { kind: 'video', src: raw };
}

/**
 * Continuous automatic & manual horizontal card scroller for Shop By Category.
 * Supports both images and videos managed from the Admin Panel.
 */
export default function PromoBannerScroller({ banners = [], promoGradients = {} }) {
  const { viewportProps, scrollerProps } = useContinuousScroller({
    itemCount: banners.length,
    speedPxPerSec: 34,
    resumeDelayMs: 1500,
  });

  if (banners.length === 0) return null;

  return (
    <div {...viewportProps} className="relative w-full overflow-hidden">
      <div
        {...scrollerProps}
        aria-label="Promotional deals horizontal scroller"
        className="flex items-stretch overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing py-2"
      >
        {[0, 1, 2].map((copyIdx) => {
          const isPrimary = copyIdx === 1;
          return (
            <div
              key={copyIdx}
              aria-hidden={!isPrimary}
              className="flex items-stretch gap-4 sm:gap-6 shrink-0 pr-4 sm:pr-6"
            >
              {banners.map((banner) => {
                const theme = promoGradients[banner.accentColor] || promoGradients.rose;
                return (
                  <Link
                    key={`${copyIdx}-${banner.id}`}
                    to={banner.ctaLink || '/ebooks'}
                    draggable={false}
                    tabIndex={isPrimary ? 0 : -1}
                    className={`w-[82vw] max-w-[330px] sm:w-[340px] lg:w-[385px] shrink-0 group rounded-3xl overflow-hidden bg-white border ${theme.border} shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                  >
                    <div className="relative h-64 sm:h-[264px] overflow-hidden bg-amber-50 shrink-0">
                      {(banner.mediaType === 'video' || (!banner.mediaType && banner.videoUrl)) &&
                      banner.videoUrl ? (
                        (() => {
                          const parsedVideo = parsePromoVideo(banner.videoUrl);
                          if (!parsedVideo) {
                            return (
                              <img
                                src={banner.image || kidsDrawingHeroImg}
                                alt={isPrimary ? banner.title : ''}
                                loading="eager"
                                draggable={false}
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                              />
                            );
                          }
                          return parsedVideo.kind === 'embed' ? (
                            <iframe
                              src={parsedVideo.src}
                              title={banner.title}
                              className="w-full h-full border-0"
                              allow="autoplay; encrypted-media; picture-in-picture"
                              allowFullScreen
                            />
                          ) : (
                            <video
                              src={parsedVideo.src}
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="w-full h-full object-cover object-center"
                            />
                          );
                        })()
                      ) : (
                        <img
                          src={banner.image || kidsDrawingHeroImg}
                          alt={isPrimary ? banner.title : ''}
                          loading="eager"
                          draggable={false}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                        />
                      )}
                      {banner.badgeText && (
                        <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2 pointer-events-none">
                          <span className="inline-block px-2.5 py-1 rounded-full bg-amber-300 text-slate-950 text-[10px] font-extrabold tracking-wide shadow-xs">
                            {banner.badgeText}
                          </span>
                        </div>
                      )}
                    </div>

                    <div
                      className={`flex-1 p-4 sm:p-5 text-white bg-gradient-to-br ${theme.gradient} flex flex-col justify-between`}
                    >
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-white drop-shadow-xs">
                          {banner.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed font-medium">
                          {banner.subtitle}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
