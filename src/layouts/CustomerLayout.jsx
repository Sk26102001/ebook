import React, { useState, useEffect } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Package,
  Download,
  Heart,
  ShoppingCart,
  ArrowLeft,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import SEO from '../components/common/SEO';
import BrandLogo from '../components/common/BrandLogo';
import { useMobileDrawer } from '../hooks/useMobileDrawer';

const NAV_LINKS = [
  { to: '/account', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/account/orders', label: 'My Orders', icon: Package },
  { to: '/account/downloads', label: 'My Downloads', icon: Download },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/profile', label: 'My Profile', icon: User },
];

export default function CustomerLayout() {
  const location = useLocation();
  const { customerUser } = useAuth();
  const { cartCount } = useCart();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useMobileDrawer(sidebarOpen, () => setSidebarOpen(false));

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const SidebarNav = ({ mobile = false }) => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-600 to-rose-700 text-white font-extrabold text-sm flex items-center justify-center shadow-sm">
            {customerUser.avatarInitials || 'RV'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-900 truncate">{customerUser.name}</p>
            <p className="text-xs text-slate-500 truncate">{customerUser.email}</p>
          </div>
        </div>
      </div>

      <nav className="p-3 space-y-1 flex-1">
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => mobile && setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-100 space-y-1">
        <Link
          to="/ebooks"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bookstore
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col">
      <SEO
        title="My Account & Digital Library"
        description="Access your purchased children's coloring PDFs, e-books, order history, wishlist, and instant downloads."
        noIndex
      />
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#FFFDF7]/95 backdrop-blur-md border-b-2 border-amber-200/70 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 shrink-0"
            aria-label="Open account navigation"
            aria-expanded={sidebarOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link
            to="/"
            aria-label="Educational Downloadable Ebook"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0"
          >
            <BrandLogo className="w-9 h-9 rounded-full shadow-xs shrink-0" />
            <span className="hidden md:inline text-base font-extrabold text-slate-900 leading-tight line-clamp-1">
              Educational Downloadable Ebook
            </span>
          </Link>
          {/* <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
            Customer Dashboard
          </span> */}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/ebooks"
            className="hidden sm:inline-flex text-xs font-bold text-slate-600 hover:text-brand-600 px-3 py-2 rounded-xl hover:bg-slate-100 whitespace-nowrap"
          >
            Browse E-Books
          </Link>
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" />
            Cart ({cartCount})
          </Link>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden sticky top-24">
          <SidebarNav />
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9 min-w-0">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Account navigation">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50"
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-white h-full max-h-dvh shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 shrink-0">
              <span className="font-bold text-slate-900 text-sm">My Account</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 shrink-0"
                aria-label="Close account navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <SidebarNav mobile />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
