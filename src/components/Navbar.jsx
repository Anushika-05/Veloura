import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Sun, Moon, Globe, DollarSign, Bell, ChevronDown, LogOut, Check, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, PRODUCTS } from '../data/dummyData';

export default function Navbar() {
  const {
    darkMode,
    toggleDarkMode,
    language,
    setLanguage,
    currency,
    setCurrency,
    user,
    logout,
    cart,
    wishlist,
    notifications,
    markAllNotificationsRead
  } = useShop();

  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const suggestionsRef = useRef(null);
  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  // Filter products for search autocomplete suggestions
  const filteredSuggestions = searchQuery.trim()
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (pName) => {
    setSearchQuery(pName);
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(pName)}`);
  };

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotificationMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full bg-white/95 dark:bg-zinc-950/98 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link to="/" id="nav-logo" className="text-xl font-black tracking-wider text-zinc-950 dark:text-white flex items-center gap-1.5 font-sans hover:opacity-90 transition-opacity">
              <span className="text-2xl text-amber-500 animate-pulse">⚡</span>
              <span className="bg-gradient-to-r from-zinc-950 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">VELOURA</span>
            </Link>

            {/* Desktop Navigation / Mega Menu Trigger */}
            <nav className="hidden lg:flex items-center gap-6">
              <div 
                className="relative"
                onMouseEnter={() => setShowMegaMenu(true)}
                onMouseLeave={() => setShowMegaMenu(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white py-2">
                  Shop Categories <ChevronDown className="w-4 h-4" />
                </button>

                {/* Mega Menu Dropdown */}
                {showMegaMenu && (
                  <div className="absolute top-full left-0 w-[420px] glass-panel sleek-shadow-md rounded-2xl p-6 grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2 duration-200">
                    {CATEGORIES.map(category => (
                      <div key={category.id} className="space-y-2">
                        <Link 
                          to={`/search?category=${category.id}`}
                          onClick={() => setShowMegaMenu(false)}
                          className="font-bold text-sm text-zinc-900 dark:text-white hover:underline block"
                        >
                          {category.name}
                        </Link>
                        <ul className="space-y-1">
                          {category.subcategories.map(sub => (
                            <li key={sub}>
                              <Link 
                                to={`/search?category=${category.id}&subcategory=${sub}`}
                                onClick={() => setShowMegaMenu(false)}
                                className="text-xs text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white block"
                              >
                                {sub}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/search" className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
                Catalog
              </Link>
              <Link to="/search?filter=trending" className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
                New Arrivals
              </Link>
              <Link to="/help" className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
                Help Desk
              </Link>
            </nav>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-2 relative" ref={suggestionsRef}>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                id="navbar-search-input"
                type="text"
                placeholder="Search products, premium brands..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-10 pr-4 py-2 border border-zinc-200/60 dark:border-white/10 rounded-full bg-zinc-50/50 dark:bg-white/5 text-sm text-zinc-950 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all duration-200"
              />
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none" />
            </form>

            {/* Search Suggestions Dropdown */}
            {showSuggestions && (searchQuery.trim().length > 0 || filteredSuggestions.length > 0) && (
              <div className="absolute top-full mt-2 w-full glass-panel sleek-shadow-md rounded-2xl overflow-hidden z-50">
                {filteredSuggestions.length > 0 ? (
                  <div className="p-2 space-y-1">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-3 py-1">Suggestions</p>
                    {filteredSuggestions.slice(0, 5).map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleSuggestionClick(item.name)}
                        className="w-full text-left px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-850 rounded-lg flex items-center justify-between"
                      >
                        <span>{item.name}</span>
                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded">{item.brand}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  searchQuery.trim() && (
                    <div className="p-4 text-center text-zinc-400 dark:text-zinc-500 text-sm">
                      No matching products found
                    </div>
                  )
                )}
                <div className="border-t border-zinc-100 dark:border-zinc-800 p-2 bg-zinc-50 dark:bg-zinc-900/50">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-3 py-1">Trending Searches</p>
                  <div className="flex flex-wrap gap-2 px-3 py-1 pb-2">
                    {['Headphones', 'Sneakers', 'Coat', 'Tote Bag'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleSuggestionClick(tag)}
                        className="text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-zinc-100 px-2.5 py-1 rounded-full text-zinc-600 dark:text-zinc-300 transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-3">
            
            {/* Quick Currency / Lang Selector (Desktop Only) */}
            <div className="hidden md:flex items-center gap-2 mr-2 border-r border-zinc-200 dark:border-zinc-800 pr-3">
              <button 
                onClick={() => setLanguage(l => l === 'EN' ? 'ES' : 'EN')} 
                className="text-xs flex items-center gap-1 text-zinc-900 hover:text-amber-500 dark:text-zinc-100 dark:hover:text-amber-400 font-black px-1.5 py-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                title="Toggle Language"
              >
                <Globe className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" />
                <span>{language}</span>
              </button>

              <button 
                onClick={() => setCurrency(c => c === 'USD' ? 'INR' : 'USD')}
                className="text-xs flex items-center gap-1 text-zinc-900 hover:text-amber-500 dark:text-zinc-100 dark:hover:text-amber-400 font-black px-1.5 py-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                title="Toggle Currency"
              >
                <DollarSign className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" />
                <span>{currency}</span>
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-all"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notifications Alert Dropdown */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full relative transition-all"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-[10px] text-white flex items-center justify-center rounded-full font-bold">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {showNotificationMenu && (
                <div className="absolute right-0 mt-2 w-80 glass-panel sleek-shadow-md rounded-2xl overflow-hidden z-50 animate-in fade-in duration-200">
                  <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-zinc-900 dark:text-white">Alert Logs</h3>
                    {unreadNotifications > 0 && (
                      <button 
                        onClick={markAllNotificationsRead} 
                        className="text-xs text-blue-600 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-60 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800">
                    {notifications.length > 0 ? (
                      notifications.map(item => (
                        <div key={item.id} className={`p-4 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 transition ${!item.read ? 'bg-zinc-50/50 dark:bg-zinc-900/40' : ''}`}>
                          <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center justify-between">
                            <span>{item.title}</span>
                            <span className="text-[10px] text-zinc-400 font-normal">{item.date}</span>
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{item.message}</p>
                        </div>
                      ))
                    ) : (
                      <div className="p-6 text-center text-zinc-400 dark:text-zinc-500 text-xs">
                        No active notifications.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full relative transition-all"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-[10px] text-white flex items-center justify-center rounded-full font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              to="/cart"
              className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full relative transition-all"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-[10px] flex items-center justify-center rounded-full font-bold border border-white dark:border-zinc-950">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full flex items-center justify-center transition-all"
                aria-label="User Account"
              >
                <User className="w-5 h-5" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-52 glass-panel sleek-shadow-md rounded-2xl overflow-hidden z-50 animate-in fade-in duration-200">
                  {user ? (
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-100 dark:border-zinc-800">
                      <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{user.name}</p>
                      <p className="text-[10px] text-zinc-400 truncate">{user.email}</p>
                    </div>
                  ) : (
                    <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 text-center">
                      <p className="text-xs text-zinc-500 mb-2">Access your luxury portal</p>
                      <Link 
                        to="/auth" 
                        onClick={() => setShowProfileMenu(false)}
                        className="inline-block w-full text-center text-xs bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-1.5 rounded-lg transition"
                      >
                        Login / Sign Up
                      </Link>
                    </div>
                  )}

                  <ul className="p-1.5 space-y-0.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <li>
                      <Link
                        to="/dashboard"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-850 transition text-xs"
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/dashboard?tab=orders"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-850 transition text-xs"
                      >
                        My Orders
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/25 transition text-xs font-bold"
                      >
                        Admin Control Panel
                      </Link>
                    </li>
                  </ul>

                  {user && (
                    <div className="border-t border-zinc-100 dark:border-zinc-800 p-1.5">
                      <button
                        onClick={() => {
                          logout();
                          setShowProfileMenu(false);
                          navigate('/');
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/25 transition text-xs font-bold"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full lg:hidden transition-all"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-4 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Quick Nav</p>
            <Link 
              to="/search" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
            >
              All Products Catalog
            </Link>
            <Link 
              to="/search?filter=trending" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
            >
              New Trends
            </Link>
            <Link 
              to="/help" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
            >
              Customer Help Desk
            </Link>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 space-y-1">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Categories</p>
            {CATEGORIES.map(category => (
              <Link
                key={category.id}
                to={`/search?category=${category.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-950"
              >
                • {category.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 flex gap-4">
            <button 
              onClick={() => setLanguage(l => l === 'EN' ? 'ES' : 'EN')}
              className="text-xs bg-zinc-50 dark:bg-zinc-900 py-1.5 px-3 rounded flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300"
            >
              <Globe className="w-3.5 h-3.5" /> Language: {language}
            </button>
            <button 
              onClick={() => setCurrency(c => c === 'USD' ? 'INR' : 'USD')}
              className="text-xs bg-zinc-50 dark:bg-zinc-900 py-1.5 px-3 rounded flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300"
            >
              <DollarSign className="w-3.5 h-3.5" /> Currency: {currency}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
