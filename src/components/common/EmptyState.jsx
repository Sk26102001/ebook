import React from 'react';
import { BookOpen } from 'lucide-react';

export default function EmptyState({
  icon: Icon = BookOpen,
  title = 'Nothing found',
  description = 'Try adjusting your filters or explore other categories.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 rounded-3xl border-2 border-dashed border-amber-300 bg-white shadow-xs">
      <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 max-w-md mt-1.5 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-sm font-extrabold transition-all shadow-md"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
