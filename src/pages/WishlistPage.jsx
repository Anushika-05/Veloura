import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, Trash2, ArrowRight, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart, formatPrice } = useShop();

  return (
    <div id="wishlist-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500 fill-current" />
          <span>My Luxury Wishlist</span>
        </h1>
        <p className="text-xs text-zinc-400">Manage your curated, premium wardrobe and accessories selections</p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in duration-300">
          {wishlist.map((product) => {
            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative bg-white dark:bg-zinc-850 sleek-border rounded-2xl overflow-hidden sleek-shadow-sm hover:sleek-shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                {/* Product Image Link */}
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </Link>

                  {/* Remove Button */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 p-2 bg-white/95 hover:bg-rose-500 hover:text-white dark:bg-zinc-900/95 text-zinc-600 dark:text-zinc-300 rounded-full border border-zinc-200/50 dark:border-zinc-700/50 transition shadow-sm hover:scale-110"
                    title="Remove from Wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                    {product.discount > 0 && (
                      <span className="bg-zinc-900/90 dark:bg-white/90 text-white dark:text-zinc-900 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider backdrop-blur-sm">
                        -{product.discount}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400 block">{product.brand}</span>
                    <Link to={`/product/${product.id}`} className="block">
                      <h3 className="text-xs sm:text-sm font-bold text-zinc-850 dark:text-zinc-100 line-clamp-1 hover:underline">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-current" />
                      <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">{product.rating}</span>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="space-y-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white">
                        {formatPrice(product.price)}
                      </span>
                      {product.discount > 0 && (
                        <span className="text-xs text-zinc-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => moveWishlistToCart(product)}
                      className="w-full h-9 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/35 rounded-3xl p-8 border border-dashed border-zinc-200 dark:border-zinc-800 space-y-4 max-w-lg mx-auto">
          <div className="p-4 bg-zinc-200 dark:bg-zinc-800 rounded-full w-14 h-14 flex items-center justify-center mx-auto text-zinc-500">
            <Heart className="w-7 h-7 text-zinc-400" />
          </div>
          <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Your Wishlist is Empty</h2>
          <p className="text-xs text-zinc-550 leading-relaxed">
            Curate your ultimate fashion goals! Browse our catalog, select items you love, and save them here for seamless premium checkouts later.
          </p>
          <Link
            to="/search"
            className="inline-block bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold px-6 py-2.5 rounded-xl text-xs transition shadow"
          >
            Explore Catalogues
          </Link>
        </div>
      )}

    </div>
  );
}
