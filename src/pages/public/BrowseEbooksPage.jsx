import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SlidersHorizontal,
  Search,
  X,
  RotateCcw,
  Star,
  BookOpen,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useMobileDrawer } from '../../hooks/useMobileDrawer';
import BookCard from '../../components/ebooks/BookCard';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';

const PAGE_SIZE = 12;

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-199', label: 'Under ₹199', min: 0, max: 199 },
  { id: '200-399', label: '₹200 – ₹399', min: 200, max: 399 },
  { id: '400-599', label: '₹400 – ₹599', min: 400, max: 599 },
  { id: '600-plus', label: '₹600 & Above', min: 600, max: Infinity },
];

export default function BrowseEbooksPage() {
  const { publishedEbooks, activeCategories } = useEbooks();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialMaxPrice = searchParams.get('maxPrice') || '';
  const initialSort = searchParams.get('sort') || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [priceRangeId, setPriceRangeId] = useState(
    initialMaxPrice === '199' ? 'under-199' : 'all'
  );
  const [customMaxPrice, setCustomMaxPrice] = useState(initialMaxPrice);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState(initialSort);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useMobileDrawer(mobileDrawerOpen, () => setMobileDrawerOpen(false));

  // Sync URL query params when navigated from Navbar category strip or Hero deals
  useEffect(() => {
    const urlCat = searchParams.get('category') || 'all';
    const urlQuery = searchParams.get('q') || '';
    const urlMax = searchParams.get('maxPrice') || '';
    const urlSort = searchParams.get('sort') || 'featured';

    setSelectedCategory(urlCat);
    setSelectedSubcategory('all');
    setSearchQuery(urlQuery);
    setCustomMaxPrice(urlMax);
    if (urlMax === '199') setPriceRangeId('under-199');
    else if (urlMax === '399') setPriceRangeId('all');
    else setPriceRangeId('all');
    setSortBy(urlSort);
    setCurrentPage(1);
  }, [searchParams]);

  const activeCategoryObj = activeCategories.find((c) => c.id === selectedCategory);
  const subcategories = activeCategoryObj?.subcategories || [];

  const filteredBooks = useMemo(() => {
    let result = [...publishedEbooks];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          (b.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter((b) => b.categoryId === selectedCategory);
    }

    if (selectedSubcategory !== 'all') {
      result = result.filter((b) => b.subcategory === selectedSubcategory);
    }

    if (customMaxPrice && !Number.isNaN(Number(customMaxPrice))) {
      result = result.filter((b) => b.price <= Number(customMaxPrice));
    } else if (priceRangeId !== 'all') {
      const range = PRICE_RANGES.find((r) => r.id === priceRangeId);
      if (range) {
        result = result.filter((b) => b.price >= range.min && b.price <= range.max);
      }
    }

    if (minRating > 0) {
      result = result.filter((b) => b.rating >= minRating);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'bestselling':
      case 'popular':
        result.sort((a, b) => (b.sales || 0) - (a.sales || 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        result.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return result;
  }, [
    publishedEbooks,
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    priceRangeId,
    customMaxPrice,
    minRating,
    sortBy,
  ]);

  const paginatedBooks = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredBooks.slice(start, start + PAGE_SIZE);
  }, [filteredBooks, currentPage]);

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSearchQuery('');
    setPriceRangeId('all');
    setCustomMaxPrice('');
    setMinRating(0);
    setSortBy('featured');
    setCurrentPage(1);
    setSearchParams({});
  };

  const FilterPanelContent = () => (
    <div className="space-y-6">
      {/* Search inside filters */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
          Search Catalog
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Title, author, keyword..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
          Category
        </label>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSubcategory('all');
              setCurrentPage(1);
            }}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-brand-600 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Categories ({publishedEbooks.length})
          </button>
          {activeCategories.map((cat) => {
            const count = publishedEbooks.filter((b) => b.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedSubcategory('all');
                  setCurrentPage(1);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span className="opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subcategory Filter */}
      {subcategories.length > 0 && (
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
            Subcategory
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedSubcategory('all');
                setCurrentPage(1);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                selectedSubcategory === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              All
            </button>
            {subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSelectedSubcategory(sub);
                  setCurrentPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  selectedSubcategory === sub
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Filter */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
          Price Range
        </label>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs font-medium text-slate-700"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRangeId === range.id && !customMaxPrice}
                onChange={() => {
                  setCustomMaxPrice('');
                  setPriceRangeId(range.id);
                  setCurrentPage(1);
                }}
                className="accent-brand-600"
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
          Minimum Rating
        </label>
        <div className="space-y-1.5">
          {[0, 4.5, 4.0, 3.0].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setMinRating(val);
                setCurrentPage(1);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                minRating === val
                  ? 'border-brand-600 bg-brand-50 text-brand-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {val === 0 ? (
                <span>Any Rating</span>
              ) : (
                <span className="inline-flex items-center gap-1">
                  {val} <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> &amp; up
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={resetAllFilters}
        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEO
        title={
          activeCategoryObj
            ? `${activeCategoryObj.name} E-Books — Digital Catalog`
            : 'Explore All Digital E-Books — Catalog'
        }
        description={
          activeCategoryObj
            ? activeCategoryObj.description
            : 'Browse curated PDF and EPUB digital e-books across Technology, Business, Finance, Self-Growth, Design & Competitive Exams.'
        }
        keywords={
          activeCategoryObj
            ? `${activeCategoryObj.name} ebooks, pdf download, ${activeCategoryObj.subcategories?.join(', ') || ''}`
            : 'browse digital ebooks, pdf ebooks catalog, online bookstore'
        }
        canonicalPath={
          activeCategoryObj
            ? `/ebooks?category=${encodeURIComponent(activeCategoryObj.id)}`
            : '/ebooks'
        }
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: activeCategoryObj ? activeCategoryObj.name : 'Explore Digital E-Books',
          description: activeCategoryObj
            ? activeCategoryObj.description
            : 'Curated digital e-books catalog at Educational Downloadable Ebook.',
          numberOfItems: filteredBooks.length,
        }}
      />
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Browse E-Books', to: '/ebooks' },
          ...(activeCategoryObj ? [{ label: activeCategoryObj.name }] : []),
        ]}
      />

      <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {activeCategoryObj ? activeCategoryObj.name : 'Explore Digital E-Books'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Browse joyful kids printable PDFs across Robots & Rockets, Arts & Crafts, Space & Planets, and Animals & Dinosaurs.'}
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 shadow-xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-600" />
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Sort e-books"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-brand-500"
          >
            <option value="featured">Sort: Featured</option>
            <option value="bestselling">Sort: Best Selling</option>
            <option value="newest">Sort: Recently Added</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Active filter pills */}
      {(selectedCategory !== 'all' ||
        selectedSubcategory !== 'all' ||
        searchQuery ||
        priceRangeId !== 'all' ||
        customMaxPrice ||
        minRating > 0) && (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          <span className="text-xs font-semibold text-slate-500">Active filters:</span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              Search: "{searchQuery}" <X className="w-3 h-3" />
            </button>
          )}
          {activeCategoryObj && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSubcategory('all');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold"
            >
              {activeCategoryObj.name} <X className="w-3 h-3" />
            </button>
          )}
          {customMaxPrice && (
            <button
              type="button"
              onClick={() => setCustomMaxPrice('')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold"
            >
              Under ₹{customMaxPrice} <X className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-bold text-brand-600 hover:underline ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-3xl border border-yellow-400 p-5 shadow-card sticky top-36">
          <FilterPanelContent />
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="hidden lg:flex mb-4 items-center justify-between text-xs sm:text-sm text-slate-500">
            <span>
              Found <strong className="text-slate-900">{filteredBooks.length}</strong> digital{' '}
              {filteredBooks.length === 1 ? 'edition' : 'editions'}
            </span>
          </div>

          {paginatedBooks.length > 0 ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {paginatedBooks.map((book, idx) => (
                  <BookCard key={book.id} book={book} index={idx} />
                ))}
              </div>
              <div className="mt-6">
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredBooks.length}
                  pageSize={PAGE_SIZE}
                  onPageChange={(page) => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            </>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="No matching e-books found"
              description="Try clearing a filter or searching with another topic or author name."
              actionLabel="Reset All Filters"
              onAction={resetAllFilters}
            />
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Filter e-books">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/50"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 w-80 max-w-[85vw] bg-white h-full max-h-dvh shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
                <h3 className="font-bold text-slate-900">Filter E-Books</h3>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 shrink-0"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 overflow-y-auto overscroll-contain flex-1">
                <FilterPanelContent />
              </div>
              <div className="p-4 border-t border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-brand-600 text-white text-sm font-bold"
                >
                  Show {filteredBooks.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
