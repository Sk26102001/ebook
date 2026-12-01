import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useOrders } from './OrderContext';

const AuthContext = createContext(null);

const DEFAULT_CUSTOMER = {
  id: 'cust-1',
  name: 'Aarav Sharma',
  email: 'aarav@example.com',
  mobile: '+91 98765 43210',
  city: 'Bengaluru, Karnataka',
  avatarInitials: 'AS',
};

export function AuthProvider({ children }) {
  const { upsertCustomer } = useOrders();
  const [storedCustomer, setStoredCustomer] = useLocalStorage(
    'rv_customer_user',
    DEFAULT_CUSTOMER
  );
  const customerUser = storedCustomer || DEFAULT_CUSTOMER;

  const [adminUser, setAdminUser] = useLocalStorage('rv_admin_user', null);

  const ensureCustomerSessionForCheckout = ({ name, email, mobile }) => {
    const record = upsertCustomer({ name, email, mobile });
    const session = {
      id: record.id,
      name: record.name,
      email: record.email,
      mobile: record.mobile,
      city: record.city || 'India',
      avatarInitials: record.avatarInitials,
    };
    setStoredCustomer(session);
    return session;
  };

  const updateCustomerProfile = ({ name, email, mobile, city }) => {
    const updated = upsertCustomer({
      id: customerUser?.id,
      name,
      email: email || customerUser?.email,
      mobile,
      city,
    });
    const session = {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      mobile: updated.mobile,
      city: updated.city,
      avatarInitials: updated.avatarInitials,
    };
    setStoredCustomer(session);
    return session;
  };

  const loginAdmin = ({ email, password }) => {
    const normalized = (email || '').trim().toLowerCase();
    if (!normalized || !password) {
      return { success: false, error: 'Email and password are required.' };
    }
    if (password.length < 4) {
      return { success: false, error: 'Invalid credentials. Try Admin@123.' };
    }
    const session = {
      id: 'adm-1',
      name: normalized.includes('admin') ? 'Siddharth Mehta' : normalized.split('@')[0],
      email: normalized,
      role: 'Super Admin',
    };
    setAdminUser(session);
    return { success: true, admin: session };
  };

  const updateAdminProfile = ({ name, email }) => {
    if (!adminUser) return;
    setAdminUser({ ...adminUser, name, email });
  };

  const logoutAdmin = () => {
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        customerUser,
        ensureCustomerSessionForCheckout,
        updateCustomerProfile,
        adminUser,
        isAdminAuthenticated: Boolean(adminUser),
        loginAdmin,
        updateAdminProfile,
        logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
