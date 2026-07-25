import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Flame, Percent, ChevronLeft, ChevronRight, Award, History, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, BRANDS, PRODUCTS } from '../data/dummyData';
import ProductCard from '../components/ProductCard';

export default function LandingPage({ onQuickView }) {
  const { recentlyViewed, wishlist, toggleWishlist, addToCart, formatPrice } = useShop();

  // --- Hero Slides State ---
  const heroSlides = [
    {
      title: 'ROYAL LUXE DRESSES',
      subtitle: 'Exquisite Designer Traditional & Silk Dresses for Men, Women, & Kids',
      cta: 'Explore Dresses Collection',
      link: '/search?category=dresses',
      image: 'https://i.pinimg.com/736x/7e/d0/7d/7ed07dd0533c0e6e1ae94b82f9c0e233.jpg',
      badge: 'ZARA & LUXE EXCLUSIVES'
    },
    {
      title: 'TRENDING MENS WEAR',
      subtitle: 'Stylish & Comfortable Clothing for the Modern Man',
      cta: 'Shop Mens Collection',
      link: '/search?category=Mens wear',
      image: 'https://i.pinimg.com/736x/38/66/38/38663888f3489e7cfa60d6a859ba26e8.jpg',
      badge: 'TRENDING NOW'
    },
    {
      title: 'TRENDING KIDS WEAR',
      subtitle: 'Timeless Style and Premium Comfort for Little Icons',
      cta: 'Shop Kids Collection',
      link: '/search?category=kids',
      image: 'https://t4.ftcdn.net/jpg/04/64/71/65/360_F_464716593_LD9IBzIJwlRMwQzjqVwHLL7XeupROIlS.jpg',
      badge: 'TRENDING NOW'
    },
    {
      title: 'DESIGNER ACCESSORIES',
      subtitle: 'Luxury Leather Handbags, Wallets, and Watches for All Ages',
      cta: 'Discover Accessories',
      link: '/search?category=accessories',
      image: 'https://i.pinimg.com/736x/df/a3/ee/dfa3ee604857d9ab03f1fac5b026d0a7.jpg',
      badge: 'PREMIUM HANDCRAFTED ACCENTS'
    },
    {
      title: 'PURE HEALTH & BEAUTY',
      subtitle: 'Gentle Baby Moisturizing Creams & Premium Skincare for Men & Women',
      cta: 'Shop Beauty & Care',
      link: '/search?category=beauty',
      image: 'https://i.pinimg.com/736x/f2/12/59/f21259b9016a243ffd5c97277b3283f1.jpg',
      badge: 'ORGANIC PEDIATRICIAN-TESTED CARE'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // --- Live Flash Sale Countdown Timer ---
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 12 });

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 4, minutes: 0, seconds: 0 }; // Loop demo
        }
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const padZero = (num) => String(num).padStart(2, '0');

  // Filter products for various list widgets
  const trendingProducts = PRODUCTS.filter(p => p.isTrending);
  const bestSellers = PRODUCTS.filter(p => p.isBestseller);
  const dealProducts = PRODUCTS.filter(p => p.isDeal);

  return (
    <div id="landing-container" className="space-y-16 pb-20 overflow-hidden bg-transparent transition-colors duration-300">
      
      {/* 1. HERO SLIDER BANNER */}
      <section id="hero-slider" className="relative h-[65vh] sm:h-[75vh] w-full overflow-hidden bg-zinc-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.8 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background Image with elegant vignette */}
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img
              src={heroSlides[currentSlide].image}
              alt="Luxury Banner Model"
              className="w-full h-full object-cover object-center scale-102 transition-transform duration-10000 ease-out"
              referrerPolicy="no-referrer"
            />

            {/* Float Typography Box */}
            <div className="absolute inset-0 flex items-center z-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-lg space-y-4">
                  <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block text-[10px] font-bold tracking-widest text-zinc-300 uppercase border-b border-zinc-400 pb-1"
                  >
                    {heroSlides[currentSlide].badge}
                  </motion.span>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none"
                  >
                    {heroSlides[currentSlide].title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-sm sm:text-base text-zinc-200"
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="pt-2"
                  >
                    <Link
                      to={heroSlides[currentSlide].link}
                      className="inline-flex items-center gap-2 bg-white text-zinc-950 hover:bg-zinc-100 font-bold px-6 py-3 rounded-full text-xs transition duration-350 shadow-lg cursor-pointer"
                    >
                      <span>{heroSlides[currentSlide].cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Controls */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/20 hover:bg-white/40 border border-white/20 text-white backdrop-blur-md z-30 transition hover:scale-105"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/20 hover:bg-white/40 border border-white/20 text-white backdrop-blur-md z-30 transition hover:scale-105"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 inset-x-0 flex justify-center gap-2 z-30">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. COMPACT CATEGORIES BAR */}
      <section id="featured-categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Curated Selects</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Featured Collections</h2>
          </div>
          <Link to="/search" className="text-xs font-bold flex items-center gap-1 hover:underline text-zinc-650 dark:text-zinc-400">
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORIES.map(category => (
            <Link
              key={category.id}
              to={`/search?category=${category.id}`}
              className="group relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-850 block bg-zinc-100 dark:bg-zinc-900"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-300 z-10" />
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 z-20 text-white">
                <span className="text-[9px] uppercase tracking-wider text-zinc-200 font-bold">New arrivals</span>
                <h3 className="text-sm sm:text-base font-bold">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. TODAY'S FLASH SALE DEALS WITH LIVE TIMER */}
      <section id="todays-deals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/40 dark:bg-zinc-850/45 py-12 rounded-3xl sleek-border sleek-shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 text-rose-500">
              <Flame className="w-6 h-6 fill-current animate-pulse" />
              <h2 className="text-2xl font-black uppercase tracking-tight">Flash Sale Live</h2>
            </div>
            
            {/* Live Timer Indicators */}
            <div className="flex items-center gap-1 font-mono text-sm">
              <span className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-2 py-1 rounded font-bold">{padZero(timeLeft.hours)}</span>
              <span className="font-bold">:</span>
              <span className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-2 py-1 rounded font-bold">{padZero(timeLeft.minutes)}</span>
              <span className="font-bold">:</span>
              <span className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-2 py-1 rounded font-bold">{padZero(timeLeft.seconds)}</span>
            </div>
          </div>

          <Link to="/search?filter=deals" className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:underline">
            View All Hot Deals
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dealProducts.slice(0, 3).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* 4. TRENDING PRODUCTS */}
      <section id="trending-products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">What is Hot</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Trending Now</h2>
          </div>
          <Link to="/search?filter=trending" className="text-xs font-bold hover:underline text-zinc-550 dark:text-zinc-450">
            Explore All Trends →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section id="best-sellers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-1.5 text-amber-500 mb-1">
              <Award className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Top Rated Selects</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Our Best Sellers</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* 6. BRANDS BAR */}
      <section id="featured-brands" className="border-y border-zinc-200/50 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-950/20 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">PARTNERING WITH GLOBAL ELITE STORES</p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
            {BRANDS.map(brand => (
              <div
                key={brand.name}
                className="text-lg sm:text-2xl font-bold tracking-widest text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors duration-300 select-none cursor-default font-serif"
              >
                {brand.logo} <span className="text-xs align-middle font-sans font-medium">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RECENTLY VIEWED & PERSONAL RECOMMENDATIONS */}
      {recentlyViewed.length > 0 && (
        <section id="recently-viewed" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5 mb-6 text-zinc-500">
            <History className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-bold">Based on Your History</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentlyViewed.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
