import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Plus, Trash2, CreditCard, Landmark, Phone, Landmark as Bank, Check, ArrowLeft, Download, ShoppingBag, ChevronRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CheckoutPage() {
  const {
    cart,
    addresses,
    addAddress,
    deleteAddress,
    savedCards,
    addCard,
    placeOrder,
    activeCoupon,
    formatPrice,
    showToast
  } = useShop();

  const navigate = useNavigate();

  // --- Step State ---
  // 'details' -> 'payment' -> 'success'
  const [step, setStep] = useState('details');
  const [createdOrder, setCreatedOrder] = useState(null);

  // --- Form Input States ---
  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || '');
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ name: '', street: '', city: '', state: '', pincode: '', phone: '', isDefault: false });

  const [deliverySlot, setDeliverySlot] = useState('Standard Free (2-3 business days)');
  const [giftWrap, setGiftWrap] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'netbanking' | 'cod'

  // Card payment form inputs
  const [selectedCardId, setSelectedCardId] = useState(savedCards[0]?.id || 'new');
  const [newCard, setNewCard] = useState({ number: '', holder: '', expiry: '', cvv: '', brand: 'Visa' });

  // UPI payment inputs
  const [upiVpa, setUpiVpa] = useState('');

  // Net banking selector
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Math totals
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discount = activeCoupon ? activeCoupon.discountVal || 0 : 0;
  const gst = Math.round(subtotal * 0.05); // 5% flat GST
  const shipping = subtotal === 0 ? 0 : subtotal > 150 ? 0 : 15;
  const total = subtotal - discount + gst + shipping + (giftWrap ? 5 : 0);

  const handleAddNewAddress = (e) => {
    e.preventDefault();
    if (!newAddress.name || !newAddress.street || !newAddress.city || !newAddress.state || !newAddress.pincode || !newAddress.phone) {
      showToast('Please fill out all address fields', 'error');
      return;
    }
    const generatedId = Date.now().toString();
    const addressToSave = { ...newAddress, id: generatedId };
    addAddress(addressToSave);
    setSelectedAddressId(generatedId);
    setShowNewAddressForm(false);
    setNewAddress({ name: '', street: '', city: '', state: '', pincode: '', phone: '', isDefault: false });
  };

  const handleProceedToPayment = () => {
    if (!selectedAddressId) {
      showToast('Please select a shipping address', 'error');
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrderSubmit = (e) => {
    e.preventDefault();
    const address = addresses.find(a => a.id === selectedAddressId) || addresses[0];

    // Validate Payment specific inputs
    let paymentDesc = 'Cash On Delivery';
    if (paymentMethod === 'card') {
      if (selectedCardId === 'new') {
        if (!newCard.number || !newCard.holder || !newCard.expiry || !newCard.cvv) {
          showToast('Please complete credit card fields', 'error');
          return;
        }
        addCard(newCard);
        paymentDesc = `Credit Card (•••• ${newCard.number.slice(-4)})`;
      } else {
        const foundCard = savedCards.find(c => c.id === selectedCardId);
        paymentDesc = `Saved Card (${foundCard?.number})`;
      }
    } else if (paymentMethod === 'upi') {
      if (!upiVpa || !upiVpa.includes('@')) {
        showToast('Please enter a valid UPI VPA handle (e.g. user@okhdfcbank)', 'error');
        return;
      }
      paymentDesc = `UPI (${upiVpa})`;
    } else if (paymentMethod === 'netbanking') {
      paymentDesc = `Net Banking (${selectedBank})`;
    }

    const orderResult = placeOrder(address, paymentDesc, giftWrap, deliverySlot);
    setCreatedOrder(orderResult);
    setStep('success');
  };

  const handleDownloadInvoice = () => {
    // Generate a beautiful mock printer window / download trigger
    window.print();
    showToast('Invoice downloaded successfully', 'success');
  };

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Your Cart is Empty</h2>
        <p className="text-xs text-zinc-500">You cannot proceed to checkout with an empty cart.</p>
        <Link to="/products" className="inline-block bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-6 py-2.5 rounded-xl text-xs font-bold transition shadow">
          Shop Our Collection
        </Link>
      </div>
    );
  }

  return (
    <div id="checkout-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* Step Indicators */}
      {step !== 'success' && (
        <div className="flex items-center justify-center gap-4 sm:gap-8 mb-10 text-xs sm:text-sm font-bold border-b border-zinc-100 dark:border-zinc-850 pb-5">
          <button onClick={() => setStep('details')} className={`flex items-center gap-1.5 pb-2 border-b-2 transition ${step === 'details' ? 'border-zinc-950 dark:border-white text-zinc-950 dark:text-white' : 'border-transparent text-zinc-400'}`}>
            <span className="w-5 h-5 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-[10px]">1</span>
            <span>Delivery details</span>
          </button>
          <ChevronRight className="w-4 h-4 text-zinc-300" />
          <button disabled={!selectedAddressId} onClick={() => setStep('payment')} className={`flex items-center gap-1.5 pb-2 border-b-2 transition ${step === 'payment' ? 'border-zinc-950 dark:border-white text-zinc-950 dark:text-white' : 'border-transparent text-zinc-400'}`}>
            <span className="w-5 h-5 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-[10px]">2</span>
            <span>Secured Payment</span>
          </button>
        </div>
      )}

      {/* --- DETAILS STEP --- */}
      {step === 'details' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
          
          {/* Address Book Section */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-black tracking-tight">Select Shipping Address</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map(addr => (
                  <div
                    key={addr.id}
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`p-5 rounded-2xl border cursor-pointer transition flex flex-col justify-between h-40 ${
                      selectedAddressId === addr.id
                        ? 'border-zinc-950 dark:border-white ring-2 ring-zinc-950/10 dark:bg-zinc-900 bg-zinc-50/50'
                        : 'border-zinc-200 dark:border-zinc-850 hover:border-zinc-400 bg-white dark:bg-zinc-900/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-black text-zinc-850 dark:text-white flex items-center justify-between">
                        <span>{addr.name}</span>
                        {addr.isDefault && <span className="text-[9px] bg-zinc-200 dark:bg-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded uppercase font-bold">Default</span>}
                      </p>
                      <p className="text-xs text-zinc-500 leading-relaxed truncate">{addr.street}</p>
                      <p className="text-xs text-zinc-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-zinc-400">
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {addr.phone}</span>
                      <button onClick={(e) => { e.stopPropagation(); deleteAddress(addr.id); }} className="hover:text-rose-500 transition">Remove</button>
                    </div>
                  </div>
                ))}

                {/* Add new address trigger card */}
                {!showNewAddressForm && (
                  <button
                    onClick={() => setShowNewAddressForm(true)}
                    className="p-5 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 hover:border-zinc-500 flex flex-col items-center justify-center gap-2 h-40 text-xs text-zinc-500 dark:text-zinc-450 transition"
                  >
                    <Plus className="w-6 h-6" />
                    <span className="font-bold">Add New Shipping Address</span>
                  </button>
                )}
              </div>
            </div>

            {/* Address Form Drawer */}
            {showNewAddressForm && (
              <form onSubmit={handleAddNewAddress} className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4 animate-in slide-in-from-top duration-300">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Add Address Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Receiver Name</label>
                    <input type="text" required placeholder="John Doe" value={newAddress.name} onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-250 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Receiver Phone</label>
                    <input type="tel" required placeholder="10-digit number" value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-250 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950 focus:outline-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase">Street Address</label>
                  <input type="text" required placeholder="House No, Building Name, Street Name" value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-250 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950 focus:outline-none" />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">City</label>
                    <input type="text" required placeholder="Cupertino" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-250 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">State</label>
                    <input type="text" required placeholder="CA" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-250 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Pincode</label>
                    <input type="text" required placeholder="95014" value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-250 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950 focus:outline-none" />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button type="button" onClick={() => setShowNewAddressForm(false)} className="px-4 py-2 bg-transparent text-zinc-550 border rounded-xl text-xs hover:bg-zinc-100 transition">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold rounded-xl text-xs transition">Save Address</button>
                </div>
              </form>
            )}

            {/* Delivery Slots Selection */}
            <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-850">
              <h2 className="text-lg font-black tracking-tight">Select Delivery Slot</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  'Standard Free (2-3 business days)',
                  'Express Premium Delivery ($15, next day guaranteed)',
                  'Morning Slot Delivery (8:00 AM - 12:00 PM)',
                  'Evening Slot Delivery (5:00 PM - 9:00 PM)'
                ].map(slot => (
                  <label key={slot} className={`p-4 rounded-xl border flex items-center gap-3 cursor-pointer select-none transition ${deliverySlot === slot ? 'border-zinc-950 bg-zinc-50 dark:bg-zinc-900/40 dark:border-white' : 'border-zinc-200 dark:border-zinc-850'}`}>
                    <input type="radio" checked={deliverySlot === slot} onChange={() => setDeliverySlot(slot)} className="text-zinc-950 focus:ring-0" />
                    <span>{slot}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Gift Wrap checkbox */}
            <label className="flex items-center gap-3 p-4 border border-zinc-200 dark:border-zinc-850 bg-zinc-50/20 dark:bg-zinc-900/20 rounded-2xl cursor-pointer text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <input type="checkbox" checked={giftWrap} onChange={() => setGiftWrap(!giftWrap)} className="text-zinc-950 focus:ring-0 rounded" />
              <span>Complimentary Premium Gift Wrap with custom ribbon card (+ $5)</span>
            </label>

          </div>

          {/* Checkout Right Side Panel: Order Review */}
          <div className="lg:col-span-4 border border-zinc-250 dark:border-zinc-850 rounded-3xl p-5 space-y-4 bg-white dark:bg-zinc-900 shadow-sm text-xs">
            <h3 className="font-bold uppercase tracking-wider text-zinc-400">Order Summary</h3>
            
            <div className="divide-y divide-zinc-100 dark:divide-zinc-850 space-y-3 max-h-40 overflow-y-auto pb-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-2 pt-2.5 items-center">
                  <img src={item.product.images[0]} className="w-8 h-10 object-contain" referrerPolicy="no-referrer" />
                  <div className="flex-1 truncate">
                    <p className="font-bold truncate">{item.product.name}</p>
                    <p className="text-[10px] text-zinc-400">Qty: {item.quantity} | Size: {item.size}</p>
                  </div>
                  <span className="font-bold">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-150 dark:border-zinc-800 pt-3 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Promo Coupon Code</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              {giftWrap && (
                <div className="flex justify-between">
                  <span>Gift Wrap Ribbon</span>
                  <span>$5.00</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Taxes & GST</span>
                <span>{formatPrice(gst)}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-black text-sm border-t border-zinc-150 dark:border-zinc-800 pt-2.5 text-zinc-950 dark:text-white">
                <span>Order Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              onClick={handleProceedToPayment}
              className="w-full h-11 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold rounded-xl transition text-xs shadow-md cursor-pointer"
            >
              Continue to Secured Payment
            </button>
          </div>

        </div>
      )}

      {/* --- PAYMENT STEP --- */}
      {step === 'payment' && (
        <form onSubmit={handlePlaceOrderSubmit} className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
          
          {/* Payment Options Column */}
          <div className="md:col-span-8 space-y-6">
            <h2 className="text-lg font-black tracking-tight flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Select Secure Payment Method</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold uppercase">
              {[
                { id: 'card', label: 'Credit Card', icon: CreditCard },
                { id: 'upi', label: 'Simulated UPI', icon: Landmark },
                { id: 'netbanking', label: 'Net Banking', icon: Bank },
                { id: 'cod', label: 'COD (Cash)', icon: Phone }
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`p-4 border rounded-2xl flex flex-col items-center gap-2.5 transition cursor-pointer select-none ${
                    paymentMethod === opt.id
                      ? 'border-zinc-950 bg-zinc-50 dark:bg-zinc-900/40 dark:border-white text-zinc-950 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-850 text-zinc-400'
                  }`}
                >
                  <opt.icon className="w-5 h-5" />
                  <span className="text-[10px] tracking-wide">{opt.label}</span>
                </button>
              ))}
            </div>

            {/* PAYMENT FORMS PANEL */}
            <div className="bg-zinc-55 dark:bg-zinc-900 p-6 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
              
              {/* Card payment form */}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-550 block">Select Saved Credit Card</label>
                    <select
                      value={selectedCardId}
                      onChange={(e) => setSelectedCardId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-xl"
                    >
                      {savedCards.map(c => (
                        <option key={c.id} value={c.id}>{c.brand} (Holder: {c.holder}) •••• {c.number.slice(-4)}</option>
                      ))}
                      <option value="new">+ Add and authorize a new card</option>
                    </select>
                  </div>

                  {selectedCardId === 'new' && (
                    <div className="space-y-3.5 pt-3 border-t border-zinc-150 dark:border-zinc-800 animate-in slide-in-from-top duration-250">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">Credit Card Number</label>
                        <input type="text" placeholder="4242 4242 4242 4242" value={newCard.number} onChange={(e) => setNewCard({ ...newCard, number: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">Card Holder Name</label>
                        <input type="text" placeholder="JOHN DOE" value={newCard.holder} onChange={(e) => setNewCard({ ...newCard, holder: e.target.value.toUpperCase() })} className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase">Expiry Date</label>
                          <input type="text" placeholder="MM/YY" value={newCard.expiry} onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase">CVV Security Code</label>
                          <input type="password" placeholder="•••" value={newCard.cvv} onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })} className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-850 rounded-xl bg-white dark:bg-zinc-950" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* UPI Form */}
              {paymentMethod === 'upi' && (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-zinc-550 block">Enter UPI ID VPA handle</label>
                  <input
                    type="text"
                    placeholder="john@okhdfcbank"
                    value={upiVpa}
                    onChange={(e) => setUpiVpa(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-xl text-zinc-900 dark:text-white"
                  />
                  <p className="text-[10px] text-zinc-450 italic">Open your standard mobile payment application (e.g. GPay, PhonePe) to authorize after placing order.</p>
                </div>
              )}

              {/* Net banking dropdown */}
              {paymentMethod === 'netbanking' && (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-zinc-550 block">Select Your Bank</label>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-xl text-zinc-900 dark:text-white font-medium"
                  >
                    <option value="HDFC Bank">HDFC Bank Premium Services</option>
                    <option value="ICICI Bank">ICICI Luxe Wealth Bank</option>
                    <option value="State Bank of India">SBI Platinum Ingress</option>
                    <option value="Axis Bank">Axis Burgundy Direct</option>
                  </select>
                </div>
              )}

              {/* COD description */}
              {paymentMethod === 'cod' && (
                <div className="text-xs text-zinc-550 space-y-1 bg-amber-500/10 p-4 border border-amber-500/20 rounded-2xl text-amber-800 dark:text-amber-400">
                  <p className="font-bold">✓ Cash on Delivery Active:</p>
                  <p>You can pay using Cash, mobile wallets, or QR card terminals directly to the delivery associate upon arrival.</p>
                </div>
              )}

            </div>
          </div>

          {/* Pricing review sidebar with final trigger */}
          <div className="md:col-span-4 border border-zinc-250 dark:border-zinc-850 rounded-3xl p-5 space-y-4 bg-white dark:bg-zinc-900 shadow-sm text-xs">
            <h3 className="font-bold uppercase tracking-wider text-zinc-400">Secured Review</h3>
            
            <div className="space-y-2 border-b border-zinc-150 dark:border-zinc-850 pb-3">
              <div className="flex justify-between">
                <span>Total Items value</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Deduction</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              {giftWrap && (
                <div className="flex justify-between">
                  <span>Ribbon wrap</span>
                  <span>$5.00</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping Fees</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-black text-sm pt-2 border-t border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white">
                <span>Total Payable</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button type="button" onClick={() => setStep('details')} className="w-1/3 py-2.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 rounded-xl transition text-center font-bold flex items-center justify-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition shadow-md"
              >
                Place Final Order
              </button>
            </div>
          </div>

        </form>
      )}

      {/* --- SUCCESS STEP --- */}
      {step === 'success' && createdOrder && (
        <div className="max-w-xl mx-auto text-center py-12 sm:py-16 space-y-8 bg-zinc-50 dark:bg-zinc-900 p-6 sm:p-10 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-lg animate-in zoom-in duration-300">
          
          <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto shadow">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Transaction Approved</span>
            <h1 className="text-xl sm:text-2xl font-black">Your Order Has Been Confirmed!</h1>
            <p className="text-xs text-zinc-500">Thank you for shopping at LUXE. Your transaction has processed securely.</p>
          </div>

          {/* Details block */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 rounded-2xl text-left space-y-2 text-xs">
            <p className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
              <span className="text-zinc-400 uppercase font-bold text-[10px]">Order Reference ID</span>
              <span className="font-black text-zinc-850 dark:text-white font-mono">{createdOrder.id}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-zinc-400">Billed to:</span>
              <span className="font-bold text-zinc-700 dark:text-zinc-350">{createdOrder.address.name}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-zinc-400">Payment Channel:</span>
              <span className="font-bold text-zinc-700 dark:text-zinc-350">{createdOrder.paymentMethod}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-zinc-400">Delivery timeframe:</span>
              <span className="font-bold text-zinc-700 dark:text-zinc-350">{createdOrder.deliveryDate}</span>
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleDownloadInvoice}
              className="flex-1 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-3 px-4 rounded-xl transition text-xs flex items-center justify-center gap-2 shadow"
            >
              <Download className="w-4 h-4" />
              <span>Download Invoice Receipts</span>
            </button>
            <Link
              to="/dashboard"
              className="flex-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-zinc-800 dark:text-white font-bold py-3 px-4 rounded-xl transition text-xs flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Dashboard & Tracking</span>
            </Link>
          </div>

        </div>
      )}

    </div>
  );
}
