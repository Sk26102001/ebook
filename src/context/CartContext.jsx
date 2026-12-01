import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useEbooks } from './EbookContext';
import { useOrders } from './OrderContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { publishedEbooks } = useEbooks();
  const { validateCoupon } = useOrders();
  const [cartBookIds, setCartBookIds] = useLocalStorage('rv_cart_items', ['ebk-103']);
  const [appliedCouponCode, setAppliedCouponCode] = useLocalStorage('rv_applied_coupon', '');

  const cartItems = useMemo(() => {
    return cartBookIds
      .map((id) => publishedEbooks.find((book) => book.id === id))
      .filter(Boolean);
  }, [cartBookIds, publishedEbooks]);

  const isInCart = (bookId) => cartBookIds.includes(bookId);

  const addToCart = (bookId) => {
    if (cartBookIds.includes(bookId)) {
      return { added: false, alreadyInCart: true };
    }
    setCartBookIds((prev) => [...prev, bookId]);
    return { added: true, alreadyInCart: false };
  };

  const removeFromCart = (bookId) => {
    setCartBookIds((prev) => prev.filter((id) => id !== bookId));
  };

  const clearCart = () => {
    setCartBookIds([]);
    setAppliedCouponCode('');
  };

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0),
    [cartItems]
  );

  const originalTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (Number(item.originalPrice) || Number(item.price) || 0), 0),
    [cartItems]
  );

  const couponResult = useMemo(() => {
    if (!appliedCouponCode || subtotal === 0) {
      return { valid: false, coupon: null, discountAmount: 0, error: null };
    }
    return validateCoupon(appliedCouponCode, subtotal);
  }, [appliedCouponCode, subtotal, validateCoupon]);

  const applyCoupon = (code) => {
    const check = validateCoupon(code, subtotal);
    if (check.valid) {
      setAppliedCouponCode(check.coupon.code);
    }
    return check;
  };

  const removeCoupon = () => setAppliedCouponCode('');

  const discount = couponResult.valid ? couponResult.discountAmount : 0;
  const finalAmount = Math.max(0, subtotal - discount);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount: cartItems.length,
        isInCart,
        addToCart,
        removeFromCart,
        clearCart,
        subtotal,
        originalTotal,
        itemSavings: Math.max(0, originalTotal - subtotal),
        appliedCoupon: couponResult.valid ? couponResult.coupon : null,
        appliedCouponCode,
        discount,
        finalAmount,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
