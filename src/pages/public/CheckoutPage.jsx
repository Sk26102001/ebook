import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Smartphone,
  CreditCard,
  Building2,
  Wallet,
  ShieldCheck,
  Lock,
  Loader2,
  CheckCircle2,
  ShoppingBag,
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

const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI (Google Pay / PhonePe / Paytm)',
    gateway: 'Razorpay',
    icon: Smartphone,
    desc: 'Instant simulated UPI approval',
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    gateway: 'Razorpay',
    icon: CreditCard,
    desc: 'Visa, Mastercard, RuPay (Demo)',
  },
  {
    id: 'netbanking',
    label: 'Net Banking',
    gateway: 'Razorpay',
    icon: Building2,
    desc: 'HDFC, ICICI, SBI, Axis (Demo)',
  },
  {
    id: 'wallet',
    label: 'Digital Wallet',
    gateway: 'Stripe',
    icon: Wallet,
    desc: 'Amazon Pay / Paytm Wallet (Demo)',
  },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cartItems,
    subtotal,
    discount,
    appliedCoupon,
    finalAmount,
    clearCart,
  } = useCart();
  const { customerUser, ensureCustomerSessionForCheckout } = useAuth();
  const { placeMockOrder } = useOrders();
  const { incrementBooksSales } = useEbooks();
  const { toast } = useToast();

  const [fullName, setFullName] = useState(customerUser?.name || '');
  const [email, setEmail] = useState(customerUser?.email || '');
  const [mobile, setMobile] = useState(customerUser?.mobile || '');
  const [selectedMethodId, setSelectedMethodId] = useState('upi');
  const [upiId, setUpiId] = useState('aarav@okicici');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isProcessing, setIsProcessing] = useState(false);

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

  const activeMethod = PAYMENT_METHODS.find((m) => m.id === selectedMethodId) || PAYMENT_METHODS[0];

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
        paymentMethod: activeMethod.label,
        paymentGateway: activeMethod.gateway,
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
        <span className="inline-flex self-start sm:self-auto shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
          <Lock className="w-3.5 h-3.5" /> Demo Secure Payment Flow
        </span>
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

          {/* Payment Method Selection */}
          <div className="bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900 mb-1">
              2. Payment Method (Simulated)
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              No real money is charged. Select any demo payment method to simulate checkout.
            </p>

            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                const active = selectedMethodId === method.id;
                return (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethodId(method.id)}
                    className={`rounded-2xl border p-4 cursor-pointer transition-all ${
                      active
                        ? 'border-brand-600 bg-brand-50/30 ring-2 ring-brand-500/10'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            active
                              ? 'bg-brand-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{method.label}</p>
                          <p className="text-xs text-slate-500">{method.desc}</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() => setSelectedMethodId(method.id)}
                        className="accent-brand-600 w-4 h-4"
                      />
                    </div>

                    {active && method.id === 'upi' && (
                      <div className="mt-4 pt-3 border-t border-slate-200/70">
                        <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                          Demo UPI ID
                        </label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full sm:w-72 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                        />
                      </div>
                    )}

                    {active && method.id === 'card' && (
                      <div className="mt-4 pt-3 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-3">
                          <input
                            type="text"
                            readOnly
                            value="4242 •••• •••• 4242 (Demo Test Card)"
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
                          />
                        </div>
                        <input
                          type="text"
                          readOnly
                          value="12 / 29"
                          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
                        />
                        <input
                          type="text"
                          readOnly
                          value="CVV: •••"
                          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
                        />
                      </div>
                    )}

                    {active && method.id === 'netbanking' && (
                      <div className="mt-4 pt-3 border-t border-slate-200/70">
                        <select
                          value={selectedBank}
                          onChange={(e) => setSelectedBank(e.target.value)}
                          className="w-full sm:w-64 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                        >
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>State Bank of India</option>
                          <option>Axis Bank</option>
                        </select>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs sticky top-36 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Order Summary</h2>
            <Link to="/cart" className="text-xs font-bold text-brand-600 hover:underline">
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
            className="w-full py-4 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 disabled:opacity-70 text-white text-sm font-extrabold shadow-lg shadow-rose-500/25 inline-flex items-center justify-center gap-2 transition-all"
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
