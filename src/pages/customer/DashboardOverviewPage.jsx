import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Download,
  Heart,
  IndianRupee,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useWishlist } from '../../context/WishlistContext';
import StatusBadge from '../../components/common/StatusBadge';
import { formatPrice, formatDate } from '../../utils/formatters';

export default function DashboardOverviewPage() {
  const { customerUser } = useAuth();
  const { orders, downloads } = useOrders();
  const { wishlistCount } = useWishlist();

  const myOrders = orders.filter(
    (o) =>
      o.customerId === customerUser.id ||
      o.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
  );

  const myDownloads = downloads.filter(
    (d) =>
      d.customerId === customerUser.id ||
      d.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
  );

  const totalDownloadClicks = myDownloads.reduce((sum, d) => sum + (d.downloadCount || 0), 0);
  const totalSpent = myOrders
    .filter((o) => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const stats = [
    {
      label: 'Total Purchases',
      value: myOrders.length,
      icon: Package,
      color: 'bg-indigo-50 text-indigoPro-600',
    },
    {
      label: 'Books in Library',
      value: myDownloads.length,
      icon: BookOpen,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Total Downloads',
      value: totalDownloadClicks,
      icon: Download,
      color: 'bg-rose-50 text-brand-600',
    },
    {
      label: 'Wishlist Saved',
      value: wishlistCount,
      icon: Heart,
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Reader Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Welcome back, {customerUser.name.split(' ')[0]}!
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            You have invested <strong className="text-white">{formatPrice(totalSpent)}</strong> in your digital library across {myDownloads.length} e-books.
          </p>
        </div>
        <Link
          to="/account/downloads"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
        >
          <Download className="w-4 h-4" />
          Open My Downloads
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="bg-white rounded-2xl border border-yellow-400 p-4 sm:p-5 shadow-xs"
            >
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-yellow-400 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">Recent Orders</h2>
          <Link
            to="/account/orders"
            className="text-xs font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {myOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="px-6 py-3 font-bold">Order ID</th>
                  <th className="px-6 py-3 font-bold">Date</th>
                  <th className="px-6 py-3 font-bold">Items</th>
                  <th className="px-6 py-3 font-bold">Amount</th>
                  <th className="px-6 py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myOrders.slice(0, 4).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-bold text-slate-900">{order.id}</td>
                    <td className="px-6 py-3.5 text-slate-600">{formatDate(order.createdAt)}</td>
                    <td className="px-6 py-3.5 text-slate-700">
                      {order.items.map((i) => i.title).join(', ')}
                    </td>
                    <td className="px-6 py-3.5 font-bold text-slate-900">
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className="px-6 py-3.5">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-sm text-slate-500">
            No orders placed yet.{' '}
            <Link to="/ebooks" className="text-brand-600 font-bold hover:underline">
              Explore e-books
            </Link>
          </div>
        )}
      </div>

      {/* Recently Purchased Books */}
      <div className="bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-900">Recently Purchased Books</h2>
          <Link
            to="/account/downloads"
            className="text-xs font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
          >
            Go to Downloads <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {myDownloads.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {myDownloads.slice(0, 3).map((dl) => (
              <div
                key={dl.id}
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-200 bg-slate-50/50"
              >
                <img
                  src={dl.coverImage}
                  alt={dl.bookTitle}
                  className="w-12 h-16 object-cover rounded-lg shadow-xs shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-slate-900 truncate">{dl.bookTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Purchased {formatDate(dl.purchaseDate)}
                  </p>
                  <Link
                    to="/account/downloads"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 mt-1.5 hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Your purchased e-books will appear here.</p>
        )}
      </div>
    </div>
  );
}
