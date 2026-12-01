import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  ToggleLeft,
  ToggleRight,
  ExternalLink,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Modal from '../../components/common/Modal';
import { formatPrice, formatDate } from '../../utils/formatters';

const PAGE_SIZE = 7;

export default function AdminEbooksPage() {
  const { ebooks, categories, deleteEbook, toggleEbookStatus } = useEbooks();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [previewBook, setPreviewBook] = useState(null);

  const filtered = useMemo(() => {
    let list = [...ebooks];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      );
    }

    if (catFilter !== 'all') {
      list = list.filter((b) => b.categoryId === catFilter);
    }

    if (statusFilter !== 'all') {
      list = list.filter((b) => b.status === statusFilter);
    }

    switch (sortBy) {
      case 'title':
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'sales':
        list.sort((a, b) => (b.sales || 0) - (a.sales || 0));
        break;
      default:
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [ebooks, search, catFilter, statusFilter, sortBy]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">E-Book Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Create, edit, publish, or unpublish e-books — changes reflect live on the customer storefront.
          </p>
        </div>
        <Link
          to="/admin/ebooks/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold shadow-sm self-start"
        >
          <Plus className="w-4 h-4" />
          Add New E-Book
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search title or author..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigoPro-600"
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => {
            setCatFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="Published">Published</option>
          <option value="Draft">Draft</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white"
        >
          <option value="newest">Sort: Created Date</option>
          <option value="sales">Sort: Most Sales</option>
          <option value="title">Sort: Title A–Z</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-bold">Book Cover &amp; Title</th>
                <th className="px-5 py-3.5 font-bold">Author</th>
                <th className="px-5 py-3.5 font-bold">Category</th>
                <th className="px-5 py-3.5 font-bold">Price</th>
                <th className="px-5 py-3.5 font-bold">Sales</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold">Created Date</th>
                <th className="px-5 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginated.map((book) => (
                <tr key={book.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3 min-w-[220px]">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-10 h-14 object-cover rounded-lg shadow-xs shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate max-w-[200px]">
                          {book.title}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {book.fileFormat} • {book.pages} pages
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">{book.author}</td>
                  <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                    {book.category}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span className="font-bold text-slate-900">{formatPrice(book.price)}</span>
                    {book.originalPrice > book.price && (
                      <span className="block text-[11px] text-slate-400 line-through">
                        {formatPrice(book.originalPrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800 whitespace-nowrap">
                    {book.sales || 0}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <StatusBadge status={book.status} />
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">
                    {formatDate(book.createdAt)}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          toggleEbookStatus(book.id);
                          toast.info(
                            `"${book.title}" is now ${
                              book.status === 'Published' ? 'Draft' : 'Published'
                            }.`
                          );
                        }}
                        title={book.status === 'Published' ? 'Unpublish' : 'Publish'}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-indigoPro-600"
                      >
                        {book.status === 'Published' ? (
                          <ToggleRight className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <ToggleLeft className="w-4 h-4 text-slate-400" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewBook(book)}
                        title="View details"
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <Link
                        to={`/admin/ebooks/${book.id}/edit`}
                        title="Edit e-book"
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-indigoPro-600"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(book)}
                        title="Delete e-book"
                        className="p-2 rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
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

        <div className="px-5 pb-5 border-t border-slate-100">
          <Pagination
            currentPage={page}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      </div>

      {/* Preview Details Modal */}
      <Modal
        isOpen={Boolean(previewBook)}
        onClose={() => setPreviewBook(null)}
        title={previewBook?.title}
        subtitle={`By ${previewBook?.author || ''}`}
      >
        {previewBook && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <img
                src={previewBook.coverImage}
                alt={previewBook.title}
                className="w-24 aspect-[3/4] object-cover rounded-xl shadow-md shrink-0"
              />
              <div className="space-y-1.5 text-xs">
                <StatusBadge status={previewBook.status} />
                <p className="text-slate-600 pt-1">{previewBook.shortDescription}</p>
                <p className="font-bold text-slate-900 text-sm pt-1">
                  {formatPrice(previewBook.price)}{' '}
                  <span className="text-slate-400 line-through font-normal">
                    {formatPrice(previewBook.originalPrice)}
                  </span>
                </p>
                <p className="text-slate-500">
                  PDF: <code>{previewBook.pdfFileName}</code> ({previewBook.fileSize})
                </p>
              </div>
            </div>
            {previewBook.status === 'Published' && (
              <Link
                to={`/ebooks/${previewBook.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigoPro-600 hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Live Product Page on Storefront
              </Link>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteEbook(deleteTarget.id);
            toast.success(`Deleted "${deleteTarget.title}".`);
          }
        }}
        title="Delete E-Book?"
        message={`This will permanently remove "${deleteTarget?.title}" from the catalog.`}
        confirmText="Delete E-Book"
      />
    </div>
  );
}
