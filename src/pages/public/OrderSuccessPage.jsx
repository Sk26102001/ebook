import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ShoppingBag,
  Receipt,
  Sparkles,
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import SEO from '../../components/common/SEO';
import { formatPrice, formatDateTime } from '../../utils/formatters';

export default function OrderSuccessPage() {
  const location = useLocation();
  const { orders } = useOrders();

  let orderId = location.state?.orderId;
  if (!orderId) {
    try {
      orderId = window.sessionStorage.getItem('rv_last_order_id');
    } catch {
      orderId = null;
    }
  }

  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <SEO
          title="Order Confirmed"
          description="Your digital e-book purchase is confirmed and ready to download."
          canonicalPath="/order-success"
          noIndex
        />
        <h1 className="text-2xl font-extrabold text-slate-900">Order Confirmed!</h1>
        <p className="text-slate-600 mt-2">Head to your downloads library to access your books.</p>
        <Link
          to="/account/downloads"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold text-sm"
        >
          Access My Downloads
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <SEO
        title={`Order Confirmed (${order.id})`}
        description="Your digital e-book purchase is confirmed and ready to download."
        canonicalPath="/order-success"
        noIndex
      />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-3xl border-2 border-amber-200/80 shadow-card overflow-hidden"
      >
        {/* Celebration Banner */}
        <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white p-8 sm:p-10 text-center relative overflow-hidden">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.1 }}
            className="w-20 h-20 rounded-full bg-white/20 border-2 border-amber-200 flex items-center justify-center mx-auto mb-5 shadow-md"
          >
            <CheckCircle2 className="w-11 h-11 text-white" />
          </motion.div>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            Ready to Print &amp; Color!
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Thank You for Your Purchase!</h1>
          <p className="text-cyan-50 text-sm mt-2 font-medium">
            Your printable coloring &amp; story PDF e-books are unlocked and waiting in My Downloads.
          </p>
        </div>

        {/* Order Metadata */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
            <div>
              <p className="text-slate-500 font-semibold">Order ID</p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">{order.id}</p>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Transaction ID</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{order.transactionId}</p>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Payment Status</p>
              <span className="inline-flex items-center gap-1 mt-0.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                {order.paymentStatus} (Simulated)
              </span>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Total Paid</p>
              <p className="text-base font-extrabold text-brand-600 mt-0.5">
                {formatPrice(order.totalAmount)}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-slate-400" />
              Customer: <strong className="text-slate-800">{order.customerName}</strong> ({order.customerEmail})
            </span>
            <span>{formatDateTime(order.createdAt)}</span>
          </div>

          {/* Purchased E-Books */}
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3">
              Purchased E-Books ({order.items.length})
            </h2>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {order.items.map((item) => (
                <div
                  key={item.bookId}
                  className="p-4 flex items-center justify-between gap-4 bg-white"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-12 h-16 object-cover rounded-lg shadow-xs shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                      <p className="text-xs text-emerald-600 font-semibold mt-0.5">
                        ✓ Ready for instant PDF download
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-slate-900 shrink-0">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              to="/account/downloads"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-lg shadow-brand-600/20 transition-colors"
            >
              <Download className="w-4 h-4" />
              Access My Downloads
            </Link>
            <Link
              to="/ebooks"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
