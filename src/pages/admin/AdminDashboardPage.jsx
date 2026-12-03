import React from 'react';
import { Link } from 'react-router-dom';
import {
  IndianRupee,
  ShoppingBag,
  BookOpen,
  Users,
  Download,
  Clock,
  Plus,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useEbooks } from '../../context/EbookContext';
import { useOrders } from '../../context/OrderContext';
import StatusBadge from '../../components/common/StatusBadge';
import { formatPrice, formatDate } from '../../utils/formatters';

const MONTHLY_REVENUE_BASE = [
  { month: 'Jun', revenue: 18400, sales: 46 },
  { month: 'Jul', revenue: 24900, sales: 64 },
  { month: 'Aug', revenue: 29200, sales: 78 },
  { month: 'Sep', revenue: 35800, sales: 95 },
  { month: 'Oct', revenue: 42100, sales: 112 },
];

const PIE_COLORS = ['#4F46E5', '#E11D48', '#10B981', '#F59E0B', '#0284C7', '#9333EA', '#EA580C', '#16A34A'];

export default function AdminDashboardPage() {
  const { ebooks, categories } = useEbooks();
  const { orders, customers, transactions, downloads } = useOrders();

  const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid');
  const pendingOrders = orders.filter((o) => o.paymentStatus === 'Pending');
  const totalRevenue = paidOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const totalDownloads = downloads.reduce((sum, d) => sum + (d.downloadCount || 0), 0);

  const novRevenue = paidOrders
    .filter((o) => new Date(o.createdAt).getMonth() === 10)
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const revenueChartData = [
    ...MONTHLY_REVENUE_BASE,
    { month: 'Nov', revenue: Math.max(46500, novRevenue * 15), sales: Math.max(128, paidOrders.length * 16) },
  ];

  const categoryBreakdown = categories
    .map((cat) => {
      const catBooks = ebooks.filter((b) => b.categoryId === cat.id);
      const totalSales = catBooks.reduce((s, b) => s + (b.sales || 0), 0);
      return { name: cat.name, value: totalSales || 1, books: catBooks.length };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const topSellingBooks = [...ebooks]
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 5);

  const summaryCards = [
    {
      label: 'Total Revenue',
      value: formatPrice(totalRevenue),
      sub: '+18.4% vs last month',
      icon: IndianRupee,
      bg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Total Orders',
      value: orders.length,
      sub: `${paidOrders.length} successful`,
      icon: ShoppingBag,
      bg: 'bg-indigo-50 text-indigoPro-600',
    },
    {
      label: 'Total E-Books',
      value: ebooks.length,
      sub: `${ebooks.filter((b) => b.status === 'Published').length} published live`,
      icon: BookOpen,
      bg: 'bg-rose-50 text-brand-600',
    },
    {
      label: 'Total Customers',
      value: customers.length,
      sub: `${customers.filter((c) => c.status === 'Active').length} active accounts`,
      icon: Users,
      bg: 'bg-sky-50 text-sky-600',
    },
    // {
    //   label: 'Total Downloads',
    //   value: totalDownloads,
    //   sub: `${downloads.length} licensed copies`,
    //   icon: Download,
    //   bg: 'bg-purple-50 text-purple-600',
    // },
    {
      label: 'Pending Orders',
      value: pendingOrders.length,
      sub: 'Awaiting confirmation',
      icon: Clock,
      bg: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Analytics Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time storefront metrics, sales trends, and fulfillment activity.
          </p>
        </div>
        <Link
          to="/admin/ebooks/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors self-start"
        >
          <Plus className="w-4 h-4" />
          Add New E-Book
        </Link>
      </div>

      {/* 6 Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs"
            >
              <div className={`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-xs font-semibold text-slate-500">{card.label}</p>
              <p className="text-xl font-extrabold text-slate-900 mt-0.5">{card.value}</p>
              <p className="text-[11px] text-slate-400 mt-1">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Analytics Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Revenue Analytics</h2>
              <p className="text-xs text-slate-500">6-month digital store revenue trajectory</p>
            </div>
            <Link
              to="/admin/reports"
              className="text-xs font-bold text-indigoPro-600 hover:underline inline-flex items-center gap-1"
            >
              Full Report <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  formatter={(value) => [formatPrice(value), 'Revenue']}
                  contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#4F46E5"
                  strokeWidth={2.5}
                  fill="url(#revGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Sales Chart */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="mb-4">
            <h2 className="text-base font-extrabold text-slate-900">Monthly Unit Sales</h2>
            <p className="text-xs text-slate-500">Digital editions sold per month</p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }}
                />
                <Bar dataKey="sales" name="Units Sold" fill="#E11D48" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Selling Books + Popular Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-slate-900">Top-Selling E-Books</h2>
            <Link to="/admin/ebooks" className="text-xs font-bold text-indigoPro-600 hover:underline">
              Manage Catalog
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {topSellingBooks.map((book) => (
              <div key={book.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-10 h-13 object-cover rounded shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{book.title}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {book.author} • {book.category}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-extrabold text-slate-900">{book.sales} sales</p>
                  <p className="text-xs text-emerald-600 font-semibold">{formatPrice(book.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Categories */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-slate-900">Popular Categories</h2>
            <Link to="/admin/categories" className="text-xs font-bold text-indigoPro-600 hover:underline">
              Manage
            </Link>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {categoryBreakdown.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {categoryBreakdown.slice(0, 4).map((cat, idx) => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  />
                  {cat.name}
                </span>
                <span className="font-bold text-slate-900">{cat.value} sales</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders, Recent Customers & Latest Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-bold text-indigoPro-600 hover:underline">
              All Orders
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3 font-bold">Order</th>
                  <th className="px-5 py-3 font-bold">Customer</th>
                  <th className="px-5 py-3 font-bold">Amount</th>
                  <th className="px-5 py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-bold text-slate-900">{order.id}</td>
                    <td className="px-5 py-3 text-slate-700">{order.customerName}</td>
                    <td className="px-5 py-3 font-bold text-slate-900">
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-5 space-y-6">
          {/* Recent Customers */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-extrabold text-slate-900">Recent Customers</h2>
              <Link to="/admin/customers" className="text-xs font-bold text-indigoPro-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {customers.slice(0, 4).map((cust) => (
                <div key={cust.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {cust.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{cust.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{cust.email}</p>
                    </div>
                  </div>
                  <StatusBadge status={cust.status} />
                </div>
              ))}
            </div>
          </div>

          {/* Latest Transactions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-extrabold text-slate-900">Latest Transactions</h2>
              <Link to="/admin/transactions" className="text-xs font-bold text-indigoPro-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-2.5">
              {transactions.slice(0, 4).map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between text-xs py-1.5 border-b last:border-b-0 border-slate-100"
                >
                  <div>
                    <p className="font-bold text-slate-900">{txn.id}</p>
                    <p className="text-slate-500">
                      {txn.gateway} • {formatDate(txn.date)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">{formatPrice(txn.amount)}</p>
                    <span className="text-[11px] font-semibold text-emerald-600">{txn.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
