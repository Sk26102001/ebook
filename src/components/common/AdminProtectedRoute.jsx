import React from 'react';
import { useAuth } from '../../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

/**
 * Guard component for admin routes.
 * Redirects unauthenticated visitors to `/admin/login` while preserving the attempted URL.
 */
const AdminProtectedRoute = ({ children }) => {
  const { isAdminAuthenticated, adminUser } = useAuth();
  const hasValidAdminSession = Boolean(isAdminAuthenticated && adminUser?.email);

  return (
    <ProtectedRoute isAllowed={hasValidAdminSession} redirectTo="/admin/login" preserveFrom>
      {children}
    </ProtectedRoute>
  );
};

export default AdminProtectedRoute;
