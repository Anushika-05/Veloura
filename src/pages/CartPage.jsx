import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Heart, ArrowRight, ShoppingCart, Percent, Tag, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { COUPONS } from '../data/dummyData';

export default function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    savedForLater,
    moveToSaveForLater,
    moveFromSaveForLaterToCart,
    toggleWishlist,
    activeCoupon,
    applyCoupon,
    removeCoupon,
    formatPrice,
    showToast
  } = useShop();

  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (promoCode.trim()) {
      applyCoupon(promoCode);
      setPromoCode('');
    }
  };

  // Pricing math
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discount = activeCoupon ? activeCoupon.discountVal || 0 : 0;
  const gst = Math.round(cartSubtotal * 0.05); // 5% flat GST
  const shipping = cartSubtotal === 0 ? 0 : cartSubtotal > 150 ? 0 : 15;
  const cartTotal = cartSubtotal - discount + gst + shipping;

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Your shopping cart is currently empty', 'error');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div id="cart-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
          <ShoppingCart className="w-6 h-6" />
          <span>Shopping Cart Overview</span>
        </h1>
        <p className="text-xs text-zinc-400">Review your bespoke catalog selections and promo adjustments</p>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="divide-y divide-zinc-150 dark:divide-zinc-800 sleek-border rounded-3xl p-5 bg-white/40 dark:bg-zinc-850/45 sleek-shadow-sm space-y-5">
              {cart.map((item, idx) => (
                <div key={idx} className={`flex flex-col sm:flex-row gap-5 pt-5 ${idx === 0 ? 'pt-0' : ''}`}>
                  
                  {/* Item Image */}
                  <div className="w-24 h-28 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/50 dark:border-zinc-800 flex-shrink-0 flex items-center justify-center p-2">
                    <img src={item.product.images[0]} alt={item.product.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex justify-between gap-4">
                        <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400">{item.product.brand}</span>
                        <span className="text-sm font-bold text-zinc-950 dark:text-white">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                      <Link to={`/product/${item.product.id}`} className="text-xs sm:text-sm font-bold text-zinc-850 dark:text-zinc-100 hover:underline block line-clamp-1">
                        {item.product.name}
                      </Link>
                      
                      {/* Swatch details */}
                      <div className="flex flex-wrap items-center gap-3 text-[10px] text-zinc-400 font-bold">
                        {item.color && (
                          <span className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full border border-zinc-300" style={{ backgroundColor: item.color.code }} />
                            <span>COLOR: {item.color.name}</span>
                          </span>
                        )}
                        <span>SIZE: {item.size}</span>
                      </div>
                    </div>

                    {/* Actions and Quantity Selector */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 mt-3 border-t border-zinc-100 dark:border-zinc-800">
                      
                      {/* Sub actions */}
                      <div className="flex items-center gap-3 text-xs font-semibold text-zinc-400 dark:text-zinc-500">
                        <button
                          onClick={() => removeFromCart(item.product.id, item.color?.name, item.size)}
                          className="hover:text-rose-500 flex items-center gap-1 cursor-pointer transition"
                          title="Remove from cart"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                        <button
                          onClick={() => {
                            toggleWishlist(item.product);
                            removeFromCart(item.product.id, item.color?.name, item.size);
                          }}
                          className="hover:text-rose-400 flex items-center gap-1 cursor-pointer transition"
                        >
                          <Heart className="w-3.5 h-3.5" />
                          <span>Wishlist</span>
                        </button>
                        <button
                          onClick={() => moveToSaveForLater(item)}
                          className="hover:text-zinc-850 dark:hover:text-white flex items-center gap-1 cursor-pointer transition"
                        >
                          <span>Save Later</span>
                        </button>
                      </div>

                      {/* Qty incrementer */}
                      <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden bg-zinc-50 dark:bg-zinc-900 text-xs">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.color?.name, item.size, item.quantity - 1)}
                          className="px-2 py-1 hover:bg-zinc-200 dark:hover:bg-zinc-850 font-bold transition"
                        >
                          -
                        </button>
                        <span className="px-3 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.color?.name, item.size, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-zinc-200 dark:hover:bg-zinc-850 font-bold transition"
                        >
                          +
                        </button>
                      </div>

                    </div>

                  </div>

                </div>
              ))}
            </div>

            {/* SAVE FOR LATER GRID CONTAINER */}
            {savedForLater.length > 0 && (
              <div className="space-y-4 sleek-border rounded-3xl p-5 bg-white/30 dark:bg-zinc-850/20">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Items Saved For Later ({savedForLater.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedForLater.map((sItem, sIdx) => (
                    <div key={sIdx} className="bg-white dark:bg-zinc-900 p-4 border border-zinc-200/60 dark:border-zinc-800 rounded-2xl flex gap-3">
                      <img src={sItem.product.images[0]} alt="Saved" className="w-12 h-14 object-contain" referrerPolicy="no-referrer" />
                      <div className="flex-1 space-y-1.5 text-xs">
                        <p className="font-bold text-zinc-800 dark:text-zinc-200 line-clamp-1">{sItem.product.name}</p>
                        <p className="font-semibold text-zinc-500">{formatPrice(sItem.product.price)}</p>
                        <button
                          onClick={() => moveFromSaveForLaterToCart(sItem)}
                          className="text-[10px] font-bold bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-2 py-1 rounded cursor-pointer"
                        >
                          Move back to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Order Pricing Details */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo coupons form */}
            <div className="bg-white/40 dark:bg-zinc-850/45 p-5 sleek-border rounded-3xl space-y-4 sleek-shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                <span>Apply Promo Coupon</span>
              </h3>
              
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="LUXURY20"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold rounded-xl text-xs transition"
                >
                  Apply
                </button>
              </form>

              {/* Display active coupon details */}
              {activeCoupon && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between text-xs">
                  <div className="text-emerald-700 dark:text-emerald-400 space-y-0.5">
                    <p className="font-bold">Promo Coupon Applied: {activeCoupon.code}</p>
                    <p className="text-[10px]">Saved -{formatPrice(activeCoupon.discountVal)} on purchase subtotal</p>
                  </div>
                  <button onClick={removeCoupon} className="text-xs font-bold text-rose-500 hover:underline">
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Price Details Block */}
            <div className="sleek-border rounded-3xl p-5 space-y-4 bg-white/40 dark:bg-zinc-850/45 sleek-shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Order Summary</h3>
              
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs space-y-3">
                <div className="space-y-2 pb-3">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 font-medium">Cart Subtotal</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formatPrice(cartSubtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span className="font-medium">Coupon Promo Discount</span>
                      <span className="font-bold">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-zinc-500 font-medium">GST / Estimated Taxes</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formatPrice(gst)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 font-medium">Express Shipping</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {shipping === 0 ? <span className="text-emerald-500 font-bold">FREE</span> : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[10px] text-zinc-450 italic">Add {formatPrice(150 - cartSubtotal)} more for free express dispatch!</p>
                  )}
                </div>

                <div className="flex justify-between items-baseline pt-4 text-sm font-black">
                  <span>Grand Total</span>
                  <span className="text-base sm:text-lg text-zinc-950 dark:text-white">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              {/* Secure Trust Bar */}
              <div className="bg-zinc-50 dark:bg-zinc-950 p-3.5 rounded-2xl flex items-center gap-2 text-[10px] text-zinc-500 border border-zinc-100 dark:border-zinc-850">
                <ShieldCheck className="w-5 h-5 text-zinc-400" />
                <p>100% Secure Checkout guarantees that your banking information is fully masked from server access.</p>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full h-12 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold px-6 rounded-2xl transition flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer"
              >
                <span>Proceed to Secured Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      ) : (
        <div className="text-center py-20 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-3xl p-8 sm:p-12 border border-dashed border-zinc-200 dark:border-zinc-800/80 space-y-6 max-w-xl mx-auto sleek-shadow-sm">
          <div className="p-4 bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-full w-16 h-16 flex items-center justify-center mx-auto transition-transform duration-300 hover:scale-110">
            <ShoppingCart className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-base sm:text-lg font-black text-zinc-800 dark:text-zinc-150">Your Shopping Cart is Empty</h2>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-md mx-auto">
              Your luxury basket is waiting to be filled! Don't worry, your journey doesn't have to stop here. Explore our exquisite range of designer traditional dresses, hand-crafted premium accessories, or dermatologist-tested baby and adult skincare lines to elevate your style.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold px-8 py-3 rounded-2xl text-xs sm:text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
