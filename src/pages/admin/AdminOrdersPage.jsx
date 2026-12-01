import React, { useState, useMemo } from 'react';
import { Search, Eye, CheckCircle2, XCircle } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import Pagination from '../../components/common/Pagination';
import { formatPrice, formatDateTime } from '../../utils/formatters';

const STATUS_TABS = [
  { id: 'all', label: 'All Orders' },
  { id: 'Paid', label: 'Successful' },
  { id: 'Pending', label: 'Pending' },
  { id: 'Failed', label: 'Failed' },
  { id: 'Refunded', label: 'Refunded' },
];

const PAGE_SIZE = 8;

export default function AdminOrdersPage() {
  const { orders, downloads, updateOrderStatus, toggleDownloadAccess } = useOrders();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.paymentStatus !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, statusFilter, search]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);
  const orderEntitlements = selectedOrder
    ? downloads.filter((d) => d.orderId === selectedOrder.id)
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Order Management</h1>
        <p className="text-sm text-slate-500 mt-1">
          Inspect mock customer orders, payment statuses, and digital download entitlements.
        </p>
      </div>

      {/* Filter Pills + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStatusFilter(tab.id);
                setPage(1);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === tab.id
                  ? 'bg-indigoPro-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search order ID, name, email..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-bold">Order ID</th>
                <th className="px-5 py-3.5 font-bold">Customer</th>
                <th className="px-5 py-3.5 font-bold">Purchased E-Books</th>
                <th className="px-5 py-3.5 font-bold">Amount</th>
                <th className="px-5 py-3.5 font-bold">Payment Method</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold">Date</th>
                <th className="px-5 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginated.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-bold text-slate-900 whitespace-nowrap">
                    {order.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900">{order.customerName}</p>
                    <p className="text-xs text-slate-500">{order.customerEmail}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="max-w-[200px] space-y-0.5">
                      {order.items.map((item) => (
                        <p key={item.bookId} className="text-xs font-medium text-slate-700 truncate">
                          • {item.title}
                        </p>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 font-extrabold text-slate-900 whitespace-nowrap">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-600 whitespace-nowrap">
                    {order.paymentMethod}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                    {formatDateTime(order.createdAt)}
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderId(order.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Details
                    </button>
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

      {/* Order Details Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrderId(null)}
        title={`Order Details — ${selectedOrder?.id || ''}`}
        subtitle={`Transaction ${selectedOrder?.transactionId || ''}`}
        maxWidth="max-w-2xl"
      >
        {selectedOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <p className="text-slate-500 font-semibold">Customer Details</p>
                <p className="text-sm font-bold text-slate-900 mt-1">
                  {selectedOrder.customerName}
                </p>
                <p className="text-slate-600">{selectedOrder.customerEmail}</p>
                <p className="text-slate-600">{selectedOrder.customerMobile}</p>
              </div>
              <div>
                <p className="text-slate-500 font-semibold">Payment Information</p>
                <p className="text-sm font-bold text-slate-900 mt-1">
                  {selectedOrder.paymentGateway} • {selectedOrder.paymentMethod}
                </p>
                <p className="text-slate-600">Txn ID: {selectedOrder.transactionId}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <StatusBadge status={selectedOrder.paymentStatus} />
                  <select
                    value={selectedOrder.paymentStatus}
                    onChange={(e) => {
                      updateOrderStatus(selectedOrder.id, e.target.value);
                      toast.success(`Order ${selectedOrder.id} updated to ${e.target.value}.`);
                    }}
                    className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                    <option value="Refunded">Refunded</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Order Items ({selectedOrder.items.length})
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                {selectedOrder.items.map((item) => (
                  <div key={item.bookId} className="p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-10 h-13 object-cover rounded shadow-xs"
                      />
                      <span className="text-sm font-bold text-slate-900">{item.title}</span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Download Entitlement Status */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Download Entitlement Status
              </h4>
              {orderEntitlements.length > 0 ? (
                <div className="space-y-2">
                  {orderEntitlements.map((ent) => (
                    <div
                      key={ent.id}
                      className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-900">{ent.bookTitle}</p>
                        <p className="text-slate-500">Downloaded {ent.downloadCount} times</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          toggleDownloadAccess(ent.id);
                          toast.info(
                            `Download access ${ent.accessEnabled ? 'disabled' : 'enabled'} for ${ent.bookTitle}.`
                          );
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold ${
                          ent.accessEnabled
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                        }`}
                      >
                        {ent.accessEnabled ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Enabled
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Disabled
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  No download entitlements granted yet (order status is {selectedOrder.paymentStatus}). Mark status as Paid to unlock entitlements.
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
