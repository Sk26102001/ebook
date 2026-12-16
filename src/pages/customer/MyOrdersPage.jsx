import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Package, Receipt, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice, formatDate, formatDateTime } from '../../utils/formatters';

export default function MyOrdersPage() {
  const { customerUser } = useAuth();
  const { orders } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const myOrders = orders.filter(
    (o) =>
      o.customerId === customerUser.id ||
      o.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">My Orders</h1>
        <p className="text-sm text-slate-500 mt-1">
          Track all your digital purchases, payment statuses, and invoice breakdowns.
        </p>
      </div>

      {myOrders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="Once you purchase an e-book, your order receipt and instant download access will appear here."
          actionLabel="Explore E-Books"
          onAction={() => (window.location.href = '/ebooks')}
        />
      ) : (
        <div className="bg-white rounded-2xl border border-yellow-400 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5 font-bold">Order ID</th>
                  <th className="px-6 py-3.5 font-bold">Order Date</th>
                  <th className="px-6 py-3.5 font-bold">Purchased E-Books</th>
                  <th className="px-6 py-3.5 font-bold">Amount</th>
                  <th className="px-6 py-3.5 font-bold">Payment Status</th>
                  <th className="px-6 py-3.5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-bold text-slate-900 whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1 max-w-xs">
                        {order.items.map((item) => (
                          <p key={item.bookId} className="text-xs font-semibold text-slate-800 truncate">
                            • {item.title}
                          </p>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-extrabold text-slate-900 whitespace-nowrap">
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Order ${selectedOrder?.id || ''}`}
        subtitle={`Placed on ${formatDateTime(selectedOrder?.createdAt)}`}
        maxWidth="max-w-xl"
        footer={
          <div className="flex items-center gap-3">
            {selectedOrder?.paymentStatus === 'Paid' && (
              <Link
                to="/account/downloads"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                Go to My Downloads
              </Link>
            )}
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              Close
            </button>
          </div>
        }
      >
        {selectedOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <p className="text-slate-500">Transaction ID</p>
                <p className="font-bold text-slate-900 mt-0.5">{selectedOrder.transactionId}</p>
              </div>
              <div>
                <p className="text-slate-500">Payment Method</p>
                <p className="font-bold text-slate-900 mt-0.5">{selectedOrder.paymentMethod}</p>
              </div>
              <div>
                <p className="text-slate-500">Status</p>
                <div className="mt-1">
                  <StatusBadge status={selectedOrder.paymentStatus} />
                </div>
              </div>
              <div>
                <p className="text-slate-500">Customer Email</p>
                <p className="font-semibold text-slate-800 mt-0.5">{selectedOrder.customerEmail}</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                <Receipt className="w-3.5 h-3.5" /> Purchased Products
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                {selectedOrder.items.map((item) => (
                  <div key={item.bookId} className="p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-10 h-13 object-cover rounded shadow-xs shrink-0"
                      />
                      <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900 shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>{formatPrice(selectedOrder.subtotal)}</span>
              </div>
              {selectedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Coupon ({selectedOrder.couponCode})</span>
                  <span>− {formatPrice(selectedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-extrabold text-slate-900 text-base pt-1">
                <span>Total Paid</span>
                <span>{formatPrice(selectedOrder.totalAmount)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
