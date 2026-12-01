import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import BrandLogo from './BrandLogo';

export default function Preloader() {
  const { settings } = useOrders();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(52), 180);
    const t2 = setTimeout(() => setProgress(86), 480);
    const t3 = setTimeout(() => setProgress(100), 760);
    const t4 = setTimeout(() => setVisible(false), 960);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="app-preloader"
          role="status"
          aria-label="Loading application"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-gradient-to-br from-cyan-50 via-[#FFFDF7] to-amber-50 flex flex-col items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Playful Ambient Pastel Blobs */}
          <div className="absolute -top-12 -left-12 w-72 h-72 rounded-full bg-cyan-200/35 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-12 w-80 h-80 rounded-full bg-amber-200/40 blur-3xl pointer-events-none" />
          <div className="absolute w-72 h-72 rounded-full bg-rose-200/25 blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex flex-col items-center text-center max-w-sm w-full"
          >
            {/* Animated Brand Logo Emblem */}
            <div className="relative mb-6">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.18, 0.45] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-3.5 rounded-full bg-gradient-to-tr from-cyan-300/45 via-amber-300/45 to-rose-300/45"
              />
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-20 h-20 rounded-full bg-white p-1.5 flex items-center justify-center shadow-xl shadow-cyan-900/10 ring-4 ring-amber-200/70"
              >
                <BrandLogo className="w-full h-full rounded-full" />
              </motion.div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-[11px] font-extrabold tracking-wide mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Kids Coloring &amp; Printable PDFs
            </span>

            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {settings?.siteName || 'Educational Downloadable Ebook'}
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              {settings?.tagline || 'Kids Printable Coloring Books & PDF Editions'}
            </p>

            {/* Progress Bar */}
            <div className="w-60 sm:w-64 mt-6">
              <div className="h-2.5 w-full rounded-full bg-amber-100 border border-amber-200/70 overflow-hidden p-0.5">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-amber-400 to-rose-500"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span>
                  {progress < 50
                    ? 'Sharpening virtual crayons...'
                    : progress < 100
                      ? 'Opening coloring PDF shelves...'
                      : 'Ready to color & explore!'}
                </span>
                <span className="text-cyan-700 font-extrabold">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
