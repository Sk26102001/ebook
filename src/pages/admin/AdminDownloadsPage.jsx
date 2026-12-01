import React, { useState } from 'react';
import { History, ToggleLeft, ToggleRight, Eye, Search } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { formatDateTime, formatPrice } from '../../utils/formatters';

export default function AdminDownloadsPage() {
  const { downloads, orders, toggleDownloadAccess } = useOrders();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [historyTarget, setHistoryTarget] = useState(null);
  const [purchaseOrderTarget, setPurchaseOrderTarget] = useState(null);

  const filtered = downloads.filter((d) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      d.customerName.toLowerCase().includes(q) ||
      d.bookTitle.toLowerCase().includes(q) ||
      d.orderId.toLowerCase().includes(q)
    );
  });

  const handleViewPurchase = (orderId) => {
    const ord = orders.find((o) => o.id === orderId);
    setPurchaseOrderTarget(ord || null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Download Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor customer download counts and enable/disable digital entitlement access in real time.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, e-book, order..."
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
                <th className="px-5 py-3.5 font-bold">E-Book</th>
                <th className="px-5 py-3.5 font-bold">Order ID</th>
                <th className="px-5 py-3.5 font-bold">Downloads</th>
                <th className="px-5 py-3.5 font-bold">Last Download</th>
                <th className="px-5 py-3.5 font-bold">Access Status</th>
                <th className="px-5 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((dl) => (
                <tr key={dl.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900">{dl.customerName}</p>
                    <p className="text-xs text-slate-500">{dl.customerEmail}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={dl.coverImage}
                        alt={dl.bookTitle}
                        className="w-8 h-11 object-cover rounded shadow-xs shrink-0"
                      />
                      <span className="font-semibold text-slate-900 max-w-[190px] truncate">
                        {dl.bookTitle}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-semibold text-indigoPro-600 whitespace-nowrap">
                    {dl.orderId}
                  </td>
                  <td className="px-5 py-4 font-extrabold text-slate-900">{dl.downloadCount}</td>
                  <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                    {dl.lastDownloadedAt ? formatDateTime(dl.lastDownloadedAt) : 'Not downloaded yet'}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={dl.accessEnabled ? 'Active' : 'Disabled'} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          toggleDownloadAccess(dl.id);
                          toast.info(
                            `Download access ${
                              dl.accessEnabled ? 'disabled' : 'enabled'
                            } for ${dl.customerName}.`
                          );
                        }}
                        title="Enable / Disable access"
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50"
                      >
                        {dl.accessEnabled ? (
                          <ToggleRight className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <ToggleLeft className="w-4 h-4 text-rose-500" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setHistoryTarget(dl)}
                        title="View download history"
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
                      >
                        <History className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleViewPurchase(dl.orderId)}
                        title="View purchase details"
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* History Modal */}
      <Modal
        isOpen={Boolean(historyTarget)}
        onClose={() => setHistoryTarget(null)}
        title="Download Activity Log"
        subtitle={`${historyTarget?.customerName || ''} — ${historyTarget?.bookTitle || ''}`}
      >
        {historyTarget && (
          <div className="space-y-2.5">
            {historyTarget.history?.length ? (
              historyTarget.history.map((h, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{h.format} Downloaded</p>
                    <p className="text-slate-500">{h.device}</p>
                  </div>
                  <span className="font-semibold text-slate-700">
                    {formatDateTime(h.downloadedAt)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 text-center py-6">No download events logged yet.</p>
            )}
          </div>
        )}
      </Modal>

      {/* Purchase Details Modal */}
      <Modal
        isOpen={Boolean(purchaseOrderTarget)}
        onClose={() => setPurchaseOrderTarget(null)}
        title={`Purchase Details — ${purchaseOrderTarget?.id || ''}`}
        subtitle={`Transaction ${purchaseOrderTarget?.transactionId || ''}`}
      >
        {purchaseOrderTarget && (
          <div className="space-y-3 text-sm">
            <p>
              <strong>Customer:</strong> {purchaseOrderTarget.customerName} (
              {purchaseOrderTarget.customerEmail})
            </p>
            <p>
              <strong>Payment:</strong> {purchaseOrderTarget.paymentMethod} •{' '}
              {formatPrice(purchaseOrderTarget.totalAmount)}
            </p>
            <p>
              <strong>Status:</strong> <StatusBadge status={purchaseOrderTarget.paymentStatus} />
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
