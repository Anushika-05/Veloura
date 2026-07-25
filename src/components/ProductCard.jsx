import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, Eye, Shuffle, Star, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, onQuickView }) {
  const { wishlist, toggleWishlist, addToCart, toggleCompare, compareList, formatPrice } = useShop();
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const isCompared = compareList.some(item => item.id === product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.colors?.[0] || null, product.sizes?.[0] || 'Standard', 1);
  };

  const handleCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-white dark:bg-zinc-850 sleek-border rounded-2xl overflow-hidden sleek-shadow-sm hover:sleek-shadow-md hover:-translate-y-1.5 transition-all duration-350 flex flex-col h-full"
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
    >
      {/* Product Image Stage */}
      <div className="relative block aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[currentImageIdx]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </Link>

        {/* Wishlist Floating Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 rounded-full border shadow-sm backdrop-blur-md transition-all duration-300 z-10 ${
            isWishlisted
              ? 'bg-rose-500 border-rose-500 text-white'
              : 'bg-white/80 dark:bg-zinc-900/80 border-zinc-200/50 dark:border-zinc-700/50 text-zinc-600 dark:text-zinc-300 hover:scale-110'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Discount & Offer Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none z-10">
          {product.discount > 0 && (
            <span className="bg-zinc-900/90 dark:bg-white/90 text-white dark:text-zinc-900 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider backdrop-blur-sm">
              -{product.discount}% OFF
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-amber-500/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider backdrop-blur-sm">
              Bestseller
            </span>
          )}
        </div>

        {/* Quick View Hover Utility Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2 z-10">
          <button
            onClick={handleQuickView}
            className="p-2 bg-white/90 hover:bg-white dark:bg-zinc-900/90 dark:hover:bg-zinc-900 rounded-full text-zinc-850 dark:text-zinc-100 hover:scale-105 transition shadow-md"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-2 bg-white/90 hover:bg-white dark:bg-zinc-900/90 dark:hover:bg-zinc-900 rounded-full text-zinc-850 dark:text-zinc-100 hover:scale-105 transition shadow-md"
            title="Quick Add to Cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
          <button
            onClick={handleCompareClick}
            className={`p-2 rounded-full hover:scale-105 transition shadow-md ${
              isCompared
                ? 'bg-emerald-500 text-white'
                : 'bg-white/90 dark:bg-zinc-900/90 text-zinc-850 dark:text-zinc-100'
            }`}
            title="Compare Product"
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Card Info Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-zinc-400 dark:text-zinc-500">
            <span className="font-bold tracking-wider uppercase">{product.brand}</span>
            {product.stock <= 0 ? (
              <span className="text-rose-500 font-bold">Sold Out</span>
            ) : product.stock <= 5 ? (
              <span className="text-amber-500 font-bold">Only {product.stock} Left</span>
            ) : (
              <span className="text-emerald-500 font-semibold">In Stock</span>
            )}
          </div>

          <Link to={`/product/${product.id}`} className="block">
            <h3 className="text-xs sm:text-sm font-semibold text-zinc-850 dark:text-zinc-100 line-clamp-1 group-hover:text-zinc-900 dark:group-hover:text-white transition">
              {product.name}
            </h3>
          </Link>

          {/* Rating Stars */}
          <div className="flex items-center gap-1">
            <div className="flex items-center text-amber-400">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 ml-1">{product.rating}</span>
            </div>
            <span className="text-[10px] text-zinc-400">({product.reviewsCount})</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.discount > 0 && (
              <span className="text-[11px] sm:text-xs text-zinc-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Express Shipping Indicator */}
          <span className="text-[9px] bg-zinc-50 dark:bg-zinc-850 text-zinc-500 dark:text-zinc-400 font-medium px-2 py-0.5 rounded border border-zinc-100 dark:border-zinc-800">
            {product.deliveryDays === 1 ? 'Next Day' : `${product.deliveryDays} Day Delivery`}
          </span>
        </div>
      </div>
    </div>
  );
}
