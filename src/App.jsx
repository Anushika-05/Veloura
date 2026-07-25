import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import SplashScreen from './components/SplashScreen';

// Pages
import LandingPage from './pages/LandingPage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AuthPage from './pages/AuthPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import SupportPage from './pages/SupportPage';
import WishlistPage from './pages/WishlistPage';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        {showSplash ? (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        ) : (
          <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white flex flex-col transition-colors duration-300">
            {/* Header Megamenu */}
            <Navbar />

            {/* Main page stage */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/products" element={<ProductListPage />} />
                <Route path="/search" element={<ProductListPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/help" element={<SupportPage />} />
                <Route path="/static/:policyId" element={<SupportPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Visual Directory Footer */}
            <Footer />

            {/* Toast notifications */}
            <ToastContainer />
          </div>
        )}
      </Router>
    </ShopProvider>
  );
}
