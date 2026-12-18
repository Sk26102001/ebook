import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Loader2,
  CheckCircle2,
  ShoppingBag,
  Plus,
  Check,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice } from '../../utils/formatters';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cartItems,
    addToCart,
    removeFromCart,
    isInCart,
    subtotal,
    discount,
    appliedCoupon,
    finalAmount,
    clearCart,
  } = useCart();
  const { customerUser, ensureCustomerSessionForCheckout } = useAuth();
  const { placeMockOrder } = useOrders();
  const { publishedEbooks, incrementBooksSales } = useEbooks();
  const { toast } = useToast();

  const [fullName, setFullName] = useState(customerUser?.name || '');
  const [email, setEmail] = useState(customerUser?.email || '');
  const [mobile, setMobile] = useState(customerUser?.mobile || '');
  const [isProcessing, setIsProcessing] = useState(false);

  const [initialCartIds] = useState(() => new Set(cartItems.map((b) => b.id)));

  const recommendedBooks = useMemo(() => {
    const cartCategoryIds = new Set(cartItems.map((b) => b.categoryId));
    const candidates = publishedEbooks.filter((b) => !initialCartIds.has(b.id));
    const sameCategory = candidates.filter((b) => cartCategoryIds.has(b.categoryId));
    const others = candidates.filter((b) => !cartCategoryIds.has(b.categoryId));
    return [...sameCategory, ...others].slice(0, 4);
  }, [publishedEbooks, cartItems, initialCartIds]);

  if (cartItems.length === 0 && !isProcessing) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <SEO
          title="Checkout"
          description="Complete your digital e-book purchase for instant library access."
          canonicalPath="/checkout"
          noIndex
        />
        <EmptyState
          icon={ShoppingBag}
          title="No e-books in your checkout cart"
          description="Add one or more digital e-books to your cart before proceeding to checkout."
          actionLabel="Explore Storefront"
          onAction={() => navigate('/ebooks')}
        />
      </div>
    );
  }

  const handleToggleAddon = (book) => {
    if (isInCart(book.id)) {
      removeFromCart(book.id);
      toast.info(`Removed "${book.title}" from your order.`);
    } else {
      addToCart(book.id);
      toast.success(`Added "${book.title}" to your order.`);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !mobile.trim()) {
      toast.error('Please fill in your full name, email, and mobile number.');
      return;
    }
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const sessionCustomer = ensureCustomerSessionForCheckout({
        name: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
      });

      const { order } = placeMockOrder({
        customer: sessionCustomer,
        items: cartItems,
        subtotal,
        discount,
        couponCode: appliedCoupon?.code || null,
        totalAmount: finalAmount,
        paymentMethod: 'Instant Digital Checkout',
        paymentGateway: 'Razorpay',
      });

      incrementBooksSales(cartItems);
      clearCart();
      try {
        window.sessionStorage.setItem('rv_last_order_id', order.id);
      } catch {
        // Ignore session storage errors
      }
      toast.success(`Payment successful! Order ${order.id} confirmed.`, 'Order Completed');
      navigate('/order-success', { state: { orderId: order.id } });
    }, 1100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEO
        title="Checkout"
        description="Complete your simulated digital e-book purchase for instant library access."
        canonicalPath="/checkout"
        noIndex
      />
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Cart', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div className="mt-4 pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Checkout</h1>
          <p className="text-sm text-slate-500 mt-1">
            Simulated instant digital checkout — your e-books unlock immediately after placing the order.
          </p>
        </div>

      </div>

      <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Customer Details & Payment Methods */}
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Details */}
          <div className="bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900 mb-1">1. Customer Details</h2>
            <p className="text-xs text-slate-500 mb-5">
              Download access and receipt details will be linked to this customer profile.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Recommended Add-On E-Books */}
          {recommendedBooks.length > 0 && (
            <div className="bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  2. Add More Related E-Books
                </h2>
              </div>
              <p className="text-xs text-slate-500 mb-5">
                Select any book below to add it to your order right away.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {recommendedBooks.map((book) => {
                  const selected = isInCart(book.id);
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => handleToggleAddon(book)}
                      aria-pressed={selected}
                      className={`text-left rounded-2xl border p-3 flex items-center gap-3 transition-all ${selected
                          ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/15'
                          : 'border-slate-200 hover:border-yellow-400 bg-white'
                        }`}
                    >
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-14 aspect-[3/4] object-cover rounded-xl shadow-xs shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 truncate">
                          {book.category}
                        </p>
                        <p className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mt-0.5">
                          {book.title}
                        </p>
                        <div className="mt-1.5 flex items-baseline gap-1.5">
                          <span className="text-sm font-extrabold text-slate-900">
                            {formatPrice(book.price)}
                          </span>
                          {book.originalPrice > book.price && (
                            <span className="text-xs text-slate-400 line-through">
                              {formatPrice(book.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${selected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                          }`}
                      >
                        {selected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs sticky top-36 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Order Summary</h2>
            <Link
              to="/cart"
              className="inline-flex items-center px-3 py-1.5 rounded-xl border border-red-600 bg-red-600 text-white hover:bg-red-700 hover:border-red-700 shadow-2xs text-xs font-extrabold transition-all hover:shadow-sm"
            >
              Edit Cart
            </Link>
          </div>

          <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto pr-1">
            {cartItems.map((book) => (
              <div key={book.id} className="py-3 flex items-center gap-3">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-12 h-16 object-cover rounded-lg shadow-xs shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-slate-900 truncate">{book.title}</p>
                  <p className="text-xs text-slate-500">{book.fileFormat} • Instant PDF</p>
                </div>
                <span className="text-sm font-bold text-slate-900 shrink-0">
                  {formatPrice(book.price)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Coupon Discount ({appliedCoupon?.code})</span>
                <span>− {formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Digital Delivery Fee</span>
              <span className="text-emerald-600 font-bold">FREE</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
              <span className="text-base font-extrabold text-slate-900">Final Payable Amount</span>
              <span className="text-2xl font-extrabold text-brand-600">
                {formatPrice(finalAmount)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white text-sm font-extrabold uppercase tracking-wide shadow-lg shadow-red-600/25 inline-flex items-center justify-center gap-2 transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Simulating Payment...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Place Order • {formatPrice(finalAmount)}
              </>
            )}
          </button>

          <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Simulated frontend order — unlocks My Downloads immediately
          </p>
        </div>
      </form>
    </div>
  );
}
