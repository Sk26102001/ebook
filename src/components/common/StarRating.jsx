import React from 'react';
import { Star } from 'lucide-react';

export default function StarRating({
  rating = 0,
  size = 'sm',
  interactive = false,
  onChange,
}) {
  const iconClass =
    size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            className={`${
              interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'
            }`}
            aria-label={`${star} star`}
          >
            <Star
              className={`${iconClass} ${
                filled
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
