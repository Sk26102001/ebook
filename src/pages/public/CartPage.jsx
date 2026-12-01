import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Tag,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { formatPrice } from '../../utils/formatters';

export default function CartPage() {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    subtotal,
    originalTotal,
    itemSavings,
    appliedCoupon,
    discount,
    finalAmount,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const { coupons } = useOrders();
  const { toast } = useToast();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [removeTarget, setRemoveTarget] = useState(null);

  const activeCoupons = coupons.filter((c) => c.isActive);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    const result = applyCoupon(couponInput);
    if (result.valid) {
      toast.success(
        `Coupon ${result.coupon.code} applied! You saved ${formatPrice(result.discountAmount)}.`
      );
      setCouponInput('');
    } else {
      setCouponError(result.error);
      toast.error(result.error);
    }
  };

  const handleQuickApply = (code) => {
    setCouponError('');
    const result = applyCoupon(code);
    if (result.valid) {
      toast.success(`Coupon ${code} applied! Saved ${formatPrice(result.discountAmount)}.`);
    } else {
      setCouponError(result.error);
      toast.warning(result.error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEO
        title="Shopping Cart"
        description="Review your selected digital e-books, apply coupon codes, and proceed to checkout."
        canonicalPath="/cart"
        noIndex
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping Cart' }]} />

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Your Shopping Cart</h1>
          <p className="text-sm text-slate-500 mt-1">
            {cartItems.length} {cartItems.length === 1 ? 'digital e-book' : 'digital e-books'} ready for instant download
          </p>
        </div>
        <Link
          to="/ebooks"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is currently empty"
            description="Explore our curated collection of digital books across Technology, Business, Finance, and Fiction."
            actionLabel="Browse E-Books"
            onAction={() => navigate('/ebooks')}
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-xs"
              >
                <Link
                  to={`/ebooks/${book.id}`}
                  className="w-20 sm:w-24 aspect-[3/4] rounded-xl overflow-hidden shadow-md shrink-0 bg-slate-900"
                >
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigoPro-600">
                        {book.category}
                      </span>
                      <Link
                        to={`/ebooks/${book.id}`}
                        className="block text-base sm:text-lg font-bold text-slate-900 hover:text-brand-600 transition-colors mt-0.5 line-clamp-1"
                      >
                        {book.title}
                      </Link>
                      <p className="text-xs sm:text-sm text-slate-500">by {book.author}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setRemoveTarget(book)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      aria-label={`Remove ${book.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                        {book.fileFormat}
                      </span>
                      <span>{book.pages} pages</span>
                      <span>•</span>
                      <span>{book.fileSize}</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-slate-900">
                        {formatPrice(book.price)}
                      </span>
                      {book.originalPrice > book.price && (
                        <span className="text-xs text-slate-400 line-through">
                          {formatPrice(book.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary + Coupon Box */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-36">
            {/* Coupon Box */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-4 h-4 text-brand-600" />
                <h3 className="text-sm font-extrabold text-slate-900">Apply Coupon Code</h3>
              </div>

              {appliedCoupon ? (
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold">{appliedCoupon.code} Applied</p>
                      <p className="text-[11px] truncate">
                        Saving {formatPrice(discount)} on this order
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      toast.info('Coupon removed.');
                    }}
                    className="p-1 rounded-lg hover:bg-emerald-100 text-emerald-700"
                    aria-label="Remove coupon"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter code (e.g. READ20)"
                      className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold uppercase placeholder:normal-case focus:outline-none focus:border-brand-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold transition-colors shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-xs text-rose-600 font-medium">{couponError}</p>}
                </form>
              )}

              {activeCoupons.length > 0 && !appliedCoupon && (
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Available Offers (Click to apply)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCoupons.map((cpn) => (
                      <button
                        key={cpn.id}
                        type="button"
                        onClick={() => handleQuickApply(cpn.code)}
                        title={cpn.description}
                        className="px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 border border-brand-200/70 text-brand-700 text-[11px] font-bold transition-colors"
                      >
                        {cpn.code}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Summary Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">Order Summary</h3>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Original Price ({cartItems.length} items)</span>
                  <span>{formatPrice(originalTotal)}</span>
                </div>
                {itemSavings > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Storefront Discount</span>
                    <span>− {formatPrice(itemSavings)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-700 font-semibold">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span>− {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Digital Delivery</span>
                  <span className="text-emerald-600 font-bold">FREE</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-base font-extrabold text-slate-900">Final Amount</span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    {formatPrice(finalAmount)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-sm font-extrabold shadow-lg shadow-rose-500/25 inline-flex items-center justify-center gap-2 transition-all"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Instant access to PDFs in My Downloads after payment
              </p>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        onConfirm={() => {
          if (removeTarget) {
            removeFromCart(removeTarget.id);
            toast.info(`Removed "${removeTarget.title}" from cart.`);
          }
        }}
        title="Remove E-Book from Cart?"
        message={`Are you sure you want to remove "${removeTarget?.title}" from your cart?`}
        confirmText="Remove"
      />
    </div>
  );
}
