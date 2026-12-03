import React, { useState, useEffect } from 'react';
import { NavLink, Link, Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  FolderTree,
  ShoppingBag,
  Users,
  CreditCard,
  Download,
  TicketPercent,
  LayoutTemplate,
  MessageSquareText,
  BarChart3,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/common/ConfirmDialog';
import SEO from '../components/common/SEO';
import BrandLogo from '../components/common/BrandLogo';
import { useMobileDrawer } from '../hooks/useMobileDrawer';

const ADMIN_NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/ebooks', label: 'E-Books', icon: BookOpen, end: true },
  { to: '/admin/ebooks/create', label: 'Add New E-Book', icon: PlusCircle },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/transactions', label: 'Transactions', icon: CreditCard },

  { to: '/admin/coupons', label: 'Coupons & Discounts', icon: TicketPercent },
  { to: '/admin/content', label: 'Homepage Management', icon: LayoutTemplate },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquareText },

  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

const ROUTE_TITLES = {
  '/admin/dashboard': 'Dashboard',
  '/admin/ebooks': 'E-Books',
  '/admin/ebooks/create': 'Add New E-Book',
  '/admin/categories': 'Categories',
  '/admin/orders': 'Orders',
  '/admin/customers': 'Customers',
  '/admin/transactions': 'Transactions',
  '/admin/downloads': 'Downloads',
  '/admin/coupons': 'Coupons & Discounts',
  '/admin/content': 'Homepage Management',
  '/admin/reviews': 'Reviews',
  '/admin/reports': 'Reports & Analytics',
  '/admin/settings': 'Settings',
};

export default function AdminLayout() {
  const { adminUser, isAdminAuthenticated, logoutAdmin } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  useMobileDrawer(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  const currentTitle = location.pathname.includes('/edit')
    ? 'Edit E-Book'
    : ROUTE_TITLES[location.pathname] || 'Admin Panel';

  const handleLogout = () => {
    logoutAdmin();
    toast.info('Logged out from Admin Panel.');
    navigate('/admin/login');
  };

  const SidebarContent = ({ mobile = false }) => (
    <div className="flex flex-col h-full bg-slate-950 text-slate-300">
      <div className="h-16 px-5 border-b border-slate-800/80 flex items-center justify-between shrink-0">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5 text-white min-w-0">
          <BrandLogo className="w-9 h-9 rounded-full shadow-sm ring-1 ring-white/15 shrink-0" />
          <div className="min-w-0">
            <span className="text-xs font-extrabold tracking-tight block leading-tight truncate">
              Educational Downloadable Ebook
            </span>
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">
              Admin Management SaaS
            </span>
          </div>
        </Link>
        {mobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white shrink-0"
            aria-label="Close admin sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => mobile && setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all ${isActive
                  ? 'bg-indigoPro-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-800/80 space-y-1 shrink-0">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900"
        >
          <ExternalLink className="w-4 h-4" />
          View Storefront
        </Link>
        <button
          type="button"
          onClick={() => setLogoutConfirm(true)}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-950/60 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      <SEO
        title={`${currentTitle} — Admin Console`}
        description="Educational Downloadable Ebook admin management panel."
        noIndex
      />
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 shrink-0"
              aria-label="Open admin sidebar"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm truncate">
              <Link
                to="/admin/dashboard"
                className="text-slate-500 hover:text-indigoPro-600 font-medium"
              >
                Admin
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-bold text-slate-900 truncate">{currentTitle}</span>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brand-600" />
              Storefront
            </Link>
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-indigoPro-600 text-white text-xs font-bold flex items-center justify-center">
                {adminUser?.name?.slice(0, 2).toUpperCase() || 'AD'}
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-bold text-slate-900 leading-none">{adminUser?.name}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{adminUser?.role || 'Admin'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Admin sidebar">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/60"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full max-h-dvh shadow-2xl overflow-hidden">
            <SidebarContent mobile />
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={logoutConfirm}
        onClose={() => setLogoutConfirm(false)}
        onConfirm={handleLogout}
        title="Logout from Admin Panel?"
        message="You will be redirected to the admin login screen."
        confirmText="Logout"
      />
    </div>
  );
}
