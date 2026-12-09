import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  LayoutDashboard,
  Package,
  Download,
  Menu,
  X,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import CategoryScrollerBar from './CategoryScrollerBar';
import { useEbooks } from '../../context/EbookContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useOrders } from '../../context/OrderContext';
import { useMobileDrawer } from '../../hooks/useMobileDrawer';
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
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const mobileSearchInputRef = useRef(null);
  const userMenuRef = useRef(null);

  useMobileDrawer(mobileMenuOpen, () => setMobileMenuOpen(false));

  useEffect(() => {
    const handleClickOutside = (e) => {
      const inDesktopSearch = desktopSearchRef.current?.contains(e.target);
      const inMobileSearch = mobileSearchRef.current?.contains(e.target);
      const inUserMenu = userMenuRef.current?.contains(e.target);
      if (!inDesktopSearch) {
        setSearchFocused(false);
      }
      if (!inMobileSearch) {
        setMobileSearchOpen(false);
      }
      if (!inUserMenu) {
        setUserMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setSearchFocused(false);
        setMobileSearchOpen(false);
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    setSearchFocused(false);
    setUserMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileSearchInputRef.current?.focus();
    }
  }, [mobileSearchOpen]);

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
    setMobileSearchOpen(false);
    if (searchQuery.trim()) {
      navigate(`/ebooks?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/ebooks');
    }
  };

  const renderSearchSuggestions = () => (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      className="absolute left-0 right-0 md:right-auto md:w-full md:min-w-[360px] top-full mt-2 bg-white rounded-3xl border-2 border-amber-200/80 shadow-2xl overflow-hidden z-50"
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
            View all matching results for &quot;{searchQuery}&quot; →
          </button>
        </div>
      ) : (
        <div className="p-5 text-center text-sm text-slate-500">
          No coloring books matched &quot;{searchQuery}&quot;. Try another keyword.
        </div>
      )}
    </motion.div>
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-amber-200/70 shadow-xs">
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
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {mobileSearchOpen ? (
            <div ref={mobileSearchRef} className="md:hidden h-16 flex items-center gap-2 relative">
              <form onSubmit={handleSearchSubmit} className="flex-1 min-w-0 relative">
                <Search className="w-4 h-4 text-cyan-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={mobileSearchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search coloring PDFs, animals..."
                  className="w-full pl-9 pr-20 py-2 rounded-full bg-amber-50/80 border-2 border-amber-200/90 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-xs font-extrabold shadow-xs transition-all"
                >
                  Search
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen(false);
                  setSearchFocused(false);
                }}
                className="p-2 rounded-full bg-amber-50/90 hover:bg-amber-100 border border-amber-200 text-slate-700 shrink-0"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {searchQuery.trim().length > 0 && renderSearchSuggestions()}
              </AnimatePresence>
            </div>
          ) : null}

          <div className={`${mobileSearchOpen ? 'hidden md:grid' : 'grid'} grid-cols-[1fr_auto_1fr] h-16 md:h-[78px] items-center gap-2 sm:gap-4`}>
            {/* Left: Mobile Menu Toggle (Tablet/Mobile) & Live Search Bar (Desktop lg+) */}
            <div className="flex items-center justify-start min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 sm:p-2 -ml-1 rounded-2xl text-black md:text-slate-700 hover:bg-slate-100 md:hover:bg-amber-100/70 shrink-0"
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-[22px] h-[22px] md:w-5 md:h-5" />
              </button>

              {/* Live Search Bar (Desktop lg+) */}
              <div ref={desktopSearchRef} className="hidden lg:block w-full max-w-[310px] xl:max-w-[360px] relative">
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
                    placeholder="Search kids coloring PDFs, books..."
                    className="w-full pl-11 pr-20 py-2 rounded-full bg-amber-50/70 border-2 border-amber-200/80 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white text-xs font-extrabold shadow-xs transition-all"
                  >
                    Search
                  </button>
                </form>

                <AnimatePresence>
                  {searchFocused && searchQuery.trim().length > 0 && renderSearchSuggestions()}
                </AnimatePresence>
              </div>
            </div>

            {/* Center: Centered Brand Logo (All Viewports: Mobile, Tablet & Laptop/Desktop) */}
            <div className="justify-self-center shrink-0">
              <Link
                to="/"
                aria-label={settings.siteName || 'Educational Downloadable Ebook'}
                className="flex flex-col items-center justify-center group text-center"
              >
                <BrandLogo className="w-10 h-10 md:w-11 md:h-11 rounded-full shadow-sm ring-2 ring-amber-200 group-hover:scale-105 group-hover:rotate-3 transition-transform shrink-0" />
                <span className="hidden md:block font-display text-xs lg:text-[13px] font-bold tracking-tight text-slate-900 leading-none mt-1 whitespace-nowrap">
                  {settings.siteName || 'Educational Downloadable Ebook'}
                </span>
              </Link>
            </div>

            {/* Right Utility Actions: Mobile = Black Search & Cart only; Tablet/Desktop = Wishlist, Cart & Profile */}
            <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  setMobileSearchOpen(true);
                  setSearchFocused(true);
                }}
                className="md:hidden relative p-1.5 rounded-full bg-transparent hover:bg-slate-100/80 text-black transition-colors inline-flex items-center justify-center"
                aria-label="Search coloring books"
                aria-expanded={mobileSearchOpen}
              >
                <Search className="w-[22px] h-[22px] text-black" strokeWidth={2.1} />
              </button>

              <Link
                to="/account/wishlist"
                className="hidden md:inline-flex relative px-3.5 py-2 rounded-full bg-rose-50/80 hover:bg-rose-100 border border-rose-200/80 text-rose-700 transition-colors items-center gap-1.5"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 text-brand-600" />
                <span className="hidden xl:inline text-xs font-extrabold">Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="ml-0.5 min-w-[20px] h-[20px] px-1 rounded-full bg-brand-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative p-1.5 md:px-3.5 md:py-2 rounded-full bg-transparent md:bg-cyan-50/90 hover:bg-slate-100/80 md:hover:bg-cyan-100 md:border md:border-cyan-200 text-black md:text-cyan-800 transition-colors inline-flex items-center gap-1.5"
                aria-label="Shopping Cart"
              >
                <ShoppingCart className="w-[22px] h-[22px] md:w-5 md:h-5 text-black md:text-cyan-700" strokeWidth={2.1} />
                <span className="hidden xl:inline text-xs font-extrabold">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 md:static md:ml-0.5 min-w-[18px] h-[18px] md:min-w-[20px] md:h-[20px] px-1 rounded-full bg-black md:bg-cyan-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Profile / Account Pages Menu (Tablet/Desktop md+ only; mobile uses drawer) */}
              <div ref={userMenuRef} className="hidden md:block relative">
                <button
                  type="button"
                  onClick={() => {
                    setSearchFocused(false);
                    setUserMenuOpen((prev) => !prev);
                  }}
                  aria-label="User profile and account"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  className="relative p-2 sm:px-3.5 sm:py-2 rounded-full bg-indigo-50/90 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 transition-colors inline-flex items-center gap-1.5"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-700" />
                  {/* <span className="hidden xl:inline text-xs font-extrabold">Profile</span> */}
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      role="menu"
                      aria-label="User account links"
                      className="absolute right-0 top-full mt-2 w-52 bg-white rounded-3xl border-2 border-amber-200/80 shadow-2xl p-2 z-50"
                    >
                      <Link
                        to="/account/profile"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 hover:bg-amber-100/60 transition-colors"
                      >
                        <User className="w-4 h-4 text-indigo-600 shrink-0" />
                        My Profile
                      </Link>
                      <Link
                        to="/account"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 hover:bg-amber-100/60 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-cyan-600 shrink-0" />
                        Account Overview
                      </Link>
                      <Link
                        to="/account/orders"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 hover:bg-amber-100/60 transition-colors"
                      >
                        <Package className="w-4 h-4 text-amber-600 shrink-0" />
                        My Orders
                      </Link>
                      <Link
                        to="/account/downloads"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 hover:bg-amber-100/60 transition-colors"
                      >
                        <Download className="w-4 h-4 text-emerald-600 shrink-0" />
                        My Downloads
                      </Link>
                      <Link
                        to="/account/wishlist"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="md:hidden flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-bold text-slate-800 hover:bg-amber-100/60 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Heart className="w-4 h-4 text-brand-600 shrink-0" />
                          Saved Wishlist
                        </span>
                        {wishlistCount > 0 && (
                          <span className="min-w-[20px] h-[20px] px-1 rounded-full bg-brand-600 text-white text-[10px] font-extrabold inline-flex items-center justify-center">
                            {wishlistCount}
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Tablet Search Bar (md to < lg; hidden on mobile since search moved to header slot) */}
          <form onSubmit={handleSearchSubmit} className="hidden md:block lg:hidden pb-3">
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

        {/* Controllable Continuous Auto-Scrolling Category Strip */}
        <CategoryScrollerBar activeCategories={activeCategories} />
      </header>

      {/* Mobile Slide-Over Menu (rendered outside backdrop-blur header so fixed positioning spans the full viewport) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile navigation">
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
              className="relative z-10 w-80 max-w-[85vw] bg-white h-full max-h-dvh shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-amber-100 bg-white shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogo className="w-8 h-8 rounded-full shadow-xs shrink-0" />
                  <span className="font-display font-bold text-slate-900 truncate">{settings.siteName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full text-slate-500 hover:bg-amber-100/70 shrink-0"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-6 flex-1 overflow-y-auto overscroll-contain">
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
                      to="/account/profile"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/account"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      Account Overview
                    </Link>
                    <Link
                      to="/account/downloads"
                      className="block px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      My PDF Downloads
                    </Link>
                    <Link
                      to="/account/wishlist"
                      className="flex items-center justify-between px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      <span>Saved Wishlist</span>
                      {wishlistCount > 0 && (
                        <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-brand-600 text-white text-[11px] font-extrabold inline-flex items-center justify-center">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>
                    <Link
                      to="/cart"
                      className="flex items-center justify-between px-3 py-2 rounded-2xl text-sm font-bold text-slate-800 hover:bg-amber-100/60"
                    >
                      <span>Shopping Cart</span>
                      {cartCount > 0 && (
                        <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-cyan-600 text-white text-[11px] font-extrabold inline-flex items-center justify-center">
                          {cartCount}
                        </span>
                      )}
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
    </>
  );
}
