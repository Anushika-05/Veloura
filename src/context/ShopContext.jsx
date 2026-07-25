import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, COUPONS } from '../data/dummyData';

const ShopContext = createContext(null);

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}

export function ShopProvider({ children }) {
  // --- Dark Mode State ---
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  // --- Localization & Currency ---
  const [language, setLanguage] = useState('EN');
  const [currency, setCurrency] = useState('USD');
  const currencySymbol = currency === 'USD' ? '$' : '₹';
  const currencyRate = currency === 'USD' ? 1 : 83; // Conversion rate demo

  const formatPrice = (val) => {
    return `${currencySymbol}${(val * currencyRate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  // --- Authentication State ---
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [usersList, setUsersList] = useState(() => {
    const saved = localStorage.getItem('usersList');
    return saved ? JSON.parse(saved) : [
      { email: 'user@example.com', password: 'Password123', name: 'John Doe', phone: '9876543210' }
    ];
  });

  const signup = (name, email, password, phone) => {
    if (usersList.some(u => u.email === email)) {
      showToast('Email already exists', 'error');
      return false;
    }
    const newUser = { name, email, password, phone, addresses: [], cards: [] };
    const updated = [...usersList, newUser];
    setUsersList(updated);
    localStorage.setItem('usersList', JSON.stringify(updated));
    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    showToast(`Account created successfully! Welcome ${name}`, 'success');
    addNotification('Welcome!', 'Thank you for joining our Premium E-Commerce Hub. Start shopping your favorite luxury apparel.', 'promotion');
    return true;
  };

  const login = (email, password) => {
    const found = usersList.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('currentUser', JSON.stringify(found));
      showToast(`Welcome back, ${found.name}!`, 'success');
      return true;
    }
    showToast('Invalid email or password', 'error');
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    showToast('Logged out successfully', 'success');
  };

  const updateProfile = (updatedFields) => {
    if (!user) return;
    const updatedUser = { ...user, ...updatedFields };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    const updatedList = usersList.map(u => u.email === user.email ? updatedUser : u);
    setUsersList(updatedList);
    localStorage.setItem('usersList', JSON.stringify(updatedList));
    showToast('Profile updated successfully', 'success');
  };

  // --- Address Book ---
  const [addresses, setAddresses] = useState(() => {
    return [
      { id: '1', name: 'John Doe', street: '12 Luxury Drive, Apple Block', city: 'Cupertino', state: 'CA', pincode: '95014', phone: '9876543210', isDefault: true },
      { id: '2', name: 'John Doe Office', street: 'Infinity Loop Building 4', city: 'San Jose', state: 'CA', pincode: '95123', phone: '9988776655', isDefault: false }
    ];
  });

  const addAddress = (addr) => {
    const newAddr = { ...addr, id: Date.now().toString() };
    if (newAddr.isDefault) {
      setAddresses(prev => prev.map(a => ({ ...a, isDefault: false })).concat(newAddr));
    } else {
      setAddresses(prev => [...prev, newAddr]);
    }
    showToast('Address added successfully', 'success');
  };

  const deleteAddress = (id) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
    showToast('Address deleted', 'success');
  };

  // --- Saved Cards ---
  const [savedCards, setSavedCards] = useState([
    { id: '1', number: '•••• •••• •••• 4242', holder: 'JOHN DOE', expiry: '12/28', brand: 'Visa' },
    { id: '2', number: '•••• •••• •••• 5555', holder: 'JOHN DOE', expiry: '06/29', brand: 'MasterCard' }
  ]);

  const addCard = (card) => {
    setSavedCards(prev => [...prev, { ...card, id: Date.now().toString() }]);
    showToast('Card saved securely', 'success');
  };

  const deleteCard = (id) => {
    setSavedCards(prev => prev.filter(c => c.id !== id));
    showToast('Card removed', 'success');
  };

  // --- Cart State ---
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedForLater, setSavedForLater] = useState([]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, color, size, qty = 1) => {
    const existing = cart.find(item => item.product.id === product.id && item.color?.name === color?.name && item.size === size);
    if (existing) {
      setCart(prev => prev.map(item =>
        (item.product.id === product.id && item.color?.name === color?.name && item.size === size)
          ? { ...item, quantity: item.quantity + qty }
          : item
      ));
    } else {
      setCart(prev => [...prev, { product, color, size, quantity: qty }]);
    }
    showToast(`${product.name} added to cart`, 'success');
  };

  const removeFromCart = (productId, colorName, size) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.color?.name === colorName && item.size === size)));
    showToast('Product removed from cart', 'success');
  };

  const updateCartQuantity = (productId, colorName, size, qty) => {
    if (qty <= 0) {
      removeFromCart(productId, colorName, size);
      return;
    }
    setCart(prev => prev.map(item =>
      (item.product.id === productId && item.color?.name === colorName && item.size === size)
        ? { ...item, quantity: qty }
        : item
    ));
  };

  const moveToSaveForLater = (item) => {
    removeFromCart(item.product.id, item.color?.name, item.size);
    setSavedForLater(prev => [...prev, item]);
    showToast('Saved for later', 'success');
  };

  const moveFromSaveForLaterToCart = (item) => {
    setSavedForLater(prev => prev.filter(i => !(i.product.id === item.product.id && i.color?.name === item.color?.name && i.size === item.size)));
    addToCart(item.product, item.color, item.size, item.quantity);
  };

  // --- Wishlist State ---
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product) => {
    const isWishlisted = wishlist.some(item => item.id === product.id);
    if (isWishlisted) {
      setWishlist(prev => prev.filter(item => item.id !== product.id));
      showToast(`${product.name} removed from wishlist`, 'success');
    } else {
      setWishlist(prev => [...prev, product]);
      showToast(`${product.name} added to wishlist`, 'success');
    }
  };

  const moveWishlistToCart = (product) => {
    setWishlist(prev => prev.filter(item => item.id !== product.id));
    addToCart(product, product.colors?.[0] || null, product.sizes?.[0] || 'Standard', 1);
  };

  // --- Order Management & Tracking ---
  const [orders, setOrders] = useState([
    {
      id: 'OD1049281',
      date: '2026-07-02',
      status: 'Delivered',
      deliveryDate: '2026-07-04',
      items: [
        { product: PRODUCTS[0], color: { name: 'Space Gray', code: '#1f2937' }, size: 'Standard', quantity: 1, priceAtPurchase: 349 }
      ],
      address: { name: 'John Doe', street: '12 Luxury Drive', city: 'Cupertino', state: 'CA', pincode: '95014' },
      paymentMethod: 'Credit Card (Visa)',
      priceDetails: { subtotal: 349, discount: 0, shipping: 0, gst: 18, total: 367 },
      trackingSteps: [
        { title: 'Order Confirmed', date: 'July 02, 2026 10:30 AM', done: true },
        { title: 'Shipped', date: 'July 03, 2026 04:12 PM', done: true },
        { title: 'Out For Delivery', date: 'July 04, 2026 09:00 AM', done: true },
        { title: 'Delivered', date: 'July 04, 2026 02:45 PM', done: true }
      ]
    },
    {
      id: 'OD1049580',
      date: '2026-07-09',
      status: 'Shipped',
      deliveryDate: '2026-07-12',
      items: [
        { product: PRODUCTS[1], color: { name: 'Neon Red', code: '#ef4444' }, size: 'US 10', quantity: 1, priceAtPurchase: 180 },
        { product: PRODUCTS[2], color: { name: 'Camel Tan', code: '#c5a880' }, size: 'M', quantity: 1, priceAtPurchase: 220 }
      ],
      address: { name: 'John Doe', street: 'Infinity Loop Building 4', city: 'San Jose', state: 'CA', pincode: '95123' },
      paymentMethod: 'UPI (GPay)',
      priceDetails: { subtotal: 400, discount: 40, shipping: 0, gst: 20, total: 380 },
      trackingSteps: [
        { title: 'Order Confirmed', date: 'July 09, 2026 02:15 PM', done: true },
        { title: 'Shipped', date: 'July 10, 2026 08:30 AM', done: true },
        { title: 'Out For Delivery', date: 'In transit', done: false },
        { title: 'Delivered', date: 'Expected July 12', done: false }
      ]
    }
  ]);

  const placeOrder = (address, paymentMethod, giftWrap, slot) => {
    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const discount = activeCoupon ? activeCoupon.discountVal || 0 : 0;
    const gst = Math.round(subtotal * 0.05); // 5% flat GST for simplicity
    const shipping = subtotal > 150 ? 0 : 15;
    const total = subtotal - discount + gst + shipping + (giftWrap ? 5 : 0);

    const newOrder = {
      id: 'OD' + Math.floor(1000000 + Math.random() * 9000000),
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      deliveryDate: slot || 'Expected 2-3 business days',
      items: cart.map(item => ({
        product: item.product,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        priceAtPurchase: item.product.price
      })),
      address,
      paymentMethod,
      giftWrap,
      priceDetails: { subtotal, discount, shipping, gst, total },
      trackingSteps: [
        { title: 'Order Placed', date: new Date().toLocaleString(), done: true },
        { title: 'Shipped', date: 'Pending', done: false },
        { title: 'Out For Delivery', date: 'Pending', done: false },
        { title: 'Delivered', date: 'Pending', done: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setActiveCoupon(null);
    showToast('Order placed successfully!', 'success');
    addNotification('Order Confirmed', `Your order ${newOrder.id} has been placed successfully and will be delivered shortly.`, 'order');
    return newOrder;
  };

  // --- Coupon Logic ---
  const [activeCoupon, setActiveCoupon] = useState(null);

  const applyCoupon = (code) => {
    const found = COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (!found) {
      showToast('Coupon code not found', 'error');
      return false;
    }
    const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    if (cartSubtotal < found.minCartValue) {
      showToast(`Minimum purchase of $${found.minCartValue} required`, 'error');
      return false;
    }

    const discountVal = Math.round((cartSubtotal * found.discount) / 100);
    setActiveCoupon({ ...found, discountVal });
    showToast(`Coupon ${code} applied successfully!`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    showToast('Coupon removed', 'success');
  };

  // --- Support Tickets & Live Chat Mock ---
  const [supportTickets, setSupportTickets] = useState([
    { id: 'TK-4821', subject: 'Refund delay', status: 'Resolved', date: 'July 05, 2026' },
    { id: 'TK-9284', subject: 'Inquiry on sizing', status: 'Open', date: 'July 10, 2026' }
  ]);

  const [chatMessages, setChatMessages] = useState([
    { sender: 'agent', text: 'Hello! Welcome to Luxe Support. How can we elevate your shopping experience today?', time: '10:00 AM' }
  ]);

  const sendChatMessage = (text) => {
    setChatMessages(prev => [...prev, { sender: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    
    // Simulate smart support response
    setTimeout(() => {
      let reply = "Thank you for reaching out. A premium shopping assistant is reviewing your inquiry.";
      if (text.toLowerCase().includes('refund') || text.toLowerCase().includes('return')) {
        reply = "For returns, please visit your Orders dashboard, select the delivered product, and press 'Initiate Return'. The process is fully automated.";
      } else if (text.toLowerCase().includes('size') || text.toLowerCase().includes('fit')) {
        reply = "Our fashion collection follows Zara tailored fits. Please check our detailed sizing chart on the product detail panel.";
      } else if (text.toLowerCase().includes('coupon') || text.toLowerCase().includes('discount')) {
        reply = "You can use code LUXURY20 for a premium 20% discount on order carts exceeding $200!";
      }

      setChatMessages(prev => [...prev, { sender: 'agent', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 1200);
  };

  const createSupportTicket = (subject, description) => {
    const newTicket = {
      id: 'TK-' + Math.floor(1000 + Math.random() * 9000),
      subject,
      description,
      status: 'Open',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
    };
    setSupportTickets(prev => [newTicket, ...prev]);
    showToast('Support ticket created successfully', 'success');
  };

  // --- Notification Logs ---
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Summer Flash Sale Live', message: 'Enjoy up to 25% flat discounts across select Nike and Zara styles.', type: 'promotion', date: '2 hours ago', read: false },
    { id: 2, title: 'Order Shipped', message: 'Your package OD1049580 has left our Apple hub and is in transit.', type: 'order', date: '1 day ago', read: true }
  ]);

  const addNotification = (title, message, type) => {
    const newNotify = {
      id: Date.now(),
      title,
      message,
      type,
      date: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotify, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('Notifications marked as read', 'success');
  };

  // --- Recently Viewed Products ---
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const addRecentlyViewed = (product) => {
    if (!product) return;
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 5); // Limit to last 5
    });
  };

  // --- Comparison System ---
  const [compareList, setCompareList] = useState([]);

  const toggleCompare = (product) => {
    if (compareList.some(p => p.id === product.id)) {
      setCompareList(prev => prev.filter(p => p.id !== product.id));
      showToast('Product removed from compare list', 'success');
    } else {
      if (compareList.length >= 3) {
        showToast('Can only compare up to 3 products', 'error');
        return;
      }
      setCompareList(prev => [...prev, product]);
      showToast('Product added to compare list', 'success');
    }
  };

  // --- Custom Lightweight Toast State ---
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  return (
    <ShopContext.Provider value={{
      darkMode,
      toggleDarkMode,
      language,
      setLanguage,
      currency,
      setCurrency,
      formatPrice,
      user,
      signup,
      login,
      logout,
      updateProfile,
      addresses,
      addAddress,
      deleteAddress,
      savedCards,
      addCard,
      deleteCard,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      savedForLater,
      moveToSaveForLater,
      moveFromSaveForLaterToCart,
      wishlist,
      toggleWishlist,
      moveWishlistToCart,
      orders,
      placeOrder,
      activeCoupon,
      applyCoupon,
      removeCoupon,
      supportTickets,
      createSupportTicket,
      chatMessages,
      sendChatMessage,
      notifications,
      markAllNotificationsRead,
      recentlyViewed,
      addRecentlyViewed,
      compareList,
      toggleCompare,
      toasts,
      showToast
    }}>
      {children}
    </ShopContext.Provider>
  );
}
