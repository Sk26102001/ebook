import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Tag } from 'lucide-react';

const AUTO_SCROLL_PX_PER_SEC = 38;

export default function CategoryScrollerBar({ activeCategories = [] }) {
  const location = useLocation();
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const loopWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  const searchParams = new URLSearchParams(location.search);
  const activeCategoryId = searchParams.get('category') || '';
  const isUnder199Active =
    location.pathname === '/ebooks' && searchParams.get('maxPrice') === '199';
  const isAllPdfsActive =
    location.pathname === '/ebooks' && !activeCategoryId && !isUnder199Active;

  const wrapPosition = (value, loopWidth) => {
    if (loopWidth <= 0) return value;
    let next = value;
    while (next >= loopWidth * 2) next -= loopWidth;
    while (next < loopWidth) next += loopWidth;
    return next;
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el || activeCategories.length === 0) return undefined;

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
    window.addEventListener('resize', measureAndCenter);
    return () => window.removeEventListener('resize', measureAndCenter);
  }, [activeCategories]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || activeCategories.length === 0) return undefined;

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
        const nextPos = wrapPosition(posRef.current + AUTO_SCROLL_PX_PER_SEC * dtSec, loopWidth);
        posRef.current = nextPos;
        el.scrollLeft = nextPos;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [activeCategories.length]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleManualScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const loopWidth = loopWidthRef.current;
    if (Math.abs(el.scrollLeft - posRef.current) > 2) {
      let synced = el.scrollLeft;
      if (loopWidth > 0 && (synced >= loopWidth * 2 || synced < loopWidth * 0.5)) {
        synced = wrapPosition(synced, loopWidth);
        el.scrollLeft = synced;
      }
      posRef.current = synced;
    }
  };

  const pauseTemporarilyAfterTouch = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      isTouchingRef.current = false;
    }, 1500);
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current;
    const el = trackRef.current;
    if (!drag.active || !el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 5) drag.moved = true;
    if (drag.moved) {
      const next = wrapPosition(drag.startScrollLeft - dx, loopWidthRef.current);
      posRef.current = next;
      el.scrollLeft = next;
    }
  };

  const handlePointerEnd = () => {
    dragStateRef.current.active = false;
    setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  return (
    <div className="border-t border-amber-100 bg-white/85">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Category quick scroller"
          className="flex items-center gap-1.5 sm:gap-2 py-2 text-[11px] xl:text-xs font-bold"
        >
          {/* Pinned All PDFs Button */}
          <Link
            to="/ebooks"
            className={`px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap shadow-xs transition-colors shrink-0 ${
              isAllPdfsActive
                ? 'bg-cyan-700 text-white ring-2 ring-cyan-200'
                : 'bg-cyan-600 hover:bg-cyan-700 text-white'
            }`}
          >
            All PDFs
          </Link>

          {/* Continuous Seamless Auto-Scroll Viewport (hover/focus pauses; drag/swipe/wheel controllable) */}
          <div
            className="relative flex-1 min-w-0 overflow-hidden"
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
              handlePointerEnd();
            }}
          >
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-6 bg-gradient-to-r from-[#FFFDF7] to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-6 bg-gradient-to-l from-[#FFFDF7] to-transparent z-10"
              aria-hidden="true"
            />

            <div
              ref={trackRef}
              onScroll={handleManualScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onTouchStart={() => {
                if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
                isTouchingRef.current = true;
              }}
              onTouchEnd={pauseTemporarilyAfterTouch}
              onFocus={() => {
                isHoveredRef.current = true;
              }}
              onBlur={() => {
                isHoveredRef.current = false;
              }}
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
                        tabIndex={copyIdx === 1 ? 0 : -1}
                        onClick={(e) => {
                          if (dragStateRef.current.moved) {
                            e.preventDefault();
                            dragStateRef.current.moved = false;
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors shrink-0 border ${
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
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap border transition-colors shrink-0 ${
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
