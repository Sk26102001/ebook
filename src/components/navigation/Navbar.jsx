import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Tag,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useEbooks } from '../../context/EbookContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useOrders } from '../../context/OrderContext';
import { formatPrice } from '../../utils/formatters';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { activeCategories, publishedEbooks, homepageContent } = useEbooks();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { settings } = useOrders();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  const searchResults = searchQuery.trim()
    ? publishedEbooks
      .filter(
        (b) =>
          b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 5)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchFocused(false);
    if (searchQuery.trim()) {
      navigate(`/ebooks?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/ebooks');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-b-2 border-amber-200/70 shadow-xs">
      {/* Top Playful Announcement Strip */}
      {/* <div className="bg-gradient-to-r from-cyan-600 via-teal-500 to-indigo-600 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="truncate font-bold text-white drop-shadow-xs">
            {homepageContent.announcementText}
          </p>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-[11px] font-bold">
            <Link to="/about" className="text-cyan-50 hover:text-amber-200 transition-colors">
              About Us
            </Link>
            <span className="text-white/50">|</span>
            <Link to="/contact" className="text-cyan-50 hover:text-amber-200 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div> */}

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-6">
          {/* Mobile menu toggle + Brand */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-2xl text-slate-700 hover:bg-amber-100/70 shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
              <BrandLogo className="w-9 h-9 sm:w-11 sm:h-11 rounded-full shadow-sm ring-2 ring-amber-200 group-hover:scale-105 group-hover:rotate-3 transition-transform shrink-0" />
              <div className="min-w-0">
                <span className="font-display text-[13px] sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 block leading-tight line-clamp-2 sm:line-clamp-1 max-w-[175px] sm:max-w-[270px] lg:max-w-[300px] xl:max-w-none">
                  {settings.siteName || 'Educational Downloadable Ebook'}
                </span>
                <span className="hidden sm:block text-[10px] font-extrabold uppercase tracking-widest text-cyan-600 mt-0.5">
                  Kids Coloring &amp; PDF Library
                </span>
              </div>
            </Link>
          </div>

          {/* Central Live Search Bar (Desktop lg+) */}
          <div ref={searchRef} className="hidden lg:block flex-1 min-w-0 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-cyan-600 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search kids coloring PDFs, animals, activities, books..."
                className="w-full pl-11 pr-24 py-2.5 rounded-full bg-amber-50/70 border-2 border-amber-200/80 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-xs font-extrabold shadow-xs transition-all"
              >
                Search
              </button>
            </form>

            <AnimatePresence>
              {searchFocused && searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white rounded-3xl border-2 border-amber-200/80 shadow-2xl overflow-hidden z-50"
                >
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-amber-100">
                      {searchResults.map((book) => (
                        <Link
                          key={book.id}
                          to={`/ebooks/${book.id}`}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-amber-50/60 transition-colors"
                        >
                          <img
                            src={book.coverImage}
                            alt={book.title}
                            className="w-10 h-13 object-cover rounded-lg shadow-xs shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {book.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {book.author} • {book.category}
                            </p>
                          </div>
                          <span className="text-sm font-extrabold text-brand-600 shrink-0">
                            {formatPrice(book.price)}
                          </span>
                        </Link>
                      ))}
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 text-xs font-extrabold text-cyan-700 hover:bg-cyan-50/70 transition-colors"
                      >
                        View all matching results for "{searchQuery}" →
                      </button>
                    </div>
                  ) : (
                    <div className="p-5 text-center text-sm text-slate-500">
                      No coloring books matched "{searchQuery}". Try another keyword.
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Utility Actions (Wishlist & Cart only — no user login/account menu) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/account/wishlist"
              className="relative p-2 sm:px-3.5 sm:py-2 rounded-full bg-rose-50/80 hover:bg-rose-100 border border-rose-200/80 text-rose-700 transition-colors inline-flex items-center gap-1.5"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-brand-600" />
              <span className="hidden xl:inline text-xs font-extrabold">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 sm:static sm:ml-0.5 min-w-[20px] h-[20px] px-1 rounded-full bg-brand-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative p-2 sm:px-3.5 sm:py-2 rounded-full bg-cyan-50/90 hover:bg-cyan-100 border border-cyan-200 text-cyan-800 transition-colors inline-flex items-center gap-1.5"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-700" />
              <span className="hidden xl:inline text-xs font-extrabold">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 sm:static sm:ml-0.5 min-w-[20px] h-[20px] px-1 rounded-full bg-cyan-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile & Tablet Search Bar */}
        <form onSubmit={handleSearchSubmit} className="lg:hidden pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-cyan-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coloring books, animals, kids PDFs..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-amber-50/70 border-2 border-amber-200/80 text-sm focus:bg-white focus:outline-none focus:border-cyan-400"
            />
          </div>
        </form>
      </div>

      {/* Playful Horizontal Category Navigation Strip */}
      <div className="border-t border-amber-100 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-0.5 xl:gap-1 overflow-x-auto no-scrollbar py-2 text-[11px] xl:text-xs font-bold">
            <Link
              to="/ebooks"
              className="px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs transition-colors shrink-0"
            >
              All PDFs
            </Link>
            {activeCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/ebooks?category=${cat.id}`}
                className="px-2 py-1.5 rounded-full whitespace-nowrap text-slate-700 hover:text-cyan-700 hover:bg-cyan-50 transition-colors shrink-0"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              to="/ebooks?maxPrice=199"
              className="ml-auto inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap bg-amber-100 border border-amber-200 text-amber-900 hover:bg-amber-200 transition-colors shrink-0"
            >
              <Tag className="w-3.5 h-3.5 text-amber-700" />
              Under ₹199
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Slide-Over Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/50"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 w-80 max-w-[85vw] bg-[#FFFDF7] h-full shadow-2xl flex flex-col overflow-y-auto"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-amber-100 bg-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogo className="w-8 h-8 rounded-full shadow-xs" />
                  <span className="font-display font-bold text-slate-900 truncate">{settings.siteName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full text-slate-500 hover:bg-amber-100/70"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-6 flex-1">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700 mb-2">
                    Explore Kids PDFs
                  </p>
                  <div className="space-y-1">
                    <Link
                      to="/"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      Homepage
                    </Link>
                    <Link
                      to="/ebooks"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      Explore All PDF Books
                    </Link>
                    {activeCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/ebooks?category=${cat.id}`}
                        className="block px-3 py-2 rounded-2xl text-sm font-semibold text-slate-600 hover:bg-cyan-50"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border-t border-amber-100 pt-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700 mb-2">
                    Quick Links
                  </p>
                  <div className="space-y-1">
                    <Link
                      to="/account/downloads"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      My PDF Downloads
                    </Link>
                    <Link
                      to="/account/wishlist"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      Saved Wishlist
                    </Link>
                    <Link
                      to="/cart"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      Shopping Cart
                    </Link>
                    <Link
                      to="/admin/dashboard"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-indigoPro-600 hover:bg-indigo-50"
                    >
                      Admin Management Panel
                    </Link>
                  </div>
                </div>

                <div className="border-t border-amber-100 pt-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700 mb-2">
                    Company &amp; Policies
                  </p>
                  <div className="space-y-1">
                    <Link
                      to="/about"
                      className="block px-3 py-2 rounded-2xl text-sm text-slate-600 hover:bg-amber-100/60"
                    >
                      About Us
                    </Link>
                    <Link
                      to="/contact"
                      className="block px-3 py-2 rounded-2xl text-sm text-slate-600 hover:bg-amber-100/60"
                    >
                      Contact Us
                    </Link>
                    <Link
                      to="/privacy-policy"
                      className="block px-3 py-2 rounded-2xl text-sm text-slate-600 hover:bg-amber-100/60"
                    >
                      Privacy Policy
                    </Link>
                    <Link
                      to="/terms-and-conditions"
                      className="block px-3 py-2 rounded-2xl text-sm text-slate-600 hover:bg-amber-100/60"
                    >
                      Terms &amp; Conditions
                    </Link>
                    <Link
                      to="/refund-policy"
                      className="block px-3 py-2 rounded-2xl text-sm text-slate-600 hover:bg-amber-100/60"
                    >
                      Refund Policy
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
