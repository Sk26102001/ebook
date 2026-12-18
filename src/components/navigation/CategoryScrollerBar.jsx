import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Tag } from 'lucide-react';
import { useContinuousScroller } from '../../hooks/useContinuousScroller';

export default function CategoryScrollerBar({ activeCategories = [] }) {
  const location = useLocation();
  const { viewportProps, scrollerProps } = useContinuousScroller({
    itemCount: activeCategories.length,
    speedPxPerSec: 38,
    resumeDelayMs: 1500,
  });

  const searchParams = new URLSearchParams(location.search);
  const activeCategoryId = searchParams.get('category') || '';
  const isUnder199Active =
    location.pathname === '/ebooks' && searchParams.get('maxPrice') === '199';
  const isAllPdfsActive =
    location.pathname === '/ebooks' && !activeCategoryId && !isUnder199Active;

  return (
    <div className="border-t border-yellow-300/70 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Category quick scroller"
          className="flex items-center gap-1.5 sm:gap-2 py-1 text-[11px] xl:text-xs font-bold leading-tight"
        >
          {/* Pinned All PDFs Button */}
          <Link
            to="/ebooks"
            className={`px-2.5 xl:px-3 py-1 rounded-full whitespace-nowrap shadow-xs transition-colors shrink-0 ${
              isAllPdfsActive
                ? 'bg-cyan-700 text-white ring-2 ring-cyan-200'
                : 'bg-cyan-600 hover:bg-cyan-700 text-white'
            }`}
          >
            All PDFs
          </Link>

          {/* Continuous Seamless Auto-Scroll Viewport (hover/focus pauses; drag/swipe/wheel controllable) */}
          <div {...viewportProps} className="relative flex-1 min-w-0 overflow-hidden">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-6 bg-gradient-to-r from-white to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-6 bg-gradient-to-l from-white to-transparent z-10"
              aria-hidden="true"
            />

            <div
              {...scrollerProps}
              className="flex items-center overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing px-2"
            >
              {[0, 1, 2].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx !== 1}
                  className="flex items-center gap-1 sm:gap-1.5 shrink-0 pr-1 sm:pr-1.5"
                >
                  {activeCategories.map((cat) => {
                    const isActive = activeCategoryId === cat.id;
                    return (
                      <Link
                        key={`${copyIdx}-${cat.id}`}
                        to={`/ebooks?category=${cat.id}`}
                        draggable={false}
                        tabIndex={copyIdx === 1 ? 0 : -1}
                        className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-colors shrink-0 border ${
                          isActive
                            ? 'bg-cyan-50 border-cyan-300 text-cyan-800 shadow-2xs'
                            : 'border-transparent text-slate-700 hover:text-cyan-700 hover:bg-cyan-50/90'
                        }`}
                      >
                        {cat.name}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Pinned Under ₹199 Deal Pill */}
          <Link
            to="/ebooks?maxPrice=199"
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 xl:px-3 py-1 rounded-full whitespace-nowrap border transition-colors shrink-0 ${
              isUnder199Active
                ? 'bg-amber-300 border-amber-400 text-slate-950 shadow-2xs'
                : 'bg-amber-100 border-amber-200 text-amber-900 hover:bg-amber-200'
            }`}
          >
            <Tag className="w-3.5 h-3.5 text-amber-700" />
            Under ₹199
          </Link>
        </nav>
      </div>
    </div>
  );
}
