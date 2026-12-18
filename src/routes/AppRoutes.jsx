import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import CustomerLayout from '../layouts/CustomerLayout';
import AdminLayout from '../layouts/AdminLayout';
import AdminProtectedRoute from '../components/common/AdminProtectedRoute';
import ProtectedRoute from '../components/common/ProtectedRoute';
import { useAuth } from '../context/AuthContext';

import HomePage from '../pages/public/HomePage';
import BrowseEbooksPage from '../pages/public/BrowseEbooksPage';
import EbookDetailsPage from '../pages/public/EbookDetailsPage';
import CartPage from '../pages/public/CartPage';
import CheckoutPage from '../pages/public/CheckoutPage';
import OrderSuccessPage from '../pages/public/OrderSuccessPage';
import ContactUsPage from '../pages/public/ContactUsPage';
import AboutUsPage from '../pages/public/AboutUsPage';
import PrivacyPolicyPage from '../pages/public/PrivacyPolicyPage';
import TermsConditionsPage from '../pages/public/TermsConditionsPage';
import RefundPolicyPage from '../pages/public/RefundPolicyPage';
import NotFoundPage from '../pages/public/NotFoundPage';

import AdminLoginPage from '../pages/auth/AdminLoginPage';

import DashboardOverviewPage from '../pages/customer/DashboardOverviewPage';
import MyProfilePage from '../pages/customer/MyProfilePage';
import MyOrdersPage from '../pages/customer/MyOrdersPage';
import MyDownloadsPage from '../pages/customer/MyDownloadsPage';
import WishlistPage from '../pages/customer/WishlistPage';

import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminEbooksPage from '../pages/admin/AdminEbooksPage';
import AdminCreateEbookPage from '../pages/admin/AdminCreateEbookPage';
import AdminEditEbookPage from '../pages/admin/AdminEditEbookPage';
import AdminCategoriesPage from '../pages/admin/AdminCategoriesPage';
import AdminOrdersPage from '../pages/admin/AdminOrdersPage';
import AdminCustomersPage from '../pages/admin/AdminCustomersPage';
import AdminTransactionsPage from '../pages/admin/AdminTransactionsPage';
import AdminDownloadsPage from '../pages/admin/AdminDownloadsPage';
import AdminCouponsPage from '../pages/admin/AdminCouponsPage';
import AdminHomepageContentPage from '../pages/admin/AdminHomepageContentPage';
import AdminBundlePdfPage from '../pages/admin/AdminBundlePdfPage';
import AdminReviewsPage from '../pages/admin/AdminReviewsPage';
import AdminReportsPage from '../pages/admin/AdminReportsPage';
import AdminSettingsPage from '../pages/admin/AdminSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  const [navProgress, setNavProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setNavProgress(35);
    const t1 = setTimeout(() => setNavProgress(85), 110);
    const t2 = setTimeout(() => setNavProgress(100), 240);
    const t3 = setTimeout(() => setNavProgress(0), 420);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  if (navProgress === 0) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-[150] h-0.5 bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-brand-600 to-indigoPro-600 transition-all duration-150 ease-out"
        style={{ width: `${navProgress}%` }}
      />
    </div>
  );
}

function OrderSuccessProtectedRoute({ children }) {
  const location = useLocation();
  let lastOrderId = location.state?.orderId || null;
  if (!lastOrderId) {
    try {
      lastOrderId = window.sessionStorage.getItem('rv_last_order_id');
    } catch {
      lastOrderId = null;
    }
  }

  return (
    <ProtectedRoute isAllowed={Boolean(lastOrderId)} redirectTo="/ebooks" preserveFrom={false}>
      {children}
    </ProtectedRoute>
  );
}

function AdminGuestRoute({ children }) {
  const { isAdminAuthenticated, adminUser } = useAuth();
  const location = useLocation();
  const targetFrom = location.state?.from;
  const destination =
    typeof targetFrom === 'string'
      ? targetFrom
      : targetFrom?.pathname
        ? `${targetFrom.pathname}${targetFrom.search || ''}`
        : '/admin/dashboard';

  return (
    <ProtectedRoute
      isAllowed={!(isAdminAuthenticated && adminUser?.email)}
      redirectTo={destination}
      preserveFrom={false}
    >
      {children}
    </ProtectedRoute>
  );
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Customer Storefront */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/ebooks" element={<BrowseEbooksPage />} />
          <Route path="/ebooks/:id" element={<EbookDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/order-success"
            element={
              <OrderSuccessProtectedRoute>
                <OrderSuccessPage />
              </OrderSuccessProtectedRoute>
            }
          />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
        </Route>

        {/* Direct redirect if legacy auth paths are visited */}
        <Route path="/login" element={<Navigate to="/account" replace />} />
        <Route path="/register" element={<Navigate to="/account" replace />} />

        {/* Customer Dashboard (Open directly without user login/register) */}
        <Route path="/account" element={<CustomerLayout />}>
          <Route index element={<Navigate to="/account/orders" replace />} />
          <Route path="profile" element={<MyProfilePage />} />
          <Route path="orders" element={<MyOrdersPage />} />
          <Route path="downloads" element={<MyDownloadsPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
        </Route>

        {/* Admin Auth (Redirects straight to Admin Dashboard if already signed in) */}
        <Route
          path="/admin/login"
          element={
            <AdminGuestRoute>
              <AdminLoginPage />
            </AdminGuestRoute>
          }
        />

        {/* Admin Management Panel (All /admin/* routes protected) */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="ebooks" element={<AdminEbooksPage />} />
          <Route path="ebooks/create" element={<AdminCreateEbookPage />} />
          <Route path="ebooks/:id/edit" element={<AdminEditEbookPage />} />
          <Route path="bundle-pdf" element={<AdminBundlePdfPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="customers" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="transactions" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="downloads" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="coupons" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="content" element={<AdminHomepageContentPage />} />
          <Route path="reviews" element={<AdminReviewsPage />} />
          <Route path="reports" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>

        {/* 404 */}
        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
