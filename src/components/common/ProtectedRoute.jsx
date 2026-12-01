import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * Reusable route guard component.
 * Redirects unauthenticated or unauthorized visitors to `redirectTo`,
 * optionally preserving the attempted location in router state for post-action return.
 */
export default function ProtectedRoute({
  isAllowed,
  redirectTo = '/',
  preserveFrom = true,
  children,
}) {
  const location = useLocation();

  if (!isAllowed) {
    return (
      <Navigate
        to={redirectTo}
        replace
        state={preserveFrom ? { from: location } : undefined}
      />
    );
  }

  return <>{children}</>;
}
