import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Check, FileText, Download } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatters';

export default function BookCard({ book, compact = false, index = 0 }) {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const [isPressed, setIsPressed] = useState(false);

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
      initial={{ opacity: 0, y: 16, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      whileHover={{ y: -5, scale: 1.01, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1], delay: 0 } }}
      whileTap={{ scale: 0.99, transition: { duration: 0.12, delay: 0 } }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: (index % 5) * 0.06 }}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      onTouchCancel={() => setIsPressed(false)}
      className={`group bg-white rounded-2xl border transition-[border-color,box-shadow] duration-150 will-change-transform flex flex-col overflow-hidden active:border-red-500 active:ring-2 active:ring-red-500/40 active:shadow-[0_14px_30px_-6px_rgba(239,68,68,0.45)] ${
        isPressed
          ? 'border-red-500 ring-2 ring-red-500/40 shadow-[0_14px_30px_-6px_rgba(239,68,68,0.45)]'
          : 'border-yellow-400 hover:border-yellow-500 shadow-card hover:shadow-card-hover'
      }`}
    >
      <Link
        to={`/ebooks/${book.id}`}
        className={`relative block w-full ${compact ? 'aspect-[4/4.5]' : 'aspect-[3/4] lg:aspect-square'
          } bg-white overflow-hidden shrink-0`}
      >
        {/* {book.discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-brand-500 to-orange-500 text-white text-[9px] sm:text-[11px] font-extrabold tracking-wide shadow-sm">
            {book.discountPercent}% OFF
          </span>
        )} */}

        {/* <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 transition-all shadow-sm ${wishlisted
            ? 'bg-rose-50 border-rose-300 text-brand-600'
            : 'bg-white/95 border-amber-200 text-slate-400 hover:text-brand-600 hover:border-rose-300'
            }`}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${wishlisted ? 'fill-brand-600' : ''}`} />
        </button> */}

        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      <div className="p-2.5 sm:p-3.5 lg:p-3 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-1 sm:gap-2 mb-1">
          <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wide">
            Ebook
          </span>
          <span className="inline-flex items-center gap-0.5 sm:gap-1 text-black text-[10px] sm:text-[11px] font-extrabold shrink-0">
            {book.rating}
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400" />
            <span className="hidden sm:inline text-black font-semibold">({book.reviewCount})</span>
          </span>
        </div>

        <Link
          to={`/ebooks/${book.id}`}
          className="font-display font-bold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2 hover:text-brand-600 transition-colors"
        >
          {book.title}
        </Link>
        {/* <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 truncate">by {book.author}</p> */}

        <div className="mt-auto pt-2 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-none">{formatPrice(book.price)}</span>
              {book.originalPrice > book.price && (
                <span className="text-xs sm:text-sm text-slate-400 line-through">
                  {formatPrice(book.originalPrice)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`w-full sm:w-auto sm:ml-auto shrink-0 inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 py-1.5 lg:py-1 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wide transition-all whitespace-nowrap ${inCart
                ? 'bg-blue-700 hover:bg-blue-800 text-white shadow-xs'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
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

          <div className="pt-0.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadNow}
              className="flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 py-2 px-2 sm:px-3 rounded-full text-[10px] sm:text-xs font-extrabold uppercase sm:tracking-wide whitespace-nowrap transition-all bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/20"
            >
              <Download className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              Download Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
