import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Download,
  History,
  FileText,
  Lock,
  CheckCircle2,
  Loader2,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { formatDate, formatDateTime } from '../../utils/formatters';
import { triggerSampleBookDownload } from '../../utils/pdfDownload';

export default function MyDownloadsPage() {
  const navigate = useNavigate();
  const { customerUser } = useAuth();
  const { downloads, recordDownload } = useOrders();
  const { ebooks } = useEbooks();
  const { toast } = useToast();

  const [downloadingId, setDownloadingId] = useState(null);
  const [historyTarget, setHistoryTarget] = useState(null);

  // IMPORTANT: Only mock purchased books belonging to this customer appear here.
  const myDownloads = downloads.filter(
    (d) =>
      d.customerId === customerUser.id ||
      d.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
  );

  const handleDownload = (dl) => {
    if (!dl.accessEnabled) {
      toast.error(
        'Download access for this title has been temporarily disabled by Admin.',
        'Access Restricted'
      );
      return;
    }

    const bookMeta = ebooks.find((b) => b.id === dl.bookId) || {
      title: dl.bookTitle,
      author: 'Editorial Author',
      pages: 240,
      language: 'English',
    };

    setDownloadingId(dl.id);
    setTimeout(() => {
      triggerSampleBookDownload({
        book: bookMeta,
        customerEmail: customerUser.email,
        orderId: dl.orderId,
      });
      recordDownload(dl.id, 'PDF');
      setDownloadingId(null);
      toast.success(
        `Downloaded sample PDF for "${dl.bookTitle}" (Demo Delivery).`,
        'Download Complete'
      );
    }, 650);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Downloads</h1>
          <p className="text-sm text-slate-500 mt-1">
            Only e-books from your completed mock purchases appear here. Download your sample PDFs anytime.
          </p>
        </div>
      </div>

      {myDownloads.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Your digital library is empty"
          description="Purchase any e-book using our simulated checkout to unlock instant downloads here."
          actionLabel="Browse E-Books"
          onAction={() => navigate('/ebooks')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {myDownloads.map((dl) => {
            const book = ebooks.find((b) => b.id === dl.bookId);
            const isBusy = downloadingId === dl.id;
            return (
              <div
                key={dl.id}
                className="bg-white rounded-2xl border border-yellow-400 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <img
                    src={book?.coverImage || dl.coverImage}
                    alt={dl.bookTitle}
                    className="w-16 sm:w-20 aspect-[3/4] object-cover rounded-xl shadow-md shrink-0 bg-slate-900"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        Order {dl.orderId}
                      </span>
                      {dl.accessEnabled ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          <CheckCircle2 className="w-3 h-3" /> Access Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                          <Lock className="w-3 h-3" /> Access Disabled
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 truncate">
                      {book?.title || dl.bookTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Purchased on {formatDate(dl.purchaseDate)} • Downloaded{' '}
                      <strong className="text-slate-700">{dl.downloadCount}</strong>{' '}
                      {dl.downloadCount === 1 ? 'time' : 'times'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-indigoPro-600" />
                      {book?.fileFormat || 'PDF'} • {book?.fileSize || '12 MB'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setHistoryTarget(dl)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
                  >
                    <History className="w-4 h-4" />
                    History
                  </button>

                  <button
                    type="button"
                    disabled={!dl.accessEnabled || isBusy}
                    onClick={() => handleDownload(dl)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                      dl.accessEnabled
                        ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {isBusy ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Preparing PDF...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download PDF
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Download History Modal */}
      <Modal
        isOpen={Boolean(historyTarget)}
        onClose={() => setHistoryTarget(null)}
        title="Download History"
        subtitle={historyTarget?.bookTitle}
      >
        {historyTarget && (
          <div className="space-y-3">
            {historyTarget.history && historyTarget.history.length > 0 ? (
              historyTarget.history.map((entry, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {entry.format} Edition Downloaded
                    </p>
                    <p className="text-slate-500 mt-0.5">{entry.device}</p>
                  </div>
                  <span className="font-semibold text-slate-700">
                    {formatDateTime(entry.downloadedAt)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 text-center py-6">
                No downloads recorded yet for this title. Click "Download PDF" to start!
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
