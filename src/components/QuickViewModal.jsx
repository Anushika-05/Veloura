import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { X, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, formatPrice } = useShop();
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.images?.[0]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    onClose();
  };

  return (
    <div id="quickview-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] md:max-h-none overflow-y-auto"
        id="quickview-modal-content"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-850 dark:hover:bg-zinc-850 rounded-full text-zinc-600 dark:text-zinc-300 transition z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Images Section */}
        <div className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-950/40 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-150 dark:border-zinc-800">
          <div className="flex-1 flex items-center justify-center min-h-[250px] max-h-[350px] overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 p-4 border border-zinc-200/50 dark:border-zinc-800/50">
            <img
              src={mainImage || product.images[0]}
              alt={product.name}
              className="max-h-full max-w-full object-contain transition-transform hover:scale-105 duration-300"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Image Thumbnails Row */}
          <div className="flex gap-2.5 mt-4 justify-center">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(img)}
                className={`w-12 h-14 rounded-lg overflow-hidden border bg-white dark:bg-zinc-900 ${
                  (mainImage === img || (!mainImage && idx === 0))
                    ? 'border-zinc-900 dark:border-white ring-2 ring-zinc-950/20'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Options and Checkout */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 dark:text-zinc-500">{product.brand}</span>
              <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white leading-tight">{product.name}</h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 ml-1">{product.rating}</span>
                </div>
                <span className="text-xs text-zinc-400">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Price Line */}
            <div className="flex items-baseline gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <span className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">{formatPrice(product.price)}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-sm text-zinc-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-bold">-{product.discount}% OFF</span>
                </>
              )}
            </div>

            {/* Description Paragraph */}
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
              {product.description}
            </p>

            {/* Color Swatch Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Select Color: <span className="font-normal text-zinc-450">{selectedColor?.name}</span></span>
                <div className="flex items-center gap-2">
                  {product.colors.map(col => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColor(col)}
                      className={`w-6 h-6 rounded-full border-2 transition ${
                        selectedColor?.name === col.name ? 'border-zinc-950 dark:border-white scale-110 shadow' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: col.code }}
                      title={col.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Select Size: <span className="font-normal text-zinc-450">{selectedSize}</span></span>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map(sz => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 border rounded-lg text-xs font-semibold transition ${
                        selectedSize === sz
                          ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border-zinc-950'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Quantity:</span>
              <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden bg-zinc-50 dark:bg-zinc-900 text-xs">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-2.5 py-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition font-bold"
                >
                  -
                </button>
                <span className="px-3.5 font-semibold text-zinc-800 dark:text-zinc-200">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-2.5 py-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 sm:pt-8 mt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-3 px-6 rounded-2xl transition flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Shopping Cart</span>
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="px-4 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-zinc-800 dark:text-white rounded-2xl transition font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Full Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
