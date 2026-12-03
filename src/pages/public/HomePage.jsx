import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Infinity as InfinityIcon,
  Award,
  Star,
  Mail,
  Flame,
  TrendingUp,
  Clock,
  Layers,
  Tag,
  Palette,
} from 'lucide-react';
import kidsDrawingHeroImg from '../../assets/kids-drawing-hero.jpg';
import { useEbooks } from '../../context/EbookContext';
import { useOrders } from '../../context/OrderContext';
import SEO from '../../components/common/SEO';
import { useToast } from '../../context/ToastContext';
import BookCard from '../../components/ebooks/BookCard';
import StarRating from '../../components/common/StarRating';
import { formatPrice } from '../../utils/formatters';

const HERO_THEMES = {
  crimson: 'from-rose-500 via-pink-500 to-amber-400',
  indigo: 'from-cyan-500 via-sky-500 to-indigo-500',
  emerald: 'from-emerald-400 via-teal-500 to-cyan-500',
};

const PROMO_GRADIENTS = {
  rose: {
    gradient: 'from-rose-500 via-pink-500 to-orange-400',
    border: 'border-rose-200 hover:border-rose-300',
    tagText: 'text-rose-700',
    ctaText: 'text-rose-600',
  },
  indigo: {
    gradient: 'from-sky-500 via-cyan-500 to-indigo-500',
    border: 'border-cyan-200 hover:border-cyan-300',
    tagText: 'text-cyan-700',
    ctaText: 'text-cyan-700',
  },
  amber: {
    gradient: 'from-amber-500 via-orange-400 to-rose-500',
    border: 'border-amber-200 hover:border-amber-300',
    tagText: 'text-amber-800',
    ctaText: 'text-amber-700',
  },
};

export default function HomePage() {
  const { publishedEbooks, activeCategories, homepageContent } = useEbooks();
  const { settings } = useOrders();
  const { toast } = useToast();

  const whatsappDigits = (settings?.supportPhone || '+91 80 4123 9800').replace(/\D/g, '') || '918041239800';
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hi! I need help choosing kids printable PDF coloring books."
  )}`;

  const slides = (homepageContent.heroSlides || []).filter((s) => s.isActive !== false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activeBookIndex, setActiveBookIndex] = useState(1);
  const [booksPaused, setBooksPaused] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    if (activeSlide >= slides.length && slides.length > 0) {
      setActiveSlide(0);
    }
  }, [slides.length, activeSlide]);

  useEffect(() => {
    if (slides.length <= 1 || heroPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length, heroPaused]);

  const showcaseCount = Math.min(3, publishedEbooks.length);
  useEffect(() => {
    if (showcaseCount <= 1 || booksPaused) return;
    const timer = setInterval(() => {
      setActiveBookIndex((prev) => (prev + 1) % showcaseCount);
    }, 2600);
    return () => clearInterval(timer);
  }, [showcaseCount, booksPaused]);

  const featuredCategories = activeCategories.filter((c) =>
    homepageContent.featuredCategoryIds?.includes(c.id)
  );
  const displayCategories =
    featuredCategories.length > 0 ? featuredCategories : activeCategories;

  const trendingBooks = publishedEbooks
    .filter(
      (b) =>
        homepageContent.trendingBookIds?.includes(b.id) || b.isTrending
    )
    .slice(0, 4);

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

  const currentSlide = slides[activeSlide] || slides[0];
  const heroShowcaseBooks = publishedEbooks.slice(0, 3);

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
    <div className="pb-12">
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
      {/* 1. HERO BANNER WITH ADMIN-CONTROLLED 3-SLIDING BANNER IMAGES */}
      {currentSlide && (
        <section
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          className="relative overflow-hidden bg-slate-950 text-white"
        >
          <div
            className={`relative min-h-[430px] sm:min-h-[490px] lg:min-h-[540px] bg-gradient-to-br ${HERO_THEMES[currentSlide.theme] || HERO_THEMES.crimson
              } flex items-center`}
          >
            {/* Sliding Banner Background Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id + (currentSlide.bannerImage || '')}
                initial={{ opacity: 0.35, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.35, x: -40 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute inset-0 z-0"
              >
                {currentSlide.bannerImage && (
                  <img
                    src={currentSlide.bannerImage}
                    alt={currentSlide.title || 'Featured E-Book Banner'}
                    className="w-full h-full object-cover object-center"
                  />
                )}
                {currentSlide.showTextOverlay !== false && (
                  <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-slate-950/70 via-slate-950/40 to-slate-950/20 sm:to-transparent" />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Full-banner clickable link when Admin disables text overlay */}
            {currentSlide.showTextOverlay === false ? (
              <Link
                to={currentSlide.ctaLink || '/ebooks'}
                className="relative z-10 w-full min-h-[430px] sm:min-h-[490px] lg:min-h-[540px] block"
                aria-label={currentSlide.title || 'Promotional Banner'}
              />
            ) : (
              <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                        className="space-y-4 sm:space-y-5"
                      >
                        <h1 className="font-display text-[26px] sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-white drop-shadow-md">
                          {currentSlide.title}
                        </h1>

                        <p className="text-sm sm:text-lg text-white/95 max-w-2xl leading-relaxed font-medium drop-shadow-xs">
                          {currentSlide.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                          <Link
                            to={currentSlide.ctaLink || '/ebooks'}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold shadow-lg shadow-slate-950/20 transition-all"
                          >
                            {currentSlide.ctaText || 'Explore Coloring PDFs'}
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                          {currentSlide.secondaryCtaText && (
                            <Link
                              to={currentSlide.secondaryCtaLink || '/ebooks?maxPrice=199'}
                              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-slate-900/50 hover:bg-slate-900/65 border-2 border-white/60 text-white text-sm font-extrabold backdrop-blur-xs transition-all"
                            >
                              {currentSlide.secondaryCtaText}
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>


                  </div>

                  {/* Movable 3-Book Sequential Spotlight Carousel */}
                  {/* <div
                    onMouseEnter={() => setBooksPaused(true)}
                    onMouseLeave={() => setBooksPaused(false)}
                    className="lg:col-span-5 hidden sm:flex flex-col items-center justify-center relative"
                  >
                    <div className="relative w-full max-w-[460px] h-[270px] flex items-center justify-center">
                      {heroShowcaseBooks.map((book, idx) => {
                        const len = heroShowcaseBooks.length;
                        const slot = (idx - (activeBookIndex % len) + len) % len;
                        const isCenter = slot === 0;
                        const isRight = slot === 1;
                        const targetX = isCenter ? 0 : isRight ? 140 : -140;
                        const targetY = isCenter ? -6 : 12;
                        const targetScale = isCenter ? 1.06 : 0.86;
                        const targetRotate = isCenter ? 0 : isRight ? 4 : -4;
                        const targetZ = isCenter ? 30 : isRight ? 20 : 10;

                        return (
                          <motion.div
                            key={book.id}
                            initial={false}
                            animate={{
                              x: targetX,
                              y: targetY,
                              scale: targetScale,
                              rotate: targetRotate,
                              opacity: isCenter ? 1 : 0.88,
                              zIndex: targetZ,
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 170,
                              damping: 22,
                            }}
                            whileHover={{ y: targetY - 6, scale: isCenter ? 1.09 : 0.91 }}
                            className="absolute"
                            style={{ zIndex: targetZ }}
                          >
                            <Link
                              to={`/ebooks/${book.id}`}
                              onClick={(e) => {
                                if (!isCenter) {
                                  e.preventDefault();
                                  setActiveBookIndex(idx);
                                }
                              }}
                              className={`relative group block w-40 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 transition-shadow duration-300 ${isCenter
                                ? 'border-white ring-4 ring-amber-300'
                                : 'border-white/40'
                                }`}
                            >
                              <img
                                src={book.coverImage}
                                alt={book.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-900/60 to-transparent p-2.5 pt-6">
                                <p className="text-[11px] font-bold text-white truncate">
                                  {book.title}
                                </p>
                                <p className="text-[11px] font-extrabold text-amber-300">
                                  {formatPrice(book.price)}
                                </p>
                              </div>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>

                    {heroShowcaseBooks.length > 1 && (
                      <div className="mt-2 flex items-center gap-1.5">
                        {heroShowcaseBooks.map((book, idx) => (
                          <button
                            key={book.id}
                            type="button"
                            onClick={() => setActiveBookIndex(idx)}
                            aria-label={`Spotlight ${book.title}`}
                            className={`h-2 rounded-full transition-all ${idx === activeBookIndex % heroShowcaseBooks.length
                              ? 'w-7 bg-amber-300'
                              : 'w-2 bg-white/50 hover:bg-white/80'
                              }`}
                          />
                        ))}
                      </div>
                    )}
                  </div> */}
                </div>
              </div>
            )}


          </div>
        </section>
      )}

      {/* 2. FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
              Explore Coloring &amp; Activity Worlds
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/ebooks"
            className="text-sm font-extrabold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 shrink-0"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {displayCategories.map((cat) => {
            const count = publishedEbooks.filter((b) => b.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/ebooks?category=${cat.id}`}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-amber-200/80 hover:border-cyan-300 bg-white shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="h-28 sm:h-40 overflow-hidden bg-sky-50 relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-xs sm:text-base font-bold text-slate-900 truncate group-hover:text-cyan-700 transition-colors">
                      {cat.name}
                    </h3>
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
      </section>

      {/* 2B. LITTLE ARTISTS DRAWING & COLORING BOOK CARTOON SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-[#FFFDF7] to-cyan-50 border-2 border-amber-200/90 shadow-card overflow-hidden p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-amber-50">
                <img
                  src={kidsDrawingHeroImg}
                  alt="Happy cartoon child coloring and drawing inside an open sketchbook"
                  className="w-full h-56 sm:h-80 lg:h-[340px] object-cover"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-amber-200 text-amber-900 text-xs font-extrabold shadow-sm">
                  <Palette className="w-3.5 h-3.5 text-brand-600" />
                  Print &amp; Color PDF Books
                </span>
                <span className="hidden sm:inline-flex absolute bottom-3.5 right-3.5 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-600/95 text-white text-xs font-extrabold shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Cartoon Drawing &amp; Crayons
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 border border-rose-200 text-brand-700 text-xs font-extrabold uppercase tracking-wider">
                <Palette className="w-3.5 h-3.5" />
                Little Artists Drawing Corner
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                Print, Draw &amp; Color Happy Cartoon Adventures at Home!
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Every book on {'Educational Downloadable Ebook'} comes in crisp downloadable PDF form — ready for crayons, markers, colored pencils, or tablet drawing apps whenever creative inspiration strikes.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: 'Dino & Jungle Coloring', to: '/ebooks?q=Dino' },
                  { label: 'Unicorn & Princess Art', to: '/ebooks?category=cat-design' },
                  { label: 'Space & Robot Drawing', to: '/ebooks?category=cat-tech' },
                  { label: 'Under ₹199 Kids Packs', to: '/ebooks?maxPrice=199' },
                ].map((chip) => (
                  <Link
                    key={chip.label}
                    to={chip.to}
                    className="px-3.5 py-1.5 rounded-full bg-white hover:bg-cyan-50 border border-amber-200 hover:border-cyan-300 text-slate-800 hover:text-cyan-800 text-xs font-bold shadow-xs transition-colors"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/ebooks"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-sm font-extrabold shadow-md shadow-rose-500/20 transition-all"
                >
                  Browse All Coloring PDFs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ebooks?sort=bestselling"
                  className="px-5 py-3 rounded-full border-2 border-cyan-600 text-cyan-700 hover:bg-cyan-50 text-sm font-extrabold transition-colors"
                >
                  Popular Kids Books
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRENDING E-BOOKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-extrabold uppercase tracking-wider text-brand-600">
              <Flame className="w-3.5 h-3.5" /> Kid Favorites This Week
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Trending Printable PDFs
            </h2>
          </div>
          <Link
            to="/ebooks?sort=popular"
            className="text-sm font-extrabold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1"
          >
            Explore More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {trendingBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* 4. PROMOTIONAL BANNERS */}
      {activePromoBanners.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                <Tag className="w-3.5 h-3.5" /> Bundle &amp; Save Deals
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                Big Save Kids Coloring Packs
              </h2>
            </div>
            <Link
              to="/ebooks"
              className="text-sm font-extrabold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
            >
              View All Kids Packs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activePromoBanners.map((banner) => {
              const theme = PROMO_GRADIENTS[banner.accentColor] || PROMO_GRADIENTS.rose;
              return (
                <Link
                  key={banner.id}
                  to={banner.ctaLink || '/ebooks'}
                  className={`group rounded-3xl overflow-hidden bg-white border-2 ${theme.border} shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                >
                  {/* Cartoon Children Illustration Banner */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-amber-50">
                    <img
                      src={banner.image || kidsDrawingHeroImg}
                      alt={banner.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-block px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-extrabold tracking-widest uppercase shadow-xs ${theme.tagText}`}
                      >
                        {banner.tag}
                      </span>
                      {banner.badgeText && (
                        <span className="inline-block px-2.5 py-1 rounded-full bg-amber-300 text-slate-950 text-[10px] font-extrabold tracking-wide shadow-xs">
                          {banner.badgeText}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Vivid Offer Content */}
                  <div
                    className={`flex-1 p-5 sm:p-6 text-white bg-gradient-to-br ${theme.gradient} flex flex-col justify-between`}
                  >
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-white drop-shadow-xs">
                        {banner.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed font-medium">
                        {banner.subtitle}
                      </p>
                    </div>

                    <span
                      className={`mt-4 inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-full bg-white group-hover:bg-amber-300 group-hover:text-slate-950 text-xs font-extrabold shadow-sm transition-colors ${theme.ctaText}`}
                    >
                      {banner.ctaText}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. BEST-SELLING BOOKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-extrabold uppercase tracking-wider text-indigoPro-600">
              <TrendingUp className="w-3.5 h-3.5" /> Top Parent &amp; Kid Picks
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Best-Selling Books
            </h2>
          </div>
          <Link
            to="/ebooks?sort=bestselling"
            className="text-sm font-extrabold text-indigoPro-600 hover:text-indigoPro-700 inline-flex items-center gap-1"
          >
            View All Bestsellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {bestSellerBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* 6. RECENTLY ADDED BOOKS (Live updates when Admin publishes a book!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              <Clock className="w-3.5 h-3.5" /> Fresh Coloring &amp; Story Sheets
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Recently Added E-Books
            </h2>
          </div>
          <Link
            to="/ebooks?sort=newest"
            className="text-sm font-extrabold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
          >
            Browse Latest <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {recentlyAddedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>


      {/* 8. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-3xl bg-white border-2 border-cyan-200/80 p-6 sm:p-10 shadow-card">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider">
              Our Kid-Safe PDF Promise
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Why Families Love Our Ebooks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Instant Printable PDFs',
                desc: 'Zero shipping delays — download crisp coloring books in PDF form right after checkout.',
                color: 'bg-rose-100 text-brand-600',
                cardBg: 'bg-rose-50/50 border-rose-200/70',
              },
              {
                icon: InfinityIcon,
                title: 'Reprint Unlimited Times',
                desc: 'Keep copies forever in My Downloads so kids can print and color favorite pages again.',
                color: 'bg-cyan-100 text-cyan-700',
                cardBg: 'bg-cyan-50/50 border-cyan-200/70',
              },
              {
                icon: Award,
                title: 'Kid-Friendly Artwork',
                desc: 'Bold lines, clear page layouts, and joyful educational themes built for crayons & markers.',
                color: 'bg-amber-100 text-amber-700',
                cardBg: 'bg-amber-50/60 border-amber-200/70',
              },
              {
                icon: ShieldCheck,
                title: 'Parent-Safe Checkout',
                desc: 'Quick no-signup shopping with instant coupon savings and simulated UPI, cards & wallets.',
                color: 'bg-emerald-100 text-emerald-700',
                cardBg: 'bg-emerald-50/50 border-emerald-200/70',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`p-5 rounded-3xl border-2 ${item.cardBg}`}>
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-extrabold uppercase tracking-wider text-indigoPro-600">
            Verified Parent &amp; Teacher Love
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            What Happy Families Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(homepageContent.testimonials || []).map((t) => (
            <div
              key={t.id}
              className="rounded-3xl bg-white border-2 border-amber-200/75 p-6 shadow-card flex flex-col justify-between"
            >
              <div>
                <StarRating rating={t.rating} size="sm" />
                <p className="text-sm font-medium text-slate-700 mt-3 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-amber-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 text-white text-xs font-extrabold flex items-center justify-center shadow-xs">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{t.name}</p>
                  <p className="text-xs font-medium text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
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

      {/* Floating WhatsApp Icon Circle Button (Home Page) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 inline-flex items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl shadow-emerald-700/25 ring-4 ring-white/95 hover:scale-105 active:scale-95 transition-all"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 sm:w-7 sm:h-7 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.6 4.47 1.72 6.41L3.1 28.8l6.55-1.72a12.76 12.76 0 0 0 6.36 1.7h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.44 18.08c-.31.88-1.82 1.68-2.51 1.78-.65.1-1.48.14-2.39-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.26-1.54-2.05-1.54-3.91 0-1.86.98-2.77 1.32-3.15.34-.38.75-.48 1-.48h.72c.23 0 .54-.09.85.65.31.75 1.07 2.61 1.16 2.8.1.19.16.41.03.66-.13.26-.19.41-.38.63-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.62 1.45 1.29 2.68 1.69 3.06 1.88.38.19.6.16.82-.1.22-.26.95-1.1 1.2-1.48.25-.38.51-.31.85-.19.35.13 2.2 1.04 2.58 1.23.38.19.63.28.72.44.1.16.1.91-.21 1.79z" />
        </svg>
      </a>
    </div>
  );
}
