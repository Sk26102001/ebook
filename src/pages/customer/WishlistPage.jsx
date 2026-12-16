import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, Check } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useEbooks } from '../../context/EbookContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice } from '../../utils/formatters';

export default function WishlistPage() {
  const navigate = useNavigate();
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { publishedEbooks } = useEbooks();
  const { addToCart, isInCart } = useCart();
  const { toast } = useToast();

  const savedBooks = wishlistIds
    .map((id) => publishedEbooks.find((b) => b.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">My Wishlist</h1>
        <p className="text-sm text-slate-500 mt-1">
          {savedBooks.length} saved {savedBooks.length === 1 ? 'e-book' : 'e-books'} for later reading.
        </p>
      </div>

      {savedBooks.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save e-books you want to read later by clicking the heart icon anywhere on the storefront."
          actionLabel="Explore E-Books"
          onAction={() => navigate('/ebooks')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedBooks.map((book) => {
            const inCart = isInCart(book.id);
            return (
              <div
                key={book.id}
                className="bg-white rounded-2xl border border-yellow-400 p-4 shadow-xs flex flex-col"
              >
                <Link
                  to={`/ebooks/${book.id}`}
                  className="flex items-center gap-3.5 pb-4 border-b border-slate-100"
                >
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-16 aspect-[3/4] object-cover rounded-lg shadow-sm shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-indigoPro-600 uppercase">
                      {book.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-2 mt-0.5 hover:text-brand-600">
                      {book.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">by {book.author}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-base font-extrabold text-slate-900">
                        {formatPrice(book.price)}
                      </span>
                      {book.originalPrice > book.price && (
                        <span className="text-xs text-slate-400 line-through">
                          {formatPrice(book.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>

                <div className="pt-3 flex items-center gap-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => {
                      if (inCart) {
                        navigate('/cart');
                        return;
                      }
                      addToCart(book.id);
                      toast.success(`Added "${book.title}" to cart.`);
                    }}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      inCart
                        ? 'bg-slate-900 text-white'
                        : 'bg-brand-600 hover:bg-brand-700 text-white'
                    }`}
                  >
                    {inCart ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    {inCart ? 'In Cart' : 'Add to Cart'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      removeFromWishlist(book.id);
                      toast.info(`Removed "${book.title}" from wishlist.`);
                    }}
                    className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
