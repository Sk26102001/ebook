import React, { useState } from 'react';
import { Check, X, Trash2 } from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../../components/common/StarRating';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { formatDate } from '../../utils/formatters';

export default function AdminReviewsPage() {
  const { reviews, updateReviewStatus, deleteReview } = useEbooks();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = reviews.filter((r) =>
    statusFilter === 'all' ? true : r.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Reviews Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Moderate reader reviews before they appear on storefront product pages.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', 'Pending', 'Approved', 'Rejected'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                statusFilter === st
                  ? 'bg-indigoPro-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st === 'all' ? 'All Reviews' : st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-bold">Customer</th>
                <th className="px-5 py-3.5 font-bold">E-Book</th>
                <th className="px-5 py-3.5 font-bold">Rating</th>
                <th className="px-5 py-3.5 font-bold">Review Text</th>
                <th className="px-5 py-3.5 font-bold">Date</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((rev) => (
                <tr key={rev.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-bold text-slate-900 whitespace-nowrap">
                    {rev.customerName}
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-indigoPro-600 max-w-[180px] truncate">
                    {rev.bookTitle}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StarRating rating={rev.rating} size="sm" />
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-600 max-w-sm">
                    {rev.comment}
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                    {formatDate(rev.createdAt)}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={rev.status} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          updateReviewStatus(rev.id, 'Approved');
                          toast.success('Review approved and published on product page.');
                        }}
                        title="Approve review"
                        className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateReviewStatus(rev.id, 'Rejected');
                          toast.info('Review rejected.');
                        }}
                        title="Reject review"
                        className="p-2 rounded-lg text-amber-600 hover:bg-amber-50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(rev)}
                        title="Delete review"
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteReview(deleteTarget.id);
            toast.success('Review deleted.');
          }
        }}
        title="Delete Review?"
        message={`Remove review by "${deleteTarget?.customerName}"?`}
        confirmText="Delete Review"
      />
    </div>
  );
}
