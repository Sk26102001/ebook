import React, { useState, useMemo } from 'react';
import { Search, Eye, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { formatPrice, formatDate } from '../../utils/formatters';

export default function AdminCustomersPage() {
  const { customers, orders, downloads, toggleCustomerStatus } = useOrders();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  const enrichedCustomers = useMemo(() => {
    return customers.map((c) => {
      const custOrders = orders.filter(
        (o) =>
          o.customerId === c.id ||
          o.customerEmail.toLowerCase() === c.email.toLowerCase()
      );
      const totalSpending = custOrders
        .filter((o) => o.paymentStatus === 'Paid')
        .reduce((sum, o) => sum + o.totalAmount, 0);
      const custDownloads = downloads.filter(
        (d) =>
          d.customerId === c.id ||
          d.customerEmail.toLowerCase() === c.email.toLowerCase()
      );
      const totalDownloadCount = custDownloads.reduce(
        (sum, d) => sum + (d.downloadCount || 0),
        0
      );
      return {
        ...c,
        orders: custOrders,
        totalSpending,
        totalDownloadCount,
        libraryCount: custDownloads.length,
      };
    });
  }, [customers, orders, downloads]);

  const filtered = enrichedCustomers.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      (c.city || '').toLowerCase().includes(q)
    );
  });

  const selectedCustomer = enrichedCustomers.find((c) => c.id === selectedCustomerId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Customer Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            View registered readers, lifetime spending, download counts, and account status.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, city..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-bold">Customer</th>
                <th className="px-5 py-3.5 font-bold">Mobile &amp; City</th>
                <th className="px-5 py-3.5 font-bold">Orders</th>
                <th className="px-5 py-3.5 font-bold">Total Spending</th>

                <th className="px-5 py-3.5 font-bold">Account Status</th>
                <th className="px-5 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigoPro-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {cust.avatarInitials}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{cust.name}</p>
                        <p className="text-xs text-slate-500">{cust.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-600">
                    <p>{cust.mobile}</p>
                    <p className="text-slate-400">{cust.city}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{cust.orders.length}</td>
                  <td className="px-5 py-4 font-extrabold text-slate-900">
                    {formatPrice(cust.totalSpending)}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={cust.status} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomerId(cust.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          toggleCustomerStatus(cust.id);
                          toast.info(
                            `${cust.name} is now ${cust.status === 'Active' ? 'Suspended' : 'Active'
                            }.`
                          );
                        }}
                        title="Toggle account status"
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
                      >
                        {cust.status === 'Active' ? (
                          <ShieldAlert className="w-4 h-4 text-amber-600" />
                        ) : (
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Profile Modal */}
      <Modal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomerId(null)}
        title={selectedCustomer?.name}
        subtitle={`Joined ${formatDate(selectedCustomer?.joinedAt)} • ${selectedCustomer?.city || 'India'}`}
        maxWidth="max-w-xl"
      >
        {selectedCustomer && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div>
                <p className="text-xs text-slate-500">Total Spent</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {formatPrice(selectedCustomer.totalSpending)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Orders</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {selectedCustomer.orders.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Downloads</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {selectedCustomer.totalDownloadCount}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Purchase History
              </h4>
              {selectedCustomer.orders.length > 0 ? (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                  {selectedCustomer.orders.map((ord) => (
                    <div key={ord.id} className="p-3 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{ord.id}</p>
                        <p className="text-slate-500">
                          {ord.items.map((i) => i.title).join(', ')}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-slate-900">{formatPrice(ord.totalAmount)}</p>
                        <StatusBadge status={ord.paymentStatus} className="mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">No orders placed yet.</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
