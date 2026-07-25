import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { User, MapPin, CreditCard, Heart, ShoppingBag, Bell, MessageSquare, Settings, LogOut, Check, Plus, Trash2, Send, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { FAQS } from '../data/dummyData';

export default function DashboardPage() {
  const {
    user,
    logout,
    updateProfile,
    addresses,
    addAddress,
    deleteAddress,
    savedCards,
    addCard,
    deleteCard,
    wishlist,
    moveWishlistToCart,
    toggleWishlist,
    orders,
    notifications,
    supportTickets,
    createSupportTicket,
    chatMessages,
    sendChatMessage,
    formatPrice,
    showToast
  } = useShop();

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';

  // State handlers
  const [name, setName] = useState(user?.name || 'Guest User');
  const [phone, setPhone] = useState(user?.phone || '9876543210');
  const [email, setEmail] = useState(user?.email || 'user@example.com');

  // Address add form
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddr, setNewAddr] = useState({ name: '', street: '', city: '', state: '', pincode: '', phone: '', isDefault: false });

  // Credit card add form
  const [showCardForm, setShowCardForm] = useState(false);
  const [newCard, setNewCard] = useState({ number: '', holder: '', expiry: '', cvv: '', brand: 'Visa' });

  // Ticket create form
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDesc, setTicketDesc] = useState('');

  // Live support chat input
  const [chatInput, setChatInput] = useState('');

  // FAQ Active accordion
  const [faqIdx, setFaqIdx] = useState(null);

  // Sync user values if they change
  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone);
      setEmail(user.email);
    }
  }, [user]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      showToast('All profile fields are required', 'error');
      return;
    }
    updateProfile({ name, phone, email });
  };

  const handleAddAddressSubmit = (e) => {
    e.preventDefault();
    if (!newAddr.name || !newAddr.street || !newAddr.city || !newAddr.state || !newAddr.pincode || !newAddr.phone) {
      showToast('Please fill out all address fields', 'error');
      return;
    }
    addAddress(newAddr);
    setShowAddressForm(false);
    setNewAddr({ name: '', street: '', city: '', state: '', pincode: '', phone: '', isDefault: false });
  };

  const handleAddCardSubmit = (e) => {
    e.preventDefault();
    if (!newCard.number || !newCard.holder || !newCard.expiry || !newCard.cvv) {
      showToast('Please complete all card fields', 'error');
      return;
    }
    addCard(newCard);
    setShowCardForm(false);
    setNewCard({ number: '', holder: '', expiry: '', cvv: '', brand: 'Visa' });
  };

  const handleCreateTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketDesc.trim()) {
      showToast('Please provide a subject and details', 'error');
      return;
    }
    createSupportTicket(ticketSubject, ticketDesc);
    setTicketSubject('');
    setTicketDesc('');
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (chatInput.trim()) {
      sendChatMessage(chatInput);
      setChatInput('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const setTab = (tab) => {
    setSearchParams({ tab });
  };

  return (
    <div id="dashboard-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Navigation Menu */}
        <aside className="lg:col-span-3 glass-panel sleek-shadow-md p-5 rounded-3xl space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-zinc-150 dark:border-zinc-800">
            <div className="w-10 h-10 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-black text-sm flex items-center justify-center uppercase">
              {name.charAt(0)}
            </div>
            <div className="truncate">
              <h3 className="font-bold text-xs sm:text-sm truncate">{name}</h3>
              <p className="text-[10px] text-zinc-450 truncate">{email}</p>
            </div>
          </div>

          <ul className="space-y-1 text-xs font-bold text-zinc-600 dark:text-zinc-400">
            {[
              { id: 'profile', label: 'Bespoke Profile', icon: User },
              { id: 'orders', label: 'Order History', icon: ShoppingBag },
              { id: 'addresses', label: 'Shipping Addresses', icon: MapPin },
              { id: 'cards', label: 'Secured Cards', icon: CreditCard },
              { id: 'wishlist', label: 'Saved Wishlist', icon: Heart },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'help', label: 'Luxe Support & Help', icon: MessageSquare }
            ].map(tab => (
              <li key={tab.id}>
                <button
                  onClick={() => setTab(tab.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition ${
                    activeTab === tab.id
                      ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-black'
                      : 'hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4.5 h-4.5" />
                  <span>{tab.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-zinc-150 dark:border-zinc-800">
            <button
              onClick={handleLogout}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/25 transition font-bold flex items-center gap-3"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        {/* Right Side: Tab Contents Panel */}
        <main className="lg:col-span-9 glass-panel sleek-shadow-md rounded-3xl p-6 sm:p-8 min-h-[480px]">
          
          {/* 1. BESPOKE PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-lg">
              <div className="space-y-1">
                <h2 className="text-lg font-black tracking-tight">Personal Information</h2>
                <p className="text-xs text-zinc-400">Manage your credentials and delivery designations</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Receiver Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Email Address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Phone Number</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950" />
                </div>
              </div>

              <button type="submit" className="px-6 py-2.5 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold rounded-xl text-xs transition shadow">
                Save and Lock Profile
              </button>
            </form>
          )}

          {/* 2. ORDER HISTORY TRACKING */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="text-lg font-black tracking-tight">Bespoke Orders</h2>
                <p className="text-xs text-zinc-400 font-medium">Review purchase details and live package delivery pipelines</p>
              </div>

              <div className="space-y-6">
                {orders.map((ord, idx) => (
                  <div key={ord.id} className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-150 dark:divide-zinc-800">
                    {/* Header bar */}
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 flex flex-wrap justify-between gap-3 text-xs">
                      <div className="flex gap-4">
                        <div>
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">Placed On</p>
                          <p className="font-bold text-zinc-700 dark:text-zinc-300">{ord.date}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">Reference ID</p>
                          <p className="font-bold text-zinc-700 dark:text-zinc-300 font-mono">{ord.id}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">Total Amount</p>
                          <p className="font-bold text-zinc-700 dark:text-zinc-300">{formatPrice(ord.priceDetails?.total || 100)}</p>
                        </div>
                      </div>
                      <div>
                        <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase ${ord.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-blue-500/10 text-blue-600 animate-pulse'}`}>{ord.status}</span>
                      </div>
                    </div>

                    {/* Products details */}
                    <div className="p-4 space-y-4">
                      {ord.items.map((it, itIdx) => (
                        <div key={itIdx} className="flex gap-3.5 items-center text-xs">
                          <img src={it.product.images[0]} className="w-10 h-12 object-contain" referrerPolicy="no-referrer" />
                          <div className="flex-1 truncate">
                            <p className="font-bold truncate text-zinc-800 dark:text-white">{it.product.name}</p>
                            <p className="text-[10px] text-zinc-400">Qty: {it.quantity} | Size: {it.size} | Color: {it.color?.name}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Live delivery steps tracking */}
                    <div className="p-4 bg-zinc-50/50 dark:bg-zinc-950/10 text-xs">
                      <p className="font-bold uppercase text-[9px] text-zinc-400 tracking-wider mb-3">Live Dispatch Pipeline</p>
                      <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                        {ord.trackingSteps?.map((step, sIdx) => (
                          <div key={sIdx} className="space-y-1">
                            <div className="flex items-center justify-center">
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[9px] border ${
                                step.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                              }`}>✓</span>
                            </div>
                            <p className="font-bold text-zinc-700 dark:text-zinc-300">{step.title}</p>
                            <p className="text-[9px] text-zinc-400">{step.date}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. SHIPPING ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="space-y-0.5">
                  <h2 className="text-lg font-black tracking-tight">Address Book</h2>
                  <p className="text-xs text-zinc-400">Manage registered delivery designations</p>
                </div>
                {!showAddressForm && (
                  <button onClick={() => setShowAddressForm(true)} className="flex items-center gap-1 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3 py-1.5 rounded-xl text-xs font-bold transition">
                    <Plus className="w-3.5 h-3.5" /> <span>Add New</span>
                  </button>
                )}
              </div>

              {/* Address Form */}
              {showAddressForm && (
                <form onSubmit={handleAddAddressSubmit} className="p-5 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4 text-xs animate-in slide-in-from-top duration-250">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400">Name</label>
                      <input type="text" required placeholder="John Doe" value={newAddr.name} onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })} className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400">Phone</label>
                      <input type="tel" required placeholder="Phone number" value={newAddr.phone} onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })} className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400">Street</label>
                    <input type="text" required placeholder="Street address" value={newAddr.street} onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })} className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" required placeholder="City" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} className="px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                    <input type="text" required placeholder="State" value={newAddr.state} onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })} className="px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                    <input type="text" required placeholder="Pincode" value={newAddr.pincode} onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })} className="px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                  </div>
                  <div className="flex justify-end gap-2.5">
                    <button type="button" onClick={() => setShowAddressForm(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold rounded-xl">Add</button>
                  </div>
                </form>
              )}

              {/* List addresses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map(addr => (
                  <div key={addr.id} className="p-4 border border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/30 rounded-2xl text-xs space-y-2 flex flex-col justify-between">
                    <div className="space-y-1">
                      <p className="font-bold flex justify-between items-center text-zinc-800 dark:text-white">
                        <span>{addr.name}</span>
                        {addr.isDefault && <span className="text-[9px] bg-zinc-200 dark:bg-zinc-850 text-zinc-500 px-1.5 py-0.5 rounded uppercase font-bold">Default</span>}
                      </p>
                      <p className="text-zinc-500 leading-relaxed truncate">{addr.street}</p>
                      <p className="text-zinc-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                    </div>
                    <div className="flex justify-between items-center pt-2.5 border-t border-zinc-150 dark:border-zinc-800 text-[10px] text-zinc-400">
                      <span>{addr.phone}</span>
                      <button onClick={() => deleteAddress(addr.id)} className="text-rose-500 hover:underline">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SECURED CARDS */}
          {activeTab === 'cards' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="space-y-0.5">
                  <h2 className="text-lg font-black tracking-tight">Saved Cards</h2>
                  <p className="text-xs text-zinc-400">Securely saved Credit/Debit cards for quick checkout</p>
                </div>
                {!showCardForm && (
                  <button onClick={() => setShowCardForm(true)} className="flex items-center gap-1 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3 py-1.5 rounded-xl text-xs font-bold transition">
                    <Plus className="w-3.5 h-3.5" /> <span>Add Card</span>
                  </button>
                )}
              </div>

              {/* Add card form */}
              {showCardForm && (
                <form onSubmit={handleAddCardSubmit} className="p-5 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4 text-xs animate-in slide-in-from-top duration-250">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400">Card Number</label>
                    <input type="text" placeholder="4242 4242 4242 4242" value={newCard.number} onChange={(e) => setNewCard({ ...newCard, number: e.target.value })} className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400">Cardholder Name</label>
                    <input type="text" placeholder="JOHN DOE" value={newCard.holder} onChange={(e) => setNewCard({ ...newCard, holder: e.target.value.toUpperCase() })} className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM/YY" value={newCard.expiry} onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })} className="px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                    <input type="password" placeholder="CVV" value={newCard.cvv} onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })} className="px-3 py-2 border rounded-xl bg-white dark:bg-zinc-900" />
                  </div>
                  <div className="flex justify-end gap-2.5">
                    <button type="button" onClick={() => setShowCardForm(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold rounded-xl">Save Card</button>
                  </div>
                </form>
              )}

              {/* Display saved cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedCards.map(card => (
                  <div key={card.id} className="p-5 border border-zinc-200 dark:border-zinc-800 bg-zinc-950 dark:bg-zinc-900 text-white rounded-2xl text-xs space-y-4 flex flex-col justify-between h-36 relative overflow-hidden shadow">
                    <div className="absolute right-4 top-4 font-black tracking-widest text-white/20 text-xl font-serif">{card.brand}</div>
                    
                    <div className="space-y-1">
                      <p className="text-[10px] text-white/40 uppercase font-black">Authorized Wealth Card</p>
                      <p className="text-sm font-black tracking-widest font-mono">{card.number}</p>
                    </div>

                    <div className="flex justify-between items-baseline text-[10px] text-white/50 pt-2 border-t border-white/10">
                      <div>
                        <p className="uppercase tracking-wide">Card Holder</p>
                        <p className="font-bold text-white text-[11px] font-mono">{card.holder}</p>
                      </div>
                      <button onClick={() => deleteCard(card.id)} className="text-rose-400 hover:underline">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. SAVED WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="text-lg font-black tracking-tight">Saved Wishlist</h2>
                <p className="text-xs text-zinc-400">Items you bookmarked for later consideration</p>
              </div>

              {wishlist.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {wishlist.map(product => (
                    <div key={product.id} className="p-4 border border-zinc-250 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/30 rounded-2xl flex gap-3">
                      <img src={product.images[0]} className="w-12 h-14 object-contain" referrerPolicy="no-referrer" />
                      <div className="flex-1 space-y-1.5 truncate">
                        <p className="font-bold truncate text-zinc-850 dark:text-white">{product.name}</p>
                        <p className="font-semibold text-zinc-500">{formatPrice(product.price)}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => moveWishlistToCart(product)}
                            className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3 py-1 rounded font-bold cursor-pointer"
                          >
                            Add to Cart
                          </button>
                          <button
                            onClick={() => toggleWishlist(product)}
                            className="text-rose-500 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-zinc-400">
                  Your wishlist is empty.
                </div>
              )}
            </div>
          )}

          {/* 6. NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="text-lg font-black tracking-tight">System Alerts Log</h2>
                <p className="text-xs text-zinc-400">Exclusive discounts and delivery status logs</p>
              </div>

              <div className="divide-y divide-zinc-150 dark:divide-zinc-800 border rounded-2xl overflow-hidden bg-zinc-50/30 dark:bg-zinc-950/20">
                {notifications.map(n => (
                  <div key={n.id} className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition">
                    <p className="font-bold flex justify-between items-center">
                      <span>{n.title}</span>
                      <span className="text-[10px] text-zinc-450 font-normal">{n.date}</span>
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. SUPPORT AND FAQ */}
          {activeTab === 'help' && (
            <div className="space-y-8">
              
              {/* FAQs Accordion */}
              <div className="space-y-4">
                <h3 className="font-black text-sm uppercase tracking-wider text-zinc-400">Frequently Asked Questions</h3>
                <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-zinc-50/30 dark:bg-zinc-950/20 divide-y divide-zinc-150 dark:divide-zinc-850">
                  {FAQS.map((faq, i) => (
                    <div key={i} className="text-xs">
                      <button
                        onClick={() => setFaqIdx(faqIdx === i ? null : i)}
                        className="w-full text-left p-4 font-bold flex justify-between items-center hover:bg-zinc-100 dark:hover:bg-zinc-850/30"
                      >
                        <span>{faq.q}</span>
                        <span>{faqIdx === i ? '−' : '+'}</span>
                      </button>
                      {faqIdx === i && (
                        <div className="p-4 bg-white dark:bg-zinc-900 text-zinc-500 border-t border-zinc-100 dark:border-zinc-850">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Live support Chat Simulator */}
              <div className="space-y-4">
                <h3 className="font-black text-sm uppercase tracking-wider text-zinc-400">Luxe Support Live Concierge Chat</h3>
                <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-80 bg-zinc-50 dark:bg-zinc-950/40">
                  
                  {/* Messages stage */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-sm ${
                          msg.sender === 'user'
                            ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-tr-none'
                            : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-tl-none'
                        }`}>
                          <p>{msg.text}</p>
                          <span className="text-[8px] text-zinc-400 mt-1 block text-right">{msg.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat input box */}
                  <form onSubmit={handleSendChat} className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Type your question (e.g. standard refund processing duration...)"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-xl bg-transparent focus:outline-none"
                    />
                    <button type="submit" className="p-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl">
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>

                </div>
              </div>

              {/* Create new support ticket */}
              <form onSubmit={handleCreateTicketSubmit} className="p-5 border border-zinc-200 dark:border-zinc-800 bg-zinc-50/25 dark:bg-zinc-900/10 rounded-2xl space-y-4 text-xs">
                <h3 className="font-black text-sm uppercase tracking-wider text-zinc-400">File Support Ticket</h3>
                <div className="space-y-3">
                  <input type="text" required placeholder="Subject (e.g. Sizing inquiry for Zara Wool coat)" value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} className="w-full px-3 py-2.5 border rounded-xl bg-white dark:bg-zinc-900" />
                  <textarea required placeholder="Detailed description of your issue..." value={ticketDesc} onChange={(e) => setTicketDesc(e.target.value)} className="w-full px-3 py-2.5 border rounded-xl bg-white dark:bg-zinc-900 h-24 resize-none" />
                </div>
                <button type="submit" className="px-4 py-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold rounded-xl">Create Ticket</button>
              </form>

              {/* Support ticket list */}
              {supportTickets.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-bold text-zinc-500 uppercase text-[10px]">Your support Tickets ({supportTickets.length})</h4>
                  <div className="divide-y divide-zinc-150 dark:divide-zinc-800 border rounded-xl overflow-hidden text-xs bg-white dark:bg-zinc-950">
                    {supportTickets.map(tk => (
                      <div key={tk.id} className="p-3.5 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-zinc-800 dark:text-zinc-200">{tk.subject}</p>
                          <p className="text-[10px] text-zinc-400 font-mono">Reference: {tk.id} | Date: {tk.date}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${tk.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>{tk.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </main>

      </div>

    </div>
  );
}
