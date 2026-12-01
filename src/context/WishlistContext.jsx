import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useLocalStorage('rv_wishlist', ['ebk-103', 'ebk-105']);

  const isInWishlist = (bookId) => wishlistIds.includes(bookId);

  const toggleWishlist = (bookId) => {
    const exists = wishlistIds.includes(bookId);
    setWishlistIds((prev) => (exists ? prev.filter((id) => id !== bookId) : [bookId, ...prev]));
    return !exists;
  };

  const removeFromWishlist = (bookId) => {
    setWishlistIds((prev) => prev.filter((id) => id !== bookId));
  };

  const clearWishlist = () => setWishlistIds([]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: wishlistIds.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
