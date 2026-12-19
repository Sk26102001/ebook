import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Infinity as InfinityIcon,
  Award,
  Mail,
  Flame,
  TrendingUp,
  Clock,
  Tag,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useCart } from '../../context/CartContext';
import SEO from '../../components/common/SEO';
import HeroBannerCarousel from '../../components/home/HeroBannerCarousel';
import ShowcaseBannerSlider from '../../components/home/ShowcaseBannerSlider';
import PromoBannerScroller from '../../components/home/PromoBannerScroller';
import TestimonialScroller from '../../components/home/TestimonialScroller';
import { useToast } from '../../context/ToastContext';
import BookCard from '../../components/ebooks/BookCard';
import Pagination from '../../components/common/Pagination';
import { formatPrice } from '../../utils/formatters';

const HOME_SECTION_PAGE_SIZE = 10;

const PROMO_GRADIENTS = {
  rose: {
    gradient: 'from-rose-500 via-pink-500 to-orange-400',
    border: 'border-yellow-400 hover:border-yellow-500',
    tagText: 'text-rose-700',
    ctaText: 'text-rose-600',
  },
  indigo: {
    gradient: 'from-sky-500 via-cyan-500 to-indigo-500',
    border: 'border-yellow-400 hover:border-yellow-500',
    tagText: 'text-cyan-700',
    ctaText: 'text-cyan-700',
  },
  amber: {
    gradient: 'from-amber-500 via-orange-400 to-rose-500',
    border: 'border-yellow-400 hover:border-yellow-500',
    tagText: 'text-amber-800',
    ctaText: 'text-amber-700',
  },
};

function SectionHeader({
  badgeText,
  BadgeIcon,
  badgeClassName,
  title,
  ctaTo,
  ctaLabel,
  ctaClassName,
  centered = false,
}) {
  return (
    <div className="mb-6 sm:mb-7">
      {badgeText && (
        <div className="flex justify-center mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-xs font-extrabold uppercase tracking-wider ${badgeClassName}`}
          >
            {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5" />}
            {badgeText}
          </span>
        </div>
      )}
      <div className={`flex items-center gap-3 ${centered ? 'justify-center text-center' : 'justify-between'}`}>
        <h2 className="font-display text-xl sm:text-3xl font-bold text-slate-900 min-w-0">
          {title}
        </h2>
        {!centered && ctaTo && ctaLabel && (
          <Link
            to={ctaTo}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border shadow-2xs text-xs sm:text-sm font-extrabold shrink-0 whitespace-nowrap transition-all hover:shadow-sm ${ctaClassName}`}
          >
            {ctaLabel} <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { publishedEbooks, activeCategories, homepageContent } = useEbooks();
  const { addToCart, isInCart } = useCart();
  const { toast } = useToast();

  const slides = (homepageContent.heroSlides || []).filter((s) => s.isActive !== false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [categoryPage, setCategoryPage] = useState(1);
  const [trendingPage, setTrendingPage] = useState(1);

  const featuredCategories = activeCategories.filter((c) =>
    homepageContent.featuredCategoryIds?.includes(c.id)
  );
  const displayCategories =
    featuredCategories.length > 0 ? featuredCategories : activeCategories;
  const categoryTotalPages = Math.max(1, Math.ceil(displayCategories.length / HOME_SECTION_PAGE_SIZE));
  const safeCategoryPage = Math.min(categoryPage, categoryTotalPages);
  const paginatedCategories = displayCategories.slice(
    (safeCategoryPage - 1) * HOME_SECTION_PAGE_SIZE,
    safeCategoryPage * HOME_SECTION_PAGE_SIZE
  );

  const trendingBooks = publishedEbooks.filter(
    (b) => homepageContent.trendingBookIds?.includes(b.id) || b.isTrending
  );
  const trendingTotalPages = Math.max(1, Math.ceil(trendingBooks.length / HOME_SECTION_PAGE_SIZE));
  const safeTrendingPage = Math.min(trendingPage, trendingTotalPages);
  const paginatedTrendingBooks = trendingBooks.slice(
    (safeTrendingPage - 1) * HOME_SECTION_PAGE_SIZE,
    safeTrendingPage * HOME_SECTION_PAGE_SIZE
  );

  const bestSellerBooks = [...publishedEbooks]
    .filter(
      (b) =>
        homepageContent.bestSellerBookIds?.includes(b.id) || b.isBestSeller
    )
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 4);

  const recentlyAddedBooks = [...publishedEbooks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const activePromoBanners = (homepageContent.promoBanners || []).filter(
    (b) => b.isActive !== false
  );

  const activeBundle =
    (homepageContent.pdfBundles || []).find((b) => b.isActive !== false) || null;

  const handleBuyBundle = () => {
    const selectedBundleIds =
      activeBundle?.bookIds?.length > 0
        ? activeBundle.bookIds
        : homepageContent.bundleBookIds || [];
    const customBundleBooks =
      selectedBundleIds.length > 0
        ? publishedEbooks.filter((book) => selectedBundleIds.includes(book.id))
        : [];
    const bundleBooks =
      customBundleBooks.length > 0
        ? customBundleBooks
        : bestSellerBooks.length > 0
          ? bestSellerBooks
          : publishedEbooks.slice(0, 4);
    bundleBooks.forEach((book) => {
      if (!isInCart(book.id)) {
        addToCart(book.id);
      }
    });
    navigate('/checkout');
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success(
      `Subscribed ${newsletterEmail}! Watch your inbox for weekly free chapters & coupon codes.`,
      'Welcome to Educational Downloadable Ebook'
    );
    setNewsletterEmail('');
  };

  const collections = [
    {
      title: 'Tech & AI Mastery',
      subtitle: 'React, LLMs, Cloud & System Design',
      badge: '4 Books',
      bg: 'from-indigo-50 to-sky-50 border-indigo-200/70',
      textAccent: 'text-indigo-700',
      to: '/ebooks?category=cat-tech',
    },
    {
      title: 'Startup & Smart Wealth',
      subtitle: 'D2C Growth, Nifty SIPs & SaaS Pricing',
      badge: 'Bestselling',
      bg: 'from-rose-50 to-amber-50 border-rose-200/70',
      textAccent: 'text-brand-700',
      to: '/ebooks?category=cat-business',
    },
    {
      title: 'Exam Rapid Digests',
      subtitle: 'GATE CS, UPSC Ethics & High-Yield Sheets',
      badge: 'Under ₹299',
      bg: 'from-emerald-50 to-teal-50 border-emerald-200/70',
      textAccent: 'text-emerald-700',
      to: '/ebooks?category=cat-exams',
    },
    {
      title: 'Mindset & Modern Fiction',
      subtitle: 'Deep Focus, Storytelling & Literary Reads',
      badge: 'Editor Picks',
      bg: 'from-purple-50 to-fuchsia-50 border-purple-200/70',
      textAccent: 'text-purple-700',
      to: '/ebooks?category=cat-fiction',
    },
  ];

  return (
    <div className="pb-12 bg-white">
      <SEO
        title="Educational Downloadable Ebook — India's Premier Digital E-Book Store"
        description="Explore curated digital e-books in Technology, AI, Business, Finance, Self-Growth, Design, and Competitive Exams with instant lifetime PDF & EPUB downloads."
        keywords="educational downloadable ebook, pdf ebooks, buy ebooks online india, technology ebooks, finance ebooks, competitive exam preparation ebooks"
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: 'Educational Downloadable Ebook',
              url: `${typeof window !== 'undefined' && window.location?.origin
                ? window.location.origin
                : 'https://educationaldownloadableebook.com'
                }/`,
              logo: `${typeof window !== 'undefined' && window.location?.origin
                ? window.location.origin
                : 'https://educationaldownloadableebook.com'
                }/logo.png`,
            },
            {
              '@type': 'WebSite',
              name: 'Educational Downloadable Ebook',
              url: `${typeof window !== 'undefined' && window.location?.origin
                ? window.location.origin
                : 'https://educationaldownloadableebook.com'
                }/`,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${typeof window !== 'undefined' && window.location?.origin
                  ? window.location.origin
                  : 'https://educationaldownloadableebook.com'
                  }/ebooks?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
          ],
        }}
      />
      {/* 1. HERO BANNER WITH FINGER-SLIDABLE 3-SLIDE CAROUSEL */}
      <HeroBannerCarousel slides={slides} />

      {/* 2. FEATURED CATEGORIES */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-12">
        <SectionHeader
          badgeText="Explore Activity & Coloring Books"
          badgeClassName="bg-cyan-50 border-cyan-200 text-cyan-700"
          title="New Launch"
          ctaTo="/ebooks"
          ctaLabel="View All"
          ctaClassName="border-red-600 bg-red-600 text-white hover:bg-red-700 hover:border-red-700 hover:text-white"
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {paginatedCategories.map((cat) => {
            const count = publishedEbooks.filter((b) => b.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/ebooks?category=${cat.id}`}
                className="group flex flex-col relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-amber-200/80 hover:border-cyan-300 bg-white shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="h-48 sm:h-52 overflow-hidden bg-sky-50 relative shrink-0">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-3 sm:p-4 flex-1 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                
                    <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-0.5">{count} Printable PDFs</p>
                  </div>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-100 group-hover:bg-cyan-600 group-hover:text-white text-amber-900 flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-4">
          <Pagination
            currentPage={safeCategoryPage}
            totalItems={displayCategories.length}
            pageSize={HOME_SECTION_PAGE_SIZE}
            onPageChange={setCategoryPage}
          />
        </div>
      </section> */}


      {/* 3. TRENDING E-BOOKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-12">
        <SectionHeader
          badgeText="Explore Activity & Coloring Books"
          BadgeIcon={Flame}
          badgeClassName="bg-rose-50 border-rose-200 text-brand-600"
          title="New Launch"
          ctaTo="/ebooks?sort=popular"
          ctaLabel="View all"
          ctaClassName="border-red-600 bg-red-600 text-white hover:bg-red-700 hover:border-red-700 hover:text-white"
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {paginatedTrendingBooks.map((book, idx) => (
            <BookCard key={book.id} book={book} index={idx} />
          ))}
        </div>

        <div className="mt-4">
          <Pagination
            currentPage={safeTrendingPage}
            totalItems={trendingBooks.length}
            pageSize={HOME_SECTION_PAGE_SIZE}
            onPageChange={setTrendingPage}
          />
        </div>
      </section>

      {/* 2B. LITTLE ARTISTS DRAWING & COLORING BOOK CARTOON SHOWCASE */}


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <SectionHeader
          badgeText="Bundle & Save Deals"
          BadgeIcon={Tag}
          badgeClassName="bg-red-600 border-red-600 text-white shadow-2xs"
          ctaClassName="border-amber-200 bg-amber-50/70 text-amber-700 hover:bg-amber-100/80 hover:border-amber-300 hover:text-amber-800"
        />
        <div className="rounded-3xl bg-white border border-red-500 shadow-card overflow-hidden">
          <div className="relative">
            <ShowcaseBannerSlider />
            {(activeBundle?.isBestseller ?? true) && (
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-md">

                Bestseller
              </span>
            )}
          </div>

          <div className="p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
            <div className="max-w-3xl space-y-3">

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                {activeBundle?.title ||
                  homepageContent.bundleTitle ||
                  'Print, Draw & Color Happy Cartoon Adventures at Home!'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                {activeBundle?.description ||
                  homepageContent.bundleDescription ||
                  'Every book on Educational Downloadable Ebook comes in crisp downloadable PDF form — ready for crayons, markers, colored pencils, or tablet drawing apps whenever creative inspiration strikes.'}
              </p>
              <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {formatPrice(activeBundle?.price ?? 599)}
                </span>
                {(activeBundle?.originalPrice ?? 1096) > (activeBundle?.price ?? 599) && (
                  <span className="text-sm sm:text-base font-semibold text-slate-400 line-through">
                    {formatPrice(activeBundle?.originalPrice ?? 1096)}
                  </span>
                )}
              </div>
            </div>

            <div className="shrink-0 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={handleBuyBundle}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold uppercase tracking-wide shadow-md shadow-red-600/20 transition-all"
              >
                Buy Bundle PDFs <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>




      {/* 4. SHOP BY CATEGORY */}
      {activeCategories.length > 0 && (
        <section className="w-full pt-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              BadgeIcon={Tag}
              badgeClassName="bg-amber-100 border-amber-200 text-amber-800"
              title="Shop By Category"
              ctaTo="/ebooks"
              ctaLabel="View All"
              ctaClassName="border-red-600 bg-red-600 text-white hover:bg-red-700 hover:border-red-700 hover:text-white"
            />
          </div>

          <PromoBannerScroller
            banners={activeCategories.map((cat, idx) => ({
              id: cat.id,
              title: cat.name,
              subtitle: cat.description,
              badgeText: cat.badgeText || '',
              ctaLink: `/ebooks?category=${cat.id}`,
              accentColor:
                cat.accentColor || ['rose', 'indigo', 'emerald', 'amber'][idx % 4],
              mediaType: cat.mediaType || (cat.videoUrl ? 'video' : 'image'),
              image: cat.image,
              videoUrl: cat.videoUrl || '',
            }))}
            promoGradients={PROMO_GRADIENTS}
          />
        </section>
      )}

      {/* 5. BEST-SELLING BOOKS */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <SectionHeader
          badgeText="Top Parent & Kid Picks"
          BadgeIcon={TrendingUp}
          badgeClassName="bg-indigo-50 border-indigo-200 text-indigoPro-600"
          title="Best-Selling Books"
          ctaTo="/ebooks?sort=bestselling"
          ctaLabel="View All Bestsellers"
          ctaClassName="text-indigoPro-600 hover:text-indigoPro-700"
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {bestSellerBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section> */}

      {/* 6. RECENTLY ADDED BOOKS (Live updates when Admin publishes a book!) */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <SectionHeader
          badgeText="Fresh Coloring & Story Sheets"
          BadgeIcon={Clock}
          badgeClassName="bg-emerald-50 border-emerald-200 text-emerald-700"
          title="Recently Added E-Books"
          ctaTo="/ebooks?sort=newest"
          ctaLabel="Browse Latest"
          ctaClassName="text-emerald-700 hover:text-emerald-800"
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {recentlyAddedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section> */}

      {/* 8. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-3xl bg-white border border-yellow-400 p-6 sm:p-10 shadow-card">
          <SectionHeader
            badgeText="Our Kid-Safe PDF Promise"
            badgeClassName="bg-amber-100 border-transparent text-amber-900"
            title="Why Families Love Our Ebooks"
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Instant Printable PDFs',
                desc: 'Zero shipping delays — download crisp coloring books in PDF form right after checkout.',
                color: 'bg-rose-100 text-brand-600',
                cardBg: 'bg-rose-50/50 border-yellow-400',
              },
              {
                icon: InfinityIcon,
                title: 'Reprint Unlimited Times',
                desc: 'Keep copies forever in My Downloads so kids can print and color favorite pages again.',
                color: 'bg-cyan-100 text-cyan-700',
                cardBg: 'bg-cyan-50/50 border-yellow-400',
              },
              {
                icon: Award,
                title: 'Kid-Friendly Artwork',
                desc: 'Bold lines, clear page layouts, and joyful educational themes built for crayons & markers.',
                color: 'bg-amber-100 text-amber-700',
                cardBg: 'bg-amber-50/60 border-yellow-400',
              },
              {
                icon: ShieldCheck,
                title: 'Parent-Safe Checkout',
                desc: 'Quick no-signup shopping with instant coupon savings and simulated UPI, cards & wallets.',
                color: 'bg-emerald-100 text-emerald-700',
                cardBg: 'bg-emerald-50/50 border-yellow-400',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`p-5 rounded-3xl border ${item.cardBg}`}>
                  <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center mb-3.5 shadow-xs`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs font-medium text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER REVIEWS */}
      <section className="w-full pt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badgeText="Verified Parent & Teacher Love"
            badgeClassName="bg-amber-100 border-transparent text-amber-900"
            title="What Happy Families Say"
            centered
          />
        </div>

        <TestimonialScroller testimonials={homepageContent.testimonials || []} />
      </section>

      {/* 10. NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-600 via-teal-500 to-indigo-600 text-white p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 shadow-xl border-2 border-cyan-300/40">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider text-amber-200">
              <Mail className="w-4 h-4" /> Weekly Kids Activity Club
            </span>
            <h2 className="font-display text-xl sm:text-3xl font-bold mt-3">
              Get Free Printable Coloring Pages &amp; Family Coupons
            </h2>
            <p className="text-sm text-cyan-50 mt-2 leading-relaxed font-medium">
              Join 25,000+ parents &amp; teachers receiving free weekend PDF coloring sheets and special discount codes.
            </p>
          </div>

          <form
            onSubmit={handleNewsletter}
            className="w-full lg:w-[440px] flex flex-col sm:flex-row gap-3 shrink-0"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Parent email address..."
              className="flex-1 px-5 py-3.5 rounded-full bg-white text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-amber-300/50"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold transition-colors shrink-0 shadow-lg"
            >
              Subscribe Free
            </button>
          </form>
        </div>
      </section>
    </div >
  );
}
