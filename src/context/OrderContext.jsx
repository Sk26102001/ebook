import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  initialOrders,
  initialTransactions,
  initialDownloads,
  initialCustomers,
  initialCoupons,
  initialSettings,
} from '../data/mockData';
import { generateId } from '../utils/formatters';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useLocalStorage('rv_orders', initialOrders);
  const [transactions, setTransactions] = useLocalStorage('rv_transactions', initialTransactions);
  const [downloads, setDownloads] = useLocalStorage('rv_downloads', initialDownloads);
  const [customers, setCustomers] = useLocalStorage('rv_customers', initialCustomers);
  const [coupons, setCoupons] = useLocalStorage('rv_coupons', initialCoupons);
  const [storedSettings, setSettings] = useLocalStorage('rv_settings', initialSettings);
  const baseSettings =
    storedSettings?.siteName === 'ReadVault'
      ? { ...storedSettings, siteName: initialSettings.siteName, logoText: initialSettings.logoText }
      : storedSettings;
  const settings = {
    ...initialSettings,
    ...baseSettings,
    socialLinks: {
      ...initialSettings.socialLinks,
      ...(baseSettings?.socialLinks || {}),
    },
    socialVisibility: {
      youtube: true,
      facebook: true,
      instagram: true,
      twitter: true,
      linkedin: true,
      ...(baseSettings?.socialVisibility || {}),
    },
  };

  const upsertCustomer = ({ id, name, email, mobile, city }) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    const existing = customers.find((c) => c.email.toLowerCase() === normalizedEmail);
    if (existing) {
      const updated = {
        ...existing,
        name: name || existing.name,
        mobile: mobile || existing.mobile,
        city: city || existing.city,
      };
      setCustomers((prev) => prev.map((c) => (c.id === existing.id ? updated : c)));
      return updated;
    }

    const initials = (name || 'User')
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const created = {
      id: id || generateId('cust').toLowerCase(),
      name: name || 'Reader',
      email: normalizedEmail,
      mobile: mobile || '+91 98000 00000',
      avatarInitials: initials || 'RV',
      status: 'Active',
      joinedAt: new Date().toISOString(),
      city: city || 'India',
    };
    setCustomers((prev) => [created, ...prev]);
    return created;
  };

  const validateCoupon = (rawCode, subtotal) => {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) return { valid: false, error: 'Please enter a coupon code.' };

    const coupon = coupons.find((c) => c.code.toUpperCase() === code);
    if (!coupon) return { valid: false, error: 'Invalid coupon code.' };
    if (!coupon.isActive) return { valid: false, error: 'This coupon is currently inactive.' };

    if (coupon.expiryDate) {
      const expiry = new Date(coupon.expiryDate);
      expiry.setHours(23, 59, 59, 999);
      if (Date.now() > expiry.getTime()) {
        return { valid: false, error: 'This coupon has expired.' };
      }
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return { valid: false, error: 'Coupon usage limit has been reached.' };
    }

    if (subtotal < coupon.minOrderAmount) {
      return {
        valid: false,
        error: `Minimum order of ₹${coupon.minOrderAmount} required for ${coupon.code}.`,
      };
    }

    let discountAmount = 0;
    if (coupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
      if (coupon.maxDiscount > 0) {
        discountAmount = Math.min(discountAmount, coupon.maxDiscount);
      }
    } else {
      discountAmount = coupon.discountValue;
    }
    discountAmount = Math.min(discountAmount, subtotal);

    return { valid: true, coupon, discountAmount };
  };

  const placeMockOrder = ({
    customer,
    items,
    subtotal,
    discount = 0,
    couponCode = null,
    totalAmount,
    paymentMethod = 'UPI (Google Pay)',
    paymentGateway = 'Razorpay',
  }) => {
    const customerRecord = upsertCustomer({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      mobile: customer.mobile,
    });

    const now = new Date().toISOString();
    const orderId = generateId('ORD-2026');
    const transactionId = generateId('TXN-RV');

    const newOrder = {
      id: orderId,
      customerId: customerRecord.id,
      customerName: customerRecord.name,
      customerEmail: customerRecord.email,
      customerMobile: customerRecord.mobile,
      items: items.map((book) => ({
        bookId: book.id,
        title: book.title,
        price: book.price,
        coverImage: book.coverImage,
      })),
      subtotal,
      discount,
      couponCode,
      totalAmount,
      paymentMethod,
      paymentGateway,
      paymentStatus: 'Paid',
      transactionId,
      createdAt: now,
    };

    const newTransaction = {
      id: transactionId,
      orderId,
      customerId: customerRecord.id,
      customerName: customerRecord.name,
      customerEmail: customerRecord.email,
      gateway: paymentGateway,
      method: paymentMethod,
      amount: totalAmount,
      status: 'Success',
      date: now,
    };

    const newDownloads = items.map((book) => ({
      id: generateId('dl').toLowerCase(),
      orderId,
      customerId: customerRecord.id,
      customerName: customerRecord.name,
      customerEmail: customerRecord.email,
      bookId: book.id,
      bookTitle: book.title,
      coverImage: book.coverImage,
      purchaseDate: now,
      downloadCount: 0,
      lastDownloadedAt: null,
      accessEnabled: true,
      history: [],
    }));

    setOrders((prev) => [newOrder, ...prev]);
    setTransactions((prev) => [newTransaction, ...prev]);
    setDownloads((prev) => [...newDownloads, ...prev]);

    if (couponCode) {
      setCoupons((prev) =>
        prev.map((c) =>
          c.code.toUpperCase() === couponCode.toUpperCase()
            ? { ...c, usedCount: (c.usedCount || 0) + 1 }
            : c
        )
      );
    }

    return { order: newOrder, customer: customerRecord };
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, paymentStatus: nextStatus } : o))
    );
    setTransactions((prev) =>
      prev.map((t) =>
        t.orderId === orderId
          ? { ...t, status: nextStatus === 'Paid' ? 'Success' : nextStatus }
          : t
      )
    );

    if (nextStatus === 'Paid') {
      const existingOrderDownloads = downloads.filter((d) => d.orderId === orderId);
      if (existingOrderDownloads.length === 0) {
        const createdDownloads = targetOrder.items.map((item) => ({
          id: generateId('dl').toLowerCase(),
          orderId: targetOrder.id,
          customerId: targetOrder.customerId,
          customerName: targetOrder.customerName,
          customerEmail: targetOrder.customerEmail,
          bookId: item.bookId,
          bookTitle: item.title,
          coverImage: item.coverImage,
          purchaseDate: targetOrder.createdAt,
          downloadCount: 0,
          lastDownloadedAt: null,
          accessEnabled: true,
          history: [],
        }));
        setDownloads((prev) => [...createdDownloads, ...prev]);
      } else {
        setDownloads((prev) =>
          prev.map((d) => (d.orderId === orderId ? { ...d, accessEnabled: true } : d))
        );
      }
    } else if (nextStatus === 'Refunded' || nextStatus === 'Failed') {
      setDownloads((prev) =>
        prev.map((d) => (d.orderId === orderId ? { ...d, accessEnabled: false } : d))
      );
    }
  };

  const recordDownload = (downloadId, format = 'PDF') => {
    const now = new Date().toISOString();
    setDownloads((prev) =>
      prev.map((d) =>
        d.id === downloadId
          ? {
              ...d,
              downloadCount: (d.downloadCount || 0) + 1,
              lastDownloadedAt: now,
              history: [
                { downloadedAt: now, format, device: 'Web Browser (Demo)' },
                ...(d.history || []),
              ],
            }
          : d
      )
    );
  };

  const toggleDownloadAccess = (downloadId) => {
    setDownloads((prev) =>
      prev.map((d) => (d.id === downloadId ? { ...d, accessEnabled: !d.accessEnabled } : d))
    );
  };

  const toggleCustomerStatus = (customerId) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' }
          : c
      )
    );
  };

  const addCoupon = (couponData) => {
    const created = {
      id: generateId('cpn').toLowerCase(),
      code: couponData.code.trim().toUpperCase(),
      discountType: couponData.discountType || 'percentage',
      discountValue: Number(couponData.discountValue) || 0,
      minOrderAmount: Number(couponData.minOrderAmount) || 0,
      maxDiscount: Number(couponData.maxDiscount) || 0,
      expiryDate: couponData.expiryDate,
      usageLimit: Number(couponData.usageLimit) || 100,
      usedCount: 0,
      isActive: couponData.isActive !== undefined ? Boolean(couponData.isActive) : true,
      description: couponData.description || '',
    };
    setCoupons((prev) => [created, ...prev]);
    return created;
  };

  const updateCoupon = (id, updates) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updates,
              code: updates.code ? updates.code.trim().toUpperCase() : c.code,
            }
          : c
      )
    );
  };

  const deleteCoupon = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const toggleCouponStatus = (id) => {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)));
  };

  const updateSettings = (nextSettings) => {
    setSettings((prev) => ({
      ...prev,
      ...nextSettings,
    }));
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        transactions,
        downloads,
        customers,
        coupons,
        settings,
        upsertCustomer,
        validateCoupon,
        placeMockOrder,
        updateOrderStatus,
        recordDownload,
        toggleDownloadAccess,
        toggleCustomerStatus,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        toggleCouponStatus,
        updateSettings,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within OrderProvider');
  return ctx;
}
