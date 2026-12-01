import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { OrderProvider } from './context/OrderContext';
import { EbookProvider } from './context/EbookContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { CartProvider } from './context/CartContext';
import Preloader from './components/common/Preloader';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <OrderProvider>
          <EbookProvider>
            <AuthProvider>
              <WishlistProvider>
                <CartProvider>
                  <Preloader />
                  <AppRoutes />
                </CartProvider>
              </WishlistProvider>
            </AuthProvider>
          </EbookProvider>
        </OrderProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
