import React, { useState, useMemo } from 'react';
import { DownloadCloud, Calendar } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useEbooks } from '../../context/EbookContext';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatters';

export default function AdminReportsPage() {
  const { ebooks, categories } = useEbooks();
  const { orders, customers, downloads } = useOrders();
  const { toast } = useToast();

  const [dateRange, setDateRange] = useState('6m');
  const [startDate, setStartDate] = useState('2026-06-01');
  const [endDate, setEndDate] = useState('2026-11-30');

  const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid');
  const totalRevenue = paidOrders.reduce((s, o) => s + o.totalAmount, 0);
  const totalBookSales = ebooks.reduce((s, b) => s + (b.sales || 0), 0);
  const totalDownloadEvents = downloads.reduce((s, d) => s + (d.downloadCount || 0), 0);

  const monthlySeries = useMemo(() => {
    const base = [
      { month: 'Jun', revenue: 18400, orders: 46, customers: 85, downloads: 112 },
      { month: 'Jul', revenue: 24900, orders: 64, customers: 120, downloads: 158 },
      { month: 'Aug', revenue: 29200, orders: 78, customers: 164, downloads: 204 },
      { month: 'Sep', revenue: 35800, orders: 95, customers: 218, downloads: 265 },
      { month: 'Oct', revenue: 42100, orders: 112, customers: 274, downloads: 331 },
      {
        month: 'Nov',
        revenue: Math.max(48900, totalRevenue * 12),
        orders: Math.max(134, paidOrders.length * 16),
        customers: Math.max(332, customers.length * 48),
        downloads: Math.max(410, totalDownloadEvents * 24),
      },
    ];
    if (dateRange === '7d') return base.slice(-2);
    if (dateRange === '30d') return base.slice(-3);
    return base;
  }, [dateRange, totalRevenue, paidOrders.length, customers.length, totalDownloadEvents]);

  const categorySalesData = categories.map((cat) => {
    const books = ebooks.filter((b) => b.categoryId === cat.id);
    const sales = books.reduce((s, b) => s + (b.sales || 0), 0);
    const revenue = books.reduce((s, b) => s + (b.sales || 0) * b.price, 0);
    return {
      name: cat.name.split(' & ')[0],
      sales,
      revenue,
    };
  });

  const mostPurchasedBooks = [...ebooks]
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 6);

  const handleExportCsv = () => {
    const rows = [
      ['Book Title', 'Category', 'Price (INR)', 'Units Sold', 'Est. Revenue (INR)'],
      ...mostPurchasedBooks.map((b) => [
        `"${b.title}"`,
        `"${b.category}"`,
        b.price,
        b.sales,
        b.price * (b.sales || 0),
      ]),
    ];
    const csvContent = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `educational-downloadable-ebook-analytics-${dateRange}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported analytics CSV report.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Reports &amp; Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">
            Deep-dive revenue performance, category sales, customer growth, and download telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            {[
              { id: '7d', label: 'Last 7 Days' },
              { id: '30d', label: 'Last 30 Days' },
              { id: '6m', label: 'Last 6 Months' },
              { id: 'all', label: 'All Time' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDateRange(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  dateRange === opt.id
                    ? 'bg-indigoPro-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="text-slate-700 font-semibold focus:outline-none"
            />
            <span className="text-slate-400">–</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="text-slate-700 font-semibold focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            <DownloadCloud className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Live Order Revenue', val: formatPrice(totalRevenue), note: `${paidOrders.length} paid orders` },
          { label: 'Catalog Units Sold', val: totalBookSales.toLocaleString('en-IN'), note: 'Across all categories' },
          { label: 'Active Customers', val: customers.length, note: 'Verified reader base' },
          { label: 'Download Analytics', val: totalDownloadEvents, note: `${downloads.length} active licenses` },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">{kpi.label}</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{kpi.val}</p>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4">Monthly Revenue Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => formatPrice(val)} />
                <Area type="monotone" dataKey="revenue" stroke="#4F46E5" fill="#EEF2FF" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4">Category-Wise Sales</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categorySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="sales" name="Units Sold" fill="#E11D48" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4">
            Customer Growth &amp; Download Activity
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="customers" name="Customers" stroke="#0284C7" strokeWidth={2.5} />
                <Line type="monotone" dataKey="downloads" name="Downloads" stroke="#10B981" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Purchased Books Table */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-extrabold text-slate-900 mb-4">Most Purchased E-Books</h2>
          <div className="divide-y divide-slate-100">
            {mostPurchasedBooks.map((b, idx) => (
              <div key={b.id} className="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{b.title}</p>
                    <p className="text-xs text-slate-500">{b.category}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-extrabold text-slate-900">{b.sales} sold</p>
                  <p className="text-xs text-emerald-600 font-semibold">
                    {formatPrice((b.sales || 0) * b.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
