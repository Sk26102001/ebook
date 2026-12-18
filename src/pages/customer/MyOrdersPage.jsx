import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Download, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import EmptyState from '../../components/common/EmptyState';
import { triggerSampleBookDownload } from '../../utils/pdfDownload';

export default function MyOrdersPage() {
  const navigate = useNavigate();
  const { customerUser } = useAuth();
  const { orders, downloads, recordDownload } = useOrders();
  const { ebooks } = useEbooks();
  const { toast } = useToast();
  const [downloadingKey, setDownloadingKey] = useState(null);

  const myOrders = orders.filter(
    (o) =>
      o.customerId === customerUser.id ||
      o.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
  );

  const orderedItems = myOrders.flatMap((order) =>
    (order.items || []).map((item) => ({
      key: `${order.id}-${item.bookId}`,
      orderId: order.id,
      bookId: item.bookId,
      title: item.title,
    }))
  );

  const handleDownload = (entry) => {
    const dlRecord = downloads.find(
      (d) =>
        d.bookId === entry.bookId &&
        (d.customerId === customerUser.id ||
          d.customerEmail.toLowerCase() === customerUser.email.toLowerCase())
    );

    const bookMeta = ebooks.find((b) => b.id === entry.bookId) || {
      title: entry.title,
      author: 'Editorial Author',
      pages: 240,
      language: 'English',
    };

    setDownloadingKey(entry.key);
    setTimeout(() => {
      triggerSampleBookDownload({
        book: bookMeta,
        customerEmail: customerUser.email,
        orderId: entry.orderId,
      });
      if (dlRecord) {
        recordDownload(dlRecord.id, 'PDF');
      }
      setDownloadingKey(null);
      toast.success(`Downloaded PDF for "${entry.title}".`, 'Download Complete');
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">My Orders</h1>
      </div>

      {orderedItems.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="Once you purchase an e-book, your instant download will appear here."
          actionLabel="Explore E-Books"
          onAction={() => navigate('/ebooks')}
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
          {orderedItems.map((entry) => {
            const isBusy = downloadingKey === entry.key;
            return (
              <div
                key={entry.key}
                className="px-4 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <p className="text-sm sm:text-base font-bold text-slate-900 min-w-0 truncate">
                  {entry.title}
                </p>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleDownload(entry)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 disabled:opacity-70 text-white text-xs sm:text-sm font-extrabold shadow-sm shrink-0 transition-all"
                >
                  {isBusy ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Preparing...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Download
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
