import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Instagram, Twitter, Facebook, ArrowRight, ShieldCheck, Landmark, RotateCcw, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Footer() {
  const { showToast } = useShop();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Thank you for subscribing to veloura Exclusive newsletter!', 'success');
      setEmail('');
    }
  };

  return (
    <footer id="app-footer" className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      
      {/* Upper Features Bar */}
      <div className="border-b border-zinc-200 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-white dark:bg-zinc-900 rounded-full shadow-sm text-zinc-900 dark:text-white">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Complimentary Shipping</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5">Complimentary express shipping on all orders over $150.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-white dark:bg-zinc-900 rounded-full shadow-sm text-zinc-900 dark:text-white">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Hassle-Free Returns</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5">Easy 30-day exchange/return policies across major brands.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-white dark:bg-zinc-900 rounded-full shadow-sm text-zinc-900 dark:text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Secured Payments</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5">256-bit AES encryption keeps credentials fully secure.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-white dark:bg-zinc-900 rounded-full shadow-sm text-zinc-900 dark:text-white">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Flexible EMI</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5">Easy low-interest EMIs available on credit cards.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
        
        {/* About & Branding */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="text-xl font-bold tracking-wider text-zinc-950 dark:text-white flex items-center gap-1">
            <span>⚡</span> LUXE
          </Link>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-sm">
            LUXE is a premier shopping workspace offering authentic, high-fidelity apparel, electronics, active gear, and luxury accessories curated from the absolute finest labels worldwide.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Directory Links */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">Directory</h4>
          <ul className="space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
            <li><Link to="/search?category=fashion" className="hover:text-zinc-950 dark:hover:text-white transition">Fashion Hub</Link></li>
            <li><Link to="/search?category=electronics" className="hover:text-zinc-950 dark:hover:text-white transition">Audio & Gadgets</Link></li>
            <li><Link to="/search?category=footwear" className="hover:text-zinc-950 dark:hover:text-white transition">Footwear Range</Link></li>
            <li><Link to="/search?category=accessories" className="hover:text-zinc-950 dark:hover:text-white transition">Luxury Watches</Link></li>
            <li><Link to="/admin" className="hover:text-zinc-950 dark:hover:text-white font-semibold text-amber-600 dark:text-amber-400 transition">Admin Console</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">Customer Help</h4>
          <ul className="space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
            <li><Link to="/help" className="hover:text-zinc-950 dark:hover:text-white transition">Support & FAQ</Link></li>
            <li><Link to="/static/shipping" className="hover:text-zinc-950 dark:hover:text-white transition">Shipping Policy</Link></li>
            <li><Link to="/static/returns" className="hover:text-zinc-950 dark:hover:text-white transition">Returns & Refund</Link></li>
            <li><Link to="/static/terms" className="hover:text-zinc-950 dark:hover:text-white transition">Terms & Conditions</Link></li>
            <li><Link to="/static/privacy" className="hover:text-zinc-950 dark:hover:text-white transition">Privacy Guidelines</Link></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">Newsletter</h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Subscribe to receive priority product launches and exclusive promo codes.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="email"
                required
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-3 pr-8 py-2 text-xs border border-zinc-200 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-zinc-950 dark:focus:ring-white"
              />
              <Mail className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              className="p-2 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 rounded-xl transition"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom Credentials */}
      <div className="border-t border-zinc-200 dark:border-zinc-900 py-6 bg-zinc-100/50 dark:bg-zinc-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 LUXE E-Commerce Workspace. All rights reserved.</p>
          
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold tracking-wider">Accepted:</span>
            <div className="flex gap-1">
              {['Visa', 'MC', 'Amex', 'UPI', 'ApplePay'].map(method => (
                <span key={method} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 rounded text-[10px] text-zinc-600 dark:text-zinc-400 font-medium">
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
