import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  FileText,
  UploadCloud,
  CheckCircle2,
  Edit3,
  Trash2,
  Copy,
  ExternalLink,
  Package,
  IndianRupee,
  Eye,
  EyeOff,
  Save,
  Sparkles,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice, generateId } from '../../utils/formatters';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

function buildInitialBundles(homepageContent) {
  if (Array.isArray(homepageContent?.pdfBundles) && homepageContent.pdfBundles.length > 0) {
    return homepageContent.pdfBundles;
  }
  return [
    {
      id: 'bnd-101',
      title:
        homepageContent?.bundleTitle ||
        'Print, Draw & Color Happy Cartoon Adventures at Home!',
      description:
        homepageContent?.bundleDescription ||
        'Every book on Educational Downloadable Ebook comes in crisp downloadable PDF form — ready for crayons, markers, colored pencils, or tablet drawing apps whenever creative inspiration strikes.',
      badge: 'MEGA BUNDLE',
      price: 599,
      originalPrice: 1096,
      pdfName: homepageContent?.bundlePdfName || '',
      pdfSize: homepageContent?.bundlePdfSize || '',
      pdfUrl: homepageContent?.bundlePdfUrl || '',
      bookIds: homepageContent?.bundleBookIds || [],
      isActive: true,
      isBestseller: true,
      downloads: 0,
      createdAt: new Date().toISOString(),
    },
  ];
}

const EMPTY_FORM = {
  id: '',
  title: '',
  description: '',
  badge: 'BUNDLE DEAL',
  price: 499,
  originalPrice: 899,
  pdfName: '',
  pdfSize: '',
  pdfUrl: '',
  bookIds: [],
  isActive: true,
  isBestseller: true,
};

export default function AdminBundlePdfPage() {
  const { ebooks, homepageContent, updateHomepageContent } = useEbooks();
  const { toast } = useToast();

  const publishedBooks = useMemo(
    () => ebooks.filter((b) => b.status === 'published' || b.status === 'Published'),
    [ebooks]
  );

  const bundles = useMemo(() => buildInitialBundles(homepageContent), [homepageContent]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [bookSearch, setBookSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const persistBundles = (nextBundles) => {
    const primaryActive = nextBundles.find((b) => b.isActive) || nextBundles[0];
    updateHomepageContent({
      ...homepageContent,
      pdfBundles: nextBundles,
      bundleTitle: primaryActive?.title || '',
      bundleDescription: primaryActive?.description || '',
      bundlePdfName: primaryActive?.pdfName || '',
      bundlePdfSize: primaryActive?.pdfSize || '',
      bundlePdfUrl: primaryActive?.pdfUrl || '',
      bundleBookIds: primaryActive?.bookIds || [],
    });
  };

  const filteredBundles = useMemo(() => {
    return bundles.filter((b) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.pdfName || '').toLowerCase().includes(q) ||
        (b.badge || '').toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && b.isActive) ||
        (statusFilter === 'inactive' && !b.isActive);
      return matchesQuery && matchesStatus;
    });
  }, [bundles, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const activeCount = bundles.filter((b) => b.isActive).length;
    const withPdfCount = bundles.filter((b) => Boolean(b.pdfName)).length;
    const avgDiscount =
      bundles.length > 0
        ? Math.round(
            bundles.reduce((acc, b) => {
              if (!b.originalPrice || b.originalPrice <= b.price) return acc;
              return acc + ((b.originalPrice - b.price) / b.originalPrice) * 100;
            }, 0) / bundles.length
          )
        : 0;
    return {
      total: bundles.length,
      activeCount,
      withPdfCount,
      avgDiscount,
    };
  }, [bundles]);

  const filteredPickerBooks = useMemo(() => {
    const q = bookSearch.trim().toLowerCase();
    if (!q) return publishedBooks;
    return publishedBooks.filter((b) => b.title.toLowerCase().includes(q));
  }, [publishedBooks, bookSearch]);

  const selectedBooksTotal = useMemo(() => {
    return publishedBooks
      .filter((b) => form.bookIds.includes(b.id))
      .reduce((sum, b) => sum + Number(b.price || 0), 0);
  }, [publishedBooks, form.bookIds]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      id: generateId('bnd'),
    });
    setBookSearch('');
    setModalOpen(true);
  };

  const openEditModal = (bundle) => {
    setEditingId(bundle.id);
    setForm({
      id: bundle.id,
      title: bundle.title || '',
      description: bundle.description || '',
      badge: bundle.badge || '',
      price: Number(bundle.price || 0),
      originalPrice: Number(bundle.originalPrice || 0),
      pdfName: bundle.pdfName || '',
      pdfSize: bundle.pdfSize || '',
      pdfUrl: bundle.pdfUrl || '',
      bookIds: Array.isArray(bundle.bookIds) ? [...bundle.bookIds] : [],
      isActive: bundle.isActive !== false,
      isBestseller: bundle.isBestseller !== false,
    });
    setBookSearch('');
    setModalOpen(true);
  };

  const handleDuplicate = (bundle) => {
    const copy = {
      ...bundle,
      id: generateId('bnd'),
      title: `${bundle.title} (Copy)`,
      isActive: false,
      downloads: 0,
      createdAt: new Date().toISOString(),
    };
    const next = [copy, ...bundles];
    persistBundles(next);
    toast.success('Bundle duplicated as inactive draft.');
  };

  const handleToggleActive = (bundle) => {
    const next = bundles.map((b) =>
      b.id === bundle.id ? { ...b, isActive: !b.isActive } : b
    );
    persistBundles(next);
    toast.info(
      bundle.isActive
        ? `"${bundle.title}" hidden from storefront.`
        : `"${bundle.title}" published to storefront.`
    );
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const next = bundles.filter((b) => b.id !== deleteTarget.id);
    persistBundles(next);
    toast.success(`Deleted bundle "${deleteTarget.title}".`);
    setDeleteTarget(null);
  };

  const handlePdfUpload = (file) => {
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      toast.error('Please upload a valid PDF file (.pdf).');
      return;
    }

    const sizeLabel =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    if (file.size <= 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) => ({
          ...prev,
          pdfName: file.name,
          pdfSize: sizeLabel,
          pdfUrl: typeof reader.result === 'string' ? reader.result : '',
        }));
        toast.success(`Attached PDF: ${file.name}`);
      };
      reader.readAsDataURL(file);
    } else {
      setForm((prev) => ({
        ...prev,
        pdfName: file.name,
        pdfSize: sizeLabel,
        pdfUrl: '',
      }));
      toast.success(`Attached PDF: ${file.name} (${sizeLabel})`);
    }
  };

  const toggleBookInForm = (bookId) => {
    setForm((prev) => {
      const exists = prev.bookIds.includes(bookId);
      return {
        ...prev,
        bookIds: exists
          ? prev.bookIds.filter((id) => id !== bookId)
          : [...prev.bookIds, bookId],
      };
    });
  };

  const handleSaveBundle = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Bundle title is required.');
      return;
    }
    if (form.bookIds.length === 0 && !form.pdfName) {
      toast.error('Attach a Master Bundle PDF or select at least 1 e-book.');
      return;
    }

    const payload = {
      id: form.id || generateId('bnd'),
      title: form.title.trim(),
      description: form.description.trim(),
      badge: form.badge.trim(),
      price: Math.max(0, Number(form.price) || 0),
      originalPrice: Math.max(0, Number(form.originalPrice) || 0),
      pdfName: form.pdfName,
      pdfSize: form.pdfSize,
      pdfUrl: form.pdfUrl,
      bookIds: form.bookIds,
      isActive: form.isActive,
      isBestseller: form.isBestseller,
      downloads: editingId
        ? bundles.find((b) => b.id === editingId)?.downloads || 0
        : 0,
      createdAt: editingId
        ? bundles.find((b) => b.id === editingId)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    };

    const next = editingId
      ? bundles.map((b) => (b.id === editingId ? payload : b))
      : [payload, ...bundles];

    persistBundles(next);
    setModalOpen(false);
    toast.success(
      editingId
        ? 'Bundle PDF updated successfully!'
        : 'New Bundle PDF created and saved!'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Bundle PDF Management
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Create, edit, price, and publish downloadable PDF bundles and their included e-books.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
          >
            View Storefront <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Bundle PDF
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Total Bundles</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Active on Storefront</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{stats.activeCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Master PDFs Attached</p>
          <p className="text-2xl font-extrabold text-indigo-600 mt-1">{stats.withPdfCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Avg. Bundle Savings</p>
          <p className="text-2xl font-extrabold text-red-600 mt-1">{stats.avgDiscount}%</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by bundle title, PDF filename, or badge..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'active', label: 'Active' },
            { id: 'inactive', label: 'Hidden' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bundles List */}
      {filteredBundles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Package className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No PDF bundles found</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Create your first Bundle PDF pack to group e-books and upload a downloadable master PDF.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
          >
            <Plus className="w-4 h-4" />
            Create Bundle PDF
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredBundles.map((bundle) => {
            const includedBooks = publishedBooks.filter((b) =>
              (bundle.bookIds || []).includes(b.id)
            );
            const discountPct =
              bundle.originalPrice > bundle.price && bundle.originalPrice > 0
                ? Math.round(
                    ((bundle.originalPrice - bundle.price) / bundle.originalPrice) * 100
                  )
                : 0;

            return (
              <div
                key={bundle.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        bundle.isActive
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {bundle.isActive ? 'Active' : 'Hidden'}
                    </span>
                    {bundle.isBestseller !== false && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">
                        Bestseller
                      </span>
                    )}
                    {bundle.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
                        {bundle.badge}
                      </span>
                    )}
                    {discountPct > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        Save {discountPct}%
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display font-bold text-slate-900 text-lg leading-snug">
                      {bundle.title}
                    </h2>
                    {bundle.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {bundle.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                      <FileText className="w-4 h-4 text-red-600 shrink-0" />
                      {bundle.pdfName ? (
                        <span className="text-emerald-700">
                          {bundle.pdfName}{' '}
                          {bundle.pdfSize ? `(${bundle.pdfSize})` : ''}
                        </span>
                      ) : (
                        <span className="text-slate-400">No master PDF attached</span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                      <Package className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>{includedBooks.length} E-Books included</span>
                    </div>

                    <div className="flex items-center gap-1.5 font-bold text-slate-900">
                      <IndianRupee className="w-3.5 h-3.5 text-slate-500" />
                      <span>{formatPrice(bundle.price)}</span>
                      {bundle.originalPrice > bundle.price && (
                        <span className="text-slate-400 line-through font-normal">
                          {formatPrice(bundle.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(bundle)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
                    title={bundle.isActive ? 'Hide from storefront' : 'Publish to storefront'}
                  >
                    {bundle.isActive ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Hide
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Publish
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDuplicate(bundle)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Duplicate
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(bundle)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-xs font-bold text-indigo-700 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(bundle)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Bundle PDF' : 'Create New Bundle PDF'}
        subtitle="Configure bundle pricing, attach a master PDF file, and select included e-books."
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSaveBundle} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Bundle Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Kids Super Coloring & Activity Mega Bundle"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Badge Label
              </label>
              <input
                type="text"
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                placeholder="e.g., MEGA BUNDLE • 45% OFF"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 sm:items-end">
              <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 w-full cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="accent-indigo-600 w-4 h-4"
                />
                <span className="text-xs font-bold text-slate-700">
                  Active on Storefront
                </span>
              </label>
              <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-red-200 bg-red-50/50 w-full cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isBestseller}
                  onChange={(e) => setForm({ ...form, isBestseller: e.target.checked })}
                  className="accent-red-600 w-4 h-4"
                />
                <span className="text-xs font-bold text-red-700">
                  Bestseller Tag
                </span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Bundle Sale Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Original Combined Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Bundle Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe what kids & parents get in this PDF bundle..."
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* PDF Upload */}
          <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-red-600" />
                Master Bundle PDF File (.pdf)
              </span>
              {form.pdfName && (
                <button
                  type="button"
                  onClick={() =>
                    setForm({ ...form, pdfName: '', pdfSize: '', pdfUrl: '' })
                  }
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Remove PDF
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-xs font-semibold text-slate-700 cursor-pointer transition-colors">
                <UploadCloud className="w-4 h-4 text-indigo-600" />
                {form.pdfName ? 'Replace Bundle PDF' : 'Upload Bundle PDF'}
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handlePdfUpload(file);
                    e.target.value = '';
                  }}
                />
              </label>

              {form.pdfName ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {form.pdfName} {form.pdfSize ? `(${form.pdfSize})` : ''}
                </span>
              ) : (
                <span className="text-xs text-slate-500">
                  No PDF uploaded yet.
                </span>
              )}
            </div>
          </div>

          {/* Included E-Books Picker */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">
                Included E-Books ({form.bookIds.length} selected • Value:{' '}
                {formatPrice(selectedBooksTotal)})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      originalPrice: selectedBooksTotal || prev.originalPrice,
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline"
                >
                  <Sparkles className="w-3 h-3" />
                  Sync Original Price
                </button>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, bookIds: [] }))}
                  className="text-[11px] font-bold text-slate-500 hover:text-slate-700"
                >
                  Clear All
                </button>
              </div>
            </div>

            <input
              type="text"
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              placeholder="Filter e-books to include..."
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
              {filteredPickerBooks.map((book) => {
                const checked = form.bookIds.includes(book.id);
                return (
                  <label
                    key={book.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-red-50/70 border-red-200'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleBookInForm(book.id)}
                        className="rounded border-slate-300 text-red-600 focus:ring-red-500"
                      />
                      <span className="text-xs font-medium text-slate-800 truncate">
                        {book.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 shrink-0 ml-2">
                      {formatPrice(book.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm"
            >
              <Save className="w-4 h-4" />
              {editingId ? 'Update Bundle PDF' : 'Create Bundle PDF'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Bundle PDF"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This will remove it from the storefront.`}
        confirmText="Delete Bundle"
      />
    </div>
  );
}
