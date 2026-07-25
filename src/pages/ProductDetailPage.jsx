import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Share2, ShoppingBag, Truck, RotateCcw, ShieldCheck, Landmark, Check, HelpCircle, ChevronRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, REVIEWS, QUESTIONS, COUPONS } from '../data/dummyData';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({ onQuickView }) {
  const { id } = useParams();
  const { addToCart, wishlist, toggleWishlist, addRecentlyViewed, formatPrice, showToast } = useShop();

  // Find product by URL id
  const product = PRODUCTS.find(p => p.id === Number(id)) || PRODUCTS[0];

  const [activeTab, setActiveTab] = useState('details');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.images?.[0]);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState('');

  // Log to recently viewed history on mount or id change
  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      setMainImage(product.images[0]);
      setSelectedColor(product.colors?.[0] || null);
      setSelectedSize(product.sizes?.[0] || 'Standard');
      setQuantity(1);
    }
  }, [id, product]);

  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (/^\d{5,6}$/.test(pincode)) {
      setPincodeStatus('✔ Premium Express Delivery available at this address within 1-2 days!');
      showToast('Delivery available for your pincode', 'success');
    } else {
      setPincodeStatus('❌ Invalid pincode format. Please enter a 5 or 6 digit numerical code.');
    }
  };

  const handleCopyCoupon = (code) => {
    navigator.clipboard.writeText(code);
    showToast(`Coupon code ${code} copied to clipboard!`, 'success');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'success');
    }
  };

  // Get similar products in same category (excluding current)
  const similarProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);

  return (
    <div id="product-details-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500 font-medium">
        <Link to="/" className="hover:text-zinc-700 dark:hover:text-zinc-300">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/search" className="hover:text-zinc-700 dark:hover:text-zinc-300">Catalog</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/search?category=${product.category}`} className="hover:text-zinc-700 dark:hover:text-zinc-300 uppercase">{product.category}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-800 dark:text-zinc-200 font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* 2. PRODUCT MASTER DETAIL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Section: Immersive Image Gallery & Video Tab */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-white/40 dark:bg-zinc-850/45 sleek-border sleek-shadow-sm flex items-center justify-center p-4">
            <img
              src={mainImage || product.images[0]}
              alt={product.name}
              className="max-h-full max-w-full object-contain hover:scale-103 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />

            {/* Float share and wishlist */}
            <div className="absolute top-4 right-4 flex flex-col gap-2.5">
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-full shadow-lg backdrop-blur-md border border-zinc-200/40 transition hover:scale-110 ${
                  isWishlisted ? 'bg-rose-500 border-rose-500 text-white' : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="p-3 rounded-full shadow-lg bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200/40 hover:scale-110 transition"
                title="Share Product"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Gallery Thumbnails List */}
          <div className="flex gap-3 overflow-x-auto pb-1 justify-center">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(img)}
                className={`w-16 h-20 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-2 flex-shrink-0 ${
                  mainImage === img ? 'border-zinc-950 dark:border-white ring-2 ring-zinc-950/10' : 'border-zinc-250 dark:border-zinc-800'
                }`}
              >
                <img src={img} alt="Thumbnail representation" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>

          {/* 360 Degree View & Video Mock Placeholders */}
          {product.videoUrl && (
            <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-4 border border-zinc-150 dark:border-zinc-800/60 text-center text-xs text-zinc-500">
              <span className="font-bold text-zinc-800 dark:text-zinc-300">★ Video Preview & 360° View:</span> Available in standard full resolution modes on active premium server lines.
            </div>
          )}
        </div>

        {/* Right Section: Purchasing Configurations */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-2 py-0.5 rounded uppercase font-black tracking-widest">{product.brand}</span>
              {product.stock <= 5 && product.stock > 0 && (
                <span className="text-[10px] text-rose-500 font-bold bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 rounded">Hurry, only {product.stock} items left!</span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-zinc-900 dark:text-white">{product.name}</h1>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-500">
                <Star className="w-4.5 h-4.5 fill-current" />
                <span className="text-sm font-black text-zinc-850 dark:text-zinc-200 ml-1">{product.rating}</span>
              </div>
              <span className="text-xs text-zinc-400">|</span>
              <span className="text-xs text-zinc-550 dark:text-zinc-400 font-semibold">{product.reviewsCount} verified purchases</span>
            </div>
          </div>

          {/* Price Container with discount tags */}
          <div className="flex items-baseline gap-2.5 bg-zinc-50 dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-150 dark:border-zinc-800">
            <span className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white">{formatPrice(product.price)}</span>
            {product.discount > 0 && (
              <>
                <span className="text-sm sm:text-base text-zinc-400 line-through font-medium">{formatPrice(product.originalPrice)}</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded border border-emerald-100 dark:border-emerald-900/40">
                  -{product.discount}% OFF
                </span>
              </>
            )}
          </div>

          {/* Swatch Selection Forms */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Color Swatch</span>
              <div className="flex items-center gap-3">
                {product.colors.map(col => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col)}
                    className={`w-7 h-7 rounded-full border-2 transition ${
                      selectedColor?.name === col.name ? 'border-zinc-950 dark:border-white scale-110 shadow' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: col.code }}
                    title={col.name}
                  />
                ))}
                <span className="text-xs text-zinc-500 font-medium ml-1">{selectedColor?.name}</span>
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Size Swatch</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(sz => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 border rounded-xl text-xs font-bold transition ${
                      selectedSize === sz
                        ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border-zinc-950'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 hover:border-zinc-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity and Actions */}
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">Quantity</span>
              <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-900 text-sm h-12">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3.5 py-2 hover:bg-zinc-250 dark:hover:bg-zinc-800 transition font-bold"
                >
                  -
                </button>
                <span className="px-4 font-bold text-zinc-800 dark:text-zinc-200">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3.5 py-2 hover:bg-zinc-250 dark:hover:bg-zinc-800 transition font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex-1 min-w-[200px] flex items-end gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-grow h-12 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold px-6 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                <span>{product.stock <= 0 ? 'Out of Stock' : 'Add to Shopping Cart'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center border transition shadow ${
                  isWishlisted
                    ? 'bg-rose-500 border-rose-500 text-white'
                    : 'bg-white hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current text-white' : ''}`} />
              </button>
            </div>
          </div>

          {/* Delivery & Pincode checker */}
          <div className="pt-4 border-t border-zinc-150 dark:border-zinc-850 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">Delivery Verification</span>
            <form onSubmit={handleCheckPincode} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Pincode (e.g. 95014)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="flex-1 px-4 py-2 border border-zinc-200/60 dark:border-white/10 bg-zinc-50/50 dark:bg-white/5 rounded-xl text-xs text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 font-bold rounded-xl text-xs text-zinc-800 dark:text-white transition"
              >
                Check
              </button>
            </form>
            {pincodeStatus && (
              <p className={`text-xs font-bold ${pincodeStatus.startsWith('✔') ? 'text-emerald-600' : 'text-rose-500'}`}>
                {pincodeStatus}
              </p>
            )}
          </div>

          {/* EMI & Return Info Bar */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-150 dark:border-zinc-850 text-xs">
            <div className="flex items-start gap-2.5">
              <Landmark className="w-4 h-4 text-zinc-400 mt-0.5" />
              <div>
                <h4 className="font-bold text-zinc-800 dark:text-zinc-200">No Cost EMI</h4>
                <p className="text-[10px] text-zinc-500 mt-0.5">Starting at $29/mo with select major bank credit cards.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="w-4 h-4 text-zinc-400 mt-0.5" />
              <div>
                <h4 className="font-bold text-zinc-800 dark:text-zinc-200">Return Policy</h4>
                <p className="text-[10px] text-zinc-500 mt-0.5">{product.seller?.returnPolicy || '15 Days Replacement'}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. PROMO COUPONS PANEL */}
      <section id="coupons-panel" className="bg-white/40 dark:bg-zinc-850/40 sleek-border sleek-shadow-sm p-6 rounded-3xl">
        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4">Complimentary Promotional Coupons</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COUPONS.map(coupon => (
            <div key={coupon.code} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-150 dark:border-zinc-800/80 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-black text-zinc-850 dark:text-white flex items-center gap-1">
                  <span className="bg-amber-500 text-white text-[9px] px-1.5 py-0.5 rounded">{coupon.discount}% OFF</span>
                  <span>{coupon.code}</span>
                </p>
                <p className="text-[10px] text-zinc-500">{coupon.description}</p>
              </div>
              <button
                onClick={() => handleCopyCoupon(coupon.code)}
                className="px-3 py-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 font-bold rounded-lg text-[10px] text-zinc-700 dark:text-zinc-300 transition"
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DETAILS, SPECS, REVIEWS, FAQS TABS */}
      <section id="details-tabs" className="space-y-6">
        <div className="flex border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto gap-6 sm:gap-10">
          {[
            { id: 'details', label: 'Description' },
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: 'Customer Reviews' },
            { id: 'questions', label: 'Q&As' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition border-b-2 flex-shrink-0 ${
                activeTab === tab.id
                  ? 'border-zinc-950 dark:border-white text-zinc-950 dark:text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content panels */}
        <div className="min-h-[150px] text-sm leading-relaxed text-zinc-650 dark:text-zinc-400">
          {activeTab === 'details' && (
            <div className="space-y-4 max-w-3xl">
              <p>{product.description}</p>
              <div className="space-y-1.5">
                <h4 className="font-bold text-zinc-800 dark:text-zinc-200 text-xs uppercase tracking-wider">Seller Information</h4>
                <p className="text-xs">Sold directly by <span className="font-bold text-zinc-700 dark:text-zinc-300">{product.seller?.name || 'Luxe Flagship Seller'}</span> (Seller Rating: {product.seller?.rating || '4.8'}/5.0)</p>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-150 dark:divide-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20">
              {product.specifications?.map((spec, i) => (
                <div key={i} className="grid grid-cols-2 p-3 text-xs">
                  <span className="font-bold text-zinc-500 uppercase tracking-wide">{spec.label}</span>
                  <span className="text-zinc-800 dark:text-zinc-200 font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-3xl">
              {REVIEWS.map(review => (
                <div key={review.id} className="space-y-2 border-b border-zinc-100 dark:border-zinc-850 pb-5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-zinc-800 dark:text-zinc-250 flex items-center gap-1.5">
                      <span>{review.userName}</span>
                      {review.verified && <span className="text-[9px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Verified Purchase</span>}
                    </span>
                    <span className="text-[10px] text-zinc-450">{review.date}</span>
                  </div>
                  <div className="flex items-center text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-zinc-200 dark:text-zinc-800'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-650 dark:text-zinc-400">{review.comment}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-6 max-w-3xl">
              {QUESTIONS.map((q, i) => (
                <div key={i} className="space-y-1.5 border-b border-zinc-100 dark:border-zinc-850 pb-5">
                  <p className="text-xs font-bold text-zinc-800 dark:text-zinc-250 flex items-start gap-1.5">
                    <span className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] uppercase font-black tracking-wide text-zinc-500">Q</span>
                    <span>{q.question}</span>
                  </p>
                  <p className="text-xs text-zinc-500 flex items-start gap-1.5 pl-5">
                    <span>{q.answer}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. RELATED PRODUCTS SIMILAR SUGGESTIONS */}
      {similarProducts.length > 0 && (
        <section id="similar-products" className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-6">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight">You May Also Exquisite Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.slice(0, 4).map(prod => (
              <ProductCard key={prod.id} product={prod} onQuickView={onQuickView} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
