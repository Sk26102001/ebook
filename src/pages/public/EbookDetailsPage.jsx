import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingCart,
  Zap,
  Heart,
  CheckCircle2,
  FileText,
  Globe,
  BookOpen,
  HardDrive,
  ShieldCheck,
  Check,
  ListOrdered,
  Lightbulb,
  MessageSquare,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import StarRating from '../../components/common/StarRating';
import BookCard from '../../components/ebooks/BookCard';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice, formatDate } from '../../utils/formatters';

export default function EbookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { publishedEbooks, reviews, addReview } = useEbooks();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  const { customerUser } = useAuth();
  const { downloads } = useOrders();

  const book = publishedEbooks.find((b) => b.id === id);

  const [activeTab, setActiveTab] = useState('overview');
  const [reviewName, setReviewName] = useState(customerUser?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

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
  const wishlisted = isInWishlist(book.id);
  const isPurchased = Boolean(
    customerUser &&
    downloads.some(
      (d) =>
        (d.customerId === customerUser.id ||
          d.customerEmail.toLowerCase() === customerUser.email.toLowerCase()) &&
        d.bookId === book.id
    )
  );

  const approvedReviews = reviews.filter(
    (r) => r.bookId === book.id && r.status === 'Approved'
  );

  const relatedBooks = publishedEbooks
    .filter((b) => b.id !== book.id && b.categoryId === book.categoryId)
    .slice(0, 4);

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

  const handleWishlist = () => {
    const added = toggleWishlist(book.id);
    toast.success(added ? 'Added to wishlist.' : 'Removed from wishlist.');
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
          { label: book.title },
        ]}
      />

      {/* Main Product Showcase */}
      <div className="mt-5 sm:mt-6 bg-white rounded-3xl border-2 border-amber-200/80 p-4 sm:p-8 lg:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
        {/* Left: Cover Column */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-sm rounded-3xl bg-gradient-to-br from-sky-50 via-amber-50/70 to-rose-50/70 border-2 border-amber-200/70 pt-14 pb-7 px-5 sm:pt-16 sm:pb-10 sm:px-8 flex items-center justify-center">
            {book.discountPercent > 0 && (
              <span className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 px-3.5 py-1 rounded-full bg-gradient-to-r from-brand-500 to-orange-500 text-white text-xs font-extrabold shadow-sm">
                SAVE {book.discountPercent}%
              </span>
            )}
            <button
              type="button"
              onClick={handleWishlist}
              aria-label="Toggle wishlist"
              className={`absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${wishlisted
                ? 'bg-rose-50 border-rose-300 text-brand-600'
                : 'bg-white border-amber-200 text-slate-500 hover:text-brand-600'
                }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-brand-600' : ''}`} />
            </button>

            <div className="w-48 sm:w-64 aspect-[3/4] rounded-2xl overflow-hidden shadow-book book-spine-effect bg-white ring-4 ring-white/80">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {/* {(book.tags || []).map((tag) => (
              <Link
                key={tag}
                to={`/ebooks?q=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
              >
                #{tag}
              </Link>
            ))} */}
          </div>
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Link
              to={`/ebooks?category=${book.categoryId}`}
              className="px-3.5 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-extrabold"
            >
              {book.category}
            </Link>
            {book.subcategory && (
              <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                {book.subcategory}
              </span>
            )}
            {book.isBestSeller && (
              <span className="px-3.5 py-1 rounded-full bg-amber-300 text-amber-950 text-xs font-extrabold">
                ★ Kids Pick
              </span>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {book.title}
          </h1>
          <p className="text-base text-slate-600 mt-2">
            By <span className="font-bold text-slate-900">{book.author}</span>
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-2">
              <StarRating rating={book.rating} size="md" />
              <span className="text-sm font-bold text-slate-900">{book.rating}</span>
              <span className="text-sm text-slate-500">
                ({approvedReviews.length || book.reviewCount} reviews)
              </span>
            </div>
            <span className="text-amber-300">|</span>
            <span className="text-sm font-bold text-emerald-700">
              {book.sales || 0}+ Copies Downloaded
            </span>
          </div>

          <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {book.shortDescription}
          </p>

          {/* Price Box */}
          <div className="mt-6 p-4 sm:p-5 rounded-3xl bg-amber-50/70 border-2 border-amber-200/80">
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
            {isPurchased ? (
              <Link
                to="/account/downloads"
                className="w-full sm:w-auto sm:flex-initial inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md transition-colors"
              >
                <Check className="w-5 h-5" />
                Already Purchased — Download PDF
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`w-full sm:w-auto sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold transition-colors ${inCart
                    ? 'bg-cyan-600 hover:bg-cyan-700 text-white'
                    : 'bg-white border-2 border-cyan-600 text-cyan-700 hover:bg-cyan-50'
                    }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  {inCart ? 'Go to Cart' : 'Add to Cart'}
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full sm:w-auto sm:flex-initial inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-sm font-extrabold shadow-lg shadow-rose-500/25 transition-all"
                >
                  <Zap className="w-4 h-4" />
                  Buy Printable PDF
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleWishlist}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border-2 text-sm font-bold transition-colors ${wishlisted
                ? 'border-rose-300 bg-rose-50 text-brand-700'
                : 'border-amber-200 bg-white text-slate-700 hover:bg-amber-50'
                }`}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-brand-600 text-brand-600' : ''}`} />
              <span>{wishlisted ? 'Saved in Wishlist' : 'Wishlist'}</span>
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
      <div className="mt-8 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-4 sm:px-8">
          {[
            { id: 'overview', label: "Description & What You'll Learn", icon: Lightbulb },
            { id: 'toc', label: 'Table of Contents', icon: ListOrdered },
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

          {activeTab === 'toc' && (
            <div className="max-w-3xl">
              <h2 className="text-xl font-extrabold text-slate-900 mb-4">Table of Contents</h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                {(book.toc || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 px-5 py-4 bg-white hover:bg-slate-50"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                        {item.chapter}
                      </span>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">{item.title}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full shrink-0">
                      Pages {item.pages}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900">Verified Reader Reviews</h2>
                {approvedReviews.length > 0 ? (
                  approvedReviews.map((rev) => (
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
                  ))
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedBooks.map((item) => (
              <BookCard key={item.id} book={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
