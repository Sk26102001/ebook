import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Check, FileText, Download } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatters';

export default function BookCard({ book, compact = false }) {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const inCart = isInCart(book.id);
  const wishlisted = isInWishlist(book.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCart) {
      navigate('/cart');
      return;
    }
    addToCart(book.id);
    toast.success(`"${book.title}" added to your cart.`, 'Added to Cart');
  };

  const handleDownloadNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCart) {
      addToCart(book.id);
    }
    navigate('/checkout');
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(book.id);
    if (added) {
      toast.success(`Saved "${book.title}" to your wishlist.`, 'Wishlist Updated');
    } else {
      toast.info(`Removed "${book.title}" from wishlist.`, 'Wishlist Updated');
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-2xl sm:rounded-3xl border-2 border-amber-200/80 hover:border-cyan-300 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col overflow-hidden"
    >
      <Link
        to={`/ebooks/${book.id}`}
        className={`relative block bg-gradient-to-br from-sky-50 via-amber-50/60 to-rose-50/70 ${
          compact ? 'p-3 sm:p-3.5' : 'px-2.5 pt-9 pb-7 sm:p-5'
        } flex items-center justify-center overflow-hidden`}
      >
        {book.discountPercent > 0 && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-brand-500 to-orange-500 text-white text-[9px] sm:text-[11px] font-extrabold tracking-wide shadow-sm">
            {book.discountPercent}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 transition-all shadow-xs ${wishlisted
              ? 'bg-rose-50 border-rose-300 text-brand-600'
              : 'bg-white/95 border-amber-200 text-slate-400 hover:text-brand-600 hover:border-rose-300'
            }`}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${wishlisted ? 'fill-brand-600' : ''}`} />
        </button>

        <div className="relative w-24 sm:w-36 aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-book book-spine-effect group-hover:scale-[1.04] transition-transform duration-300 bg-white ring-2 ring-white/80">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>

        {book.isBestSeller && (
          <span className="absolute bottom-1.5 left-2 sm:bottom-2.5 sm:left-3 px-1.5 sm:px-2.5 py-0.5 rounded-full bg-amber-300 text-amber-950 border border-amber-400/80 text-[8px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
            Kids Pick
          </span>
        )}
        <span className="absolute bottom-1.5 right-2 sm:bottom-2.5 sm:right-3 inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-0.5 rounded-full bg-cyan-50/95 border border-cyan-200 text-[8px] sm:text-[10px] font-extrabold text-cyan-800 shadow-xs">
          <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-cyan-600" />
          {book.fileFormat}
        </span>
      </Link>

      <div className="p-2.5 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-1 sm:gap-2 mb-1 sm:mb-1.5">
          <span className="text-[9px] sm:text-[11px] font-extrabold text-cyan-700 uppercase tracking-wide truncate">
            {book.category}
          </span>
          <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-amber-100/90 text-amber-900 text-[9px] sm:text-[11px] font-extrabold shrink-0">
            {book.rating}
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-500 text-amber-500" />
            <span className="hidden sm:inline text-amber-800/75 font-semibold">({book.reviewCount})</span>
          </span>
        </div>

        <Link
          to={`/ebooks/${book.id}`}
          className="font-display font-bold text-slate-900 text-xs sm:text-base leading-snug line-clamp-2 hover:text-brand-600 transition-colors"
        >
          {book.title}
        </Link>
        <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 truncate">by {book.author}</p>

        <div className="mt-auto pt-2.5 sm:pt-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-3">
            <div className="flex items-baseline gap-1 sm:gap-1.5 min-w-0">
              <span className="text-sm sm:text-lg font-extrabold text-slate-900">{formatPrice(book.price)}</span>
              {book.originalPrice > book.price && (
                <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                  {formatPrice(book.originalPrice)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`w-full sm:w-auto sm:ml-auto shrink-0 inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-extrabold transition-all whitespace-nowrap ${
                inCart
                  ? 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs'
                  : 'bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-800'
              }`}
            >
              {inCart ? (
                <>
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  Go to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  Add to Cart
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadNow}
              className="flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 py-2 sm:py-2.5 px-2.5 sm:px-4 rounded-full text-[11px] sm:text-xs font-extrabold transition-all bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white shadow-md shadow-rose-500/20"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Download Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
