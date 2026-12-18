import React from 'react';
import StarRating from '../common/StarRating';
import { useContinuousScroller } from '../../hooks/useContinuousScroller';

/**
 * Continuous automatic & manual horizontal card scroller for customer testimonials.
 * Auto-scrolls smoothly on mobile and desktop, pausing on hover, touch, focus, or drag.
 */
export default function TestimonialScroller({ testimonials = [] }) {
  const { viewportProps, scrollerProps } = useContinuousScroller({
    itemCount: testimonials.length,
    speedPxPerSec: 32,
    resumeDelayMs: 1500,
  });

  if (testimonials.length === 0) return null;

  return (
    <div {...viewportProps} className="relative w-full overflow-hidden">
      <div
        {...scrollerProps}
        aria-label="Customer testimonials horizontal scroller"
        className="flex items-stretch overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing py-2"
      >
        {[0, 1, 2].map((copyIdx) => {
          const isPrimary = copyIdx === 1;
          return (
            <div
              key={copyIdx}
              aria-hidden={!isPrimary}
              className="flex items-stretch gap-4 sm:gap-5 shrink-0 pr-4 sm:pr-5"
            >
              {testimonials.map((t) => (
                <div
                  key={`${copyIdx}-${t.id}`}
                  className="w-[82vw] max-w-[330px] sm:w-[340px] lg:w-[385px] shrink-0 rounded-3xl bg-white border border-yellow-400 p-6 shadow-card flex flex-col justify-between"
                >
                  <div>
                    <StarRating rating={t.rating} size="sm" />
                    <p className="text-sm font-medium text-slate-700 mt-3 leading-relaxed italic">
                      &quot;{t.quote}&quot;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-amber-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 text-white text-xs font-extrabold flex items-center justify-center shadow-xs shrink-0">
                      {t.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900 truncate">{t.name}</p>
                      <p className="text-xs font-medium text-slate-500 truncate">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
