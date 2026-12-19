import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShoppingCart,
  Zap,
  CheckCircle2,
  FileText,
  Globe,
  BookOpen,
  HardDrive,
  ShieldCheck,
  ListOrdered,
  Lightbulb,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Star,
  Check,
  Play,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { useMobileDrawer } from '../../hooks/useMobileDrawer';
import { useContinuousScroller } from '../../hooks/useContinuousScroller';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import StarRating from '../../components/common/StarRating';
import BookCard from '../../components/ebooks/BookCard';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice, formatDate } from '../../utils/formatters';
import { getBookPreviewImages } from '../../utils/previewGallery';

function MobileReviewsScroller({ reviews }) {
  const { viewportProps, scrollerProps } = useContinuousScroller({
    itemCount: reviews.length,
    speedPxPerSec: 28,
    resumeDelayMs: 1500,
  });

  if (reviews.length === 0) return null;

  return (
    <div {...viewportProps} className="md:hidden relative -mx-6 overflow-hidden">
      <div
        {...scrollerProps}
        aria-label="Verified reader reviews horizontal scroller"
        className="flex items-stretch overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing py-1"
      >
        {[0, 1, 2].map((copyIdx) => {
          const isPrimary = copyIdx === 1;
          return (
            <div
              key={copyIdx}
              aria-hidden={!isPrimary}
              className="flex items-stretch gap-3 shrink-0 pr-3"
            >
              {reviews.map((rev) => (
                <div
                  key={`${copyIdx}-${rev.id}`}
                  className="w-[78vw] max-w-[300px] shrink-0 p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 truncate">
                        {rev.customerName}
                      </span>
                      <span className="text-xs text-slate-400 shrink-0">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    <StarRating rating={rev.rating} size="sm" />
                    <p className="text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function EbookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { publishedEbooks, reviews, addReview } = useEbooks();
  const { addToCart, isInCart } = useCart();
  const { toast } = useToast();
  const { customerUser } = useAuth();

  const book = publishedEbooks.find((b) => b.id === id);

  const [activeTab, setActiveTab] = useState('overview');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [reviewName, setReviewName] = useState(customerUser?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const previewImages = useMemo(() => getBookPreviewImages(book), [book]);
  const safeImageIndex =
    previewImages.length > 0 ? Math.min(activeImageIndex, previewImages.length - 1) : 0;
  const activePreview = previewImages[safeImageIndex] || {
    src: book?.coverImage || '',
    alt: book?.title || 'E-Book preview',
    label: 'Front Cover',
    isCover: true,
  };

  useMobileDrawer(lightboxOpen, () => setLightboxOpen(false));

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    if (!lightboxOpen || previewImages.length <= 1) return undefined;
    const handleArrowKeys = (e) => {
      if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + previewImages.length) % previewImages.length);
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % previewImages.length);
      }
    };
    document.addEventListener('keydown', handleArrowKeys);
    return () => document.removeEventListener('keydown', handleArrowKeys);
  }, [lightboxOpen, previewImages.length]);

  const handlePrevImage = (e) => {
    e?.stopPropagation();
    if (previewImages.length <= 1) return;
    setActiveImageIndex((prev) => (prev - 1 + previewImages.length) % previewImages.length);
  };

  const handleNextImage = (e) => {
    e?.stopPropagation();
    if (previewImages.length <= 1) return;
    setActiveImageIndex((prev) => (prev + 1) % previewImages.length);
  };

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <SEO
          title="E-Book Not Found"
          description="The requested digital edition could not be found or is currently unpublished."
          noIndex
        />
        <EmptyState
          title="E-Book Not Found or Unpublished"
          description="This digital edition may have been moved or unpublished by the store administrator."
          actionLabel="Browse Available E-Books"
          onAction={() => navigate('/ebooks')}
        />
      </div>
    );
  }

  const inCart = isInCart(book.id);

  const approvedReviews = reviews.filter(
    (r) => r.bookId === book.id && r.status === 'Approved'
  );

  const sameCategoryBooks = publishedEbooks.filter(
    (b) => b.id !== book.id && b.categoryId === book.categoryId
  );
  const otherBooks = publishedEbooks.filter(
    (b) => b.id !== book.id && b.categoryId !== book.categoryId
  );
  const relatedBooks = [...sameCategoryBooks, ...otherBooks].slice(0, 6);

  const handleAddToCart = () => {
    if (inCart) {
      navigate('/cart');
      return;
    }
    addToCart(book.id);
    toast.success(`"${book.title}" added to your cart.`);
  };

  const handleBuyNow = () => {
    if (!inCart) {
      addToCart(book.id);
    }
    navigate('/checkout');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      toast.error('Please enter your name and review comment.');
      return;
    }
    addReview({
      bookId: book.id,
      bookTitle: book.title,
      customerName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment('');
    toast.success(
      'Your review has been submitted for admin approval in the Moderation Queue.',
      'Review Submitted'
    );
  };

  const savings = Math.max(0, (book.originalPrice || book.price) - book.price);
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://educationaldownloadableebook.com';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-8 sm:pt-4">
      <SEO
        title={book.seoTitle || `${book.title} by ${book.author}`}
        description={book.seoDescription || book.shortDescription || book.description}
        keywords={[book.title, book.author, book.category, ...(book.tags || [])].join(', ')}
        canonicalPath={`/ebooks/${book.id}`}
        ogType="book"
        ogImage={book.coverImage}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Book',
              name: book.title,
              author: {
                '@type': 'Person',
                name: book.author,
              },
              bookFormat: 'https://schema.org/EBook',
              inLanguage: book.language || 'English',
              numberOfPages: book.pages,
              description: book.seoDescription || book.shortDescription || book.description,
              url: `${origin}/ebooks/${book.id}`,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: book.price,
                availability: 'https://schema.org/InStock',
                url: `${origin}/ebooks/${book.id}`,
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: book.rating,
                reviewCount: approvedReviews.length || book.reviewCount || 1,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'E-Books', item: `${origin}/ebooks` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: book.category,
                  item: `${origin}/ebooks?category=${encodeURIComponent(book.categoryId)}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: book.title,
                  item: `${origin}/ebooks/${book.id}`,
                },
              ],
            },
          ],
        }}
      />
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'E-Books', to: '/ebooks' },
          { label: book.category, to: `/ebooks?category=${book.categoryId}` },

        ]}
      />

      {/* Main Product Showcase */}
      <div className="mt-2.5 sm:mt-3 bg-white rounded-3xl border border-yellow-400 p-3 sm:p-6 lg:p-8 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-8 lg:gap-10">
        {/* Left: Cover & Interactive Preview Gallery */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-sm flex flex-col items-center justify-center">



            {previewImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous preview image"
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-amber-200 text-slate-700 hover:text-brand-600 shadow-sm flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next preview image"
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-amber-200 text-slate-700 hover:text-brand-600 shadow-sm flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {activePreview.type === 'video' ? (
              <div className="w-full max-w-[220px] sm:max-w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-book bg-slate-950">
                {activePreview.videoKind === 'embed' ? (
                  <iframe
                    src={activePreview.src}
                    title={activePreview.alt}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={activePreview.src}
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Zoom ${activePreview.label}`}
                className="group relative w-full max-w-[220px] sm:max-w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-2xl"
              >
                <div
                  className={`w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-book bg-white transition-transform duration-200 group-hover:scale-[1.01] ${activePreview.isCover ? 'book-spine-effect' : ''
                    }`}
                >
                  <img
                    src={activePreview.src}
                    alt={activePreview.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900/70 text-white text-[10px] font-bold opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3 h-3" />
                  Zoom
                </span>
              </button>
            )}

            {previewImages.length > 1 && (
              <div className="mt-1.5 sm:mt-2.5 inline-flex items-center px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/90 border border-amber-200/80 text-[10px] sm:text-[11px] font-extrabold text-cyan-700 shadow-2xs">
                {safeImageIndex + 1} / {previewImages.length}
              </div>
            )}
          </div>

          {/* Clickable Preview Thumbnails Strip Below Main Image */}
          {previewImages.length > 1 && (
            <div
              className="mt-2 sm:mt-2.5 w-full max-w-[340px] sm:max-w-md grid grid-cols-6 gap-1.5 sm:gap-2"
              role="tablist"
              aria-label="Book preview thumbnails"
            >
              {previewImages.map((img, idx) => {
                const isActive = idx === safeImageIndex;
                return (
                  <button
                    key={img.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`group flex flex-col items-center rounded-xl p-1 bg-white border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${isActive
                      ? 'border-black/80 shadow-sm'
                      : 'border-yellow-400 hover:border-yellow-500 opacity-85 hover:opacity-100'
                      }`}
                  >
                    <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-amber-50/50">
                      <img
                        src={img.thumbSrc || img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                      />
                      {img.type === 'video' && (
                        <span className="absolute inset-0 flex items-center justify-center bg-slate-900/35">
                          <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center shadow-sm">
                            <Play className="w-3 h-3 fill-white ml-0.5" />
                          </span>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-7 flex flex-col">


          <h1 className="font-display text-lg sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {book.title}
          </h1>


          <div className="mt-2 sm:mt-4 flex items-center gap-2.5 sm:gap-3 flex-nowrap whitespace-nowrap">
            <div className="inline-flex items-center gap-1 sm:gap-1.5 min-w-0">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{book.rating}</span>
              <span className="text-[11px] sm:text-sm text-slate-500">
                ({approvedReviews.length || book.reviewCount} reviews)
              </span>
              <span
                aria-label="Verified"
                className="inline-flex items-center justify-center w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-blue-600 border border-blue-700 text-white shrink-0"
              >
                <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
              </span>
            </div>
            <span className="text-amber-300 text-xs sm:text-sm shrink-0">|</span>
            <span className="text-[11px] sm:text-sm font-bold text-emerald-700 shrink-0">
              {book.sales || 0}+ PDF Downloaded
            </span>
          </div>



          {/* Price Box */}
          <div className="mt-6 p-4 sm:p-5 rounded-3xl bg-amber-50/70 border border-yellow-400">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                {formatPrice(book.price)}
              </span>
              {book.originalPrice > book.price && (
                <span className="text-lg text-slate-400 line-through">
                  {formatPrice(book.originalPrice)}
                </span>
              )}
              {savings > 0 && (
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                  You save {formatPrice(savings)} ({book.discountPercent}%)
                </span>
              )}
            </div>
            <p className="text-xs font-semibold text-slate-600 mt-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Printable PDF Edition • Instant access in My Downloads right after checkout
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full sm:w-auto sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold uppercase tracking-wide bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-800 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              {inCart ? 'Go to Cart' : 'Add to Cart'}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full sm:w-auto sm:flex-initial inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold uppercase tracking-wide shadow-lg shadow-red-600/25 transition-all"
            >
              <Zap className="w-4 h-4" />
              Buy Printable PDF
            </button>
          </div>

          {/* PDF Information Specs */}
          <div className="mt-7 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Globe className="w-3.5 h-3.5 text-indigoPro-600" />
                Language
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{book.language}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <BookOpen className="w-3.5 h-3.5 text-indigoPro-600" />
                Length
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{book.pages} Pages</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <FileText className="w-3.5 h-3.5 text-indigoPro-600" />
                File Format
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{book.fileFormat}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <HardDrive className="w-3.5 h-3.5 text-indigoPro-600" />
                File Size
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{book.fileSize}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Tabs: Overview & What You'll Learn, TOC, Reviews */}
      <div className="mt-8 bg-white rounded-3xl border border-yellow-400 shadow-xs overflow-hidden">
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-4 sm:px-8">
          {[
            { id: 'overview', label: "Description & What You'll Learn", icon: Lightbulb },

            { id: 'reviews', label: `Reviews (${approvedReviews.length})`, icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-5 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${active
                  ? 'border-brand-600 text-brand-600 bg-white'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900">About This Digital Edition</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                  {book.description}
                </p>
              </div>
              <div className="lg:col-span-5 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-6">
                <h3 className="text-base font-extrabold text-slate-900 mb-4">
                  What You'll Learn
                </h3>
                <ul className="space-y-3">
                  {(book.whatYouLearn || []).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}



          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900">Verified Reader Reviews</h2>
                {approvedReviews.length > 0 ? (
                  <>
                    <MobileReviewsScroller reviews={approvedReviews} />
                    <div className="hidden md:block space-y-4">
                      {approvedReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-900">{rev.customerName}</span>
                            <span className="text-xs text-slate-400">{formatDate(rev.createdAt)}</span>
                          </div>
                          <StarRating rating={rev.rating} size="sm" />
                          <p className="text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    No approved reviews yet. Be the first reader to leave a review!
                  </p>
                )}
              </div>

              <div className="lg:col-span-5">
                <form
                  onSubmit={handleSubmitReview}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-4"
                >
                  <h3 className="text-base font-extrabold text-slate-900">Write a Review</h3>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
                    <input
                      type="text"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your Rating</label>
                    <StarRating
                      rating={reviewRating}
                      size="lg"
                      interactive
                      onChange={setReviewRating}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Review</label>
                    <textarea
                      rows={3}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share what you liked about this e-book..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-sm font-bold transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Related E-Books</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {relatedBooks.map((item, idx) => (
              <BookCard key={item.id} book={item} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Preview Image Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${book.title} preview gallery`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-lg rounded-3xl bg-white border border-yellow-400 p-4 sm:p-6 shadow-2xl flex flex-col items-center"
            >
              <div className="w-full flex items-center justify-between gap-3 mb-3">
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                  {activePreview.label} ({safeImageIndex + 1}/{previewImages.length})
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview modal"
                  className="p-2 rounded-full bg-amber-100/80 hover:bg-amber-200 text-slate-700 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative w-full flex items-center justify-center">
                {previewImages.length > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous zoomed preview"
                    className="absolute left-0 sm:left-2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white border border-amber-200 text-slate-800 shadow-md flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                <div className="w-60 sm:w-80 max-h-[65dvh] aspect-[3/4] rounded-2xl overflow-hidden bg-white shadow-xl border border-yellow-400">
                  {activePreview.type === 'video' ? (
                    activePreview.videoKind === 'embed' ? (
                      <iframe
                        src={activePreview.src}
                        title={activePreview.alt}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        src={activePreview.src}
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <img
                      src={activePreview.src}
                      alt={activePreview.alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                {previewImages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next zoomed preview"
                    className="absolute right-0 sm:right-2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white border border-amber-200 text-slate-800 shadow-md flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              {previewImages.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto max-w-full py-1">
                  {previewImages.map((img, idx) => (
                    <button
                      key={img.id || idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`Select ${img.label}`}
                      className={`relative w-12 aspect-[3/4] rounded-xl overflow-hidden border shrink-0 transition-all ${idx === safeImageIndex
                        ? 'border-black/80 scale-105'
                        : 'border-yellow-400 opacity-75 hover:opacity-100'
                        }`}
                    >
                      <img src={img.thumbSrc || img.src} alt={img.alt} className="w-full h-full object-cover" />
                      {img.type === 'video' && (
                        <span className="absolute inset-0 flex items-center justify-center bg-slate-900/35">
                          <Play className="w-3.5 h-3.5 fill-white text-white" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
