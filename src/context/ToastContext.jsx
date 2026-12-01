import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const ToastContext = createContext(null);

const TOAST_STYLES = {
  success: {
    icon: CheckCircle2,
    border: 'border-emerald-200',
    bg: 'bg-white',
    iconColor: 'text-emerald-600',
    accent: 'bg-emerald-500',
  },
  error: {
    icon: AlertCircle,
    border: 'border-rose-200',
    bg: 'bg-white',
    iconColor: 'text-rose-600',
    accent: 'bg-rose-500',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-amber-200',
    bg: 'bg-white',
    iconColor: 'text-amber-600',
    accent: 'bg-amber-500',
  },
  info: {
    icon: Info,
    border: 'border-indigo-200',
    bg: 'bg-white',
    iconColor: 'text-indigo-600',
    accent: 'bg-indigo-500',
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, message, type = 'success', duration = 3500 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-4), { id, title, message, type }]);
      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  const toast = {
    success: (message, title = 'Success') => showToast({ title, message, type: 'success' }),
    error: (message, title = 'Error') => showToast({ title, message, type: 'error' }),
    warning: (message, title = 'Notice') => showToast({ title, message, type: 'warning' }),
    info: (message, title = 'Info') => showToast({ title, message, type: 'info' }),
  };

  return (
    <ToastContext.Provider value={{ toast, showToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2.5 w-full max-w-sm px-4 sm:px-0 pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((item) => {
            const style = TOAST_STYLES[item.type] || TOAST_STYLES.info;
            const Icon = style.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`pointer-events-auto relative overflow-hidden rounded-xl border ${style.border} ${style.bg} shadow-xl p-3.5 pr-9 flex items-start gap-3`}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${style.accent}`} />
                <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${style.iconColor}`} />
                <div className="min-w-0 flex-1">
                  {item.title && (
                    <p className="text-sm font-semibold text-slate-900 leading-tight">{item.title}</p>
                  )}
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.message}</p>
                </div>
                <button
                  onClick={() => dismissToast(item.id)}
                  className="absolute top-2.5 right-2.5 text-slate-400 hover:text-slate-700 rounded-md p-1 transition-colors"
                  aria-label="Close notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
