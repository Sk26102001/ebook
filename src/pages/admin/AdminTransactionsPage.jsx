import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import StatusBadge from '../../components/common/StatusBadge';
import Pagination from '../../components/common/Pagination';
import { formatPrice, formatDateTime } from '../../utils/formatters';

const PAGE_SIZE = 8;

export default function AdminTransactionsPage() {
  const { transactions } = useOrders();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.id.toLowerCase().includes(q) ||
          t.orderId.toLowerCase().includes(q) ||
          t.customerName.toLowerCase().includes(q) ||
          t.gateway.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [transactions, search, statusFilter]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Transactions</h1>
        <p className="text-sm text-slate-500 mt-1">
          Payment gateway logs across Razorpay, Stripe, UPI, and Card simulations.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search transaction ID, order ID, customer..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
        >
          <option value="all">All Statuses</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
          <option value="Refunded">Refunded</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-bold">Transaction ID</th>
                <th className="px-5 py-3.5 font-bold">Order ID</th>
                <th className="px-5 py-3.5 font-bold">Customer</th>
                <th className="px-5 py-3.5 font-bold">Payment Gateway</th>
                <th className="px-5 py-3.5 font-bold">Amount</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold">Transaction Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginated.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-bold text-slate-900 whitespace-nowrap">{txn.id}</td>
                  <td className="px-5 py-4 font-semibold text-indigoPro-600 whitespace-nowrap">
                    {txn.orderId}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900">{txn.customerName}</p>
                    <p className="text-xs text-slate-500">{txn.customerEmail}</p>
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                    {txn.gateway} ({txn.method})
                  </td>
                  <td className="px-5 py-4 font-extrabold text-slate-900 whitespace-nowrap">
                    {formatPrice(txn.amount)}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={txn.status} />
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                    {formatDateTime(txn.date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 pb-5 border-t border-slate-100">
          <Pagination
            currentPage={page}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
