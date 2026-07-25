/**
 * Dummy Data for Premium E-Commerce Hub
 * High-quality assets, categories, and catalogs.
 */

export const CATEGORIES = [
  {
    id: 'dresses',
    name: 'Dresses',
    image: 'https://i.pinimg.com/736x/56/1c/68/561c684531505903bc1a54b126c3795b.jpg',
    subcategories: ["Men's Dresses", "Women's Dresses", "Kids' Dresses"]
  },
  {
    id: 'Mens wear',
    name: 'Men\'s Wear',
    image: 'https://i.pinimg.com/vwebp/736x/0b/08/78/0b08789437bc614d0b361580c5352204.webp',
    subcategories: ["Men's Dresses", "Women's Dresses", "Kids' Dresses"]
  },
  {
    id: 'Kids wear',
    name: 'Kids\' Wear',
    image: 'https://i.pinimg.com/736x/c2/51/37/c25137ad91093844d76f7b083fa7e541.jpg',
    subcategories: ["Men's Dresses", "Women's Dresses", "Kids' Dresses"]
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: 'https://i.pinimg.com/1200x/61/88/4f/61884f1553e8ab7793f7b71a54e16115.jpg',
    subcategories: ["Men's Accessories", "Women's Accessories", "Kids' Accessories"]
  },
  {
    id: 'beauty',
    name: 'Beauty & Skincare',
    image: 'https://i.pinimg.com/736x/2e/01/ca/2e01caa18a123f12bfd65c8919858f1e.jpg',
    subcategories: ["Men's Beauty", "Women's Beauty", "Kids & Baby Creams"]
  }
];

export const BRANDS = [
  { name: 'Zara', logo: 'ZARA' },
  { name: 'Ck', logo: 'Ck' },
  { name: 'Nike', logo: '✔' },
  { name: 'H&M', logo: 'H&M' },
  { name: 'Gucci', logo: 'G' },
  { name: 'Chanel', logo: 'C' }
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Men's Premium Traditional Sherwani Dress",
    category: "dresses",
    subcategory: "Men's Dresses",
    brand: "Myntra Luxe",
    price: 349,
    originalPrice: 429,
    discount: 18,
    rating: 4.8,
    reviewsCount: 142,
    images: [
      'https://i.pinimg.com/vwebp/1200x/aa/6f/fe/aa6ffefc7ff5e0ed65ee596845d9c6a7.webp',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Royal Ivory', code: '#fef3c7' },
      { name: 'Crimson Gold', code: '#991b1b' }
    ],
    description: 'A masterpiece of traditional craftsmanship. This royal ivory Sherwani is hand-embroidered with intricate golden zari threads and tailored to perfection for celebratory milestones.',
    specifications: [
      { label: 'Material', value: 'Pure Banarasi Silk Blend' },
      { label: 'Embroidery', value: 'Handcrafted Zari & Resham work' },
      { label: 'Includes', value: 'Sherwani Jacket, Kurta, Churidar Pajama' }
    ],
    offers: [
      'Bank Offer: Flat 10% off on premium luxury card products.'
    ],
    stock: 12,
    deliveryDays: 3,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Myntra Luxe Royal', rating: 4.8, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 2,
    name: "Men's Classic Italian Tailored Three-Piece Suit",
    category: "dresses",
    subcategory: "Men's Dresses",
    brand: "Zara",
    price: 450,
    originalPrice: 599,
    discount: 25,
    rating: 4.9,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Midnight Navy', code: '#1e3a8a' },
      { name: 'Charcoal Grey', code: '#374151' }
    ],
    description: 'Sartorial perfection from Naples. Hand-tailored from Italian superfine wool, featuring a structured double-breasted vest, notched-lapel jacket, and slim-fit trousers.',
    specifications: [
      { label: 'Material', value: '100% Superfine Italian Merino Wool' },
      { label: 'Fit', value: 'Sleek Slim-Fit' },
      { label: 'Weave', value: 'Classic Herringbone' }
    ],
    offers: [
      'Exclusive Event: Complimentary premium tie and pocket square set.'
    ],
    stock: 8,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: true,
    seller: { name: 'Zara Premium Hub', rating: 4.7, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 3,
    name: "Ethereal Plissé Silk Gown",
    category: "dresses",
    subcategory: "Women's Dresses",
    brand: "Zara",
    price: 189,
    originalPrice: 249,
    discount: 24,
    rating: 4.8,
    reviewsCount: 124,
    images: [
      'https://i.pinimg.com/vwebp/736x/a0/c2/06/a0c2063894981f485fd7862e41197b03.webp',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Emerald Green', code: '#065f46' },
      { name: 'Rose Quartz', code: '#f43f5e' }
    ],
    description: 'Crafted from flowing plissé silk, this breathtaking gown features a pleated texture, an elegant halter neckline, and a subtle low-back cutout. It moves with graceful fluid motion.',
    specifications: [
      { label: 'Material', value: '100% Organic Mulberry Plissé Silk' },
      { label: 'Length', value: 'Elegant Floor-Length' },
      { label: 'Wash Care', value: 'Dry Clean Only' }
    ],
    offers: [
      'Zara Club: Earn double loyalty points on purchase.'
    ],
    stock: 15,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Zara Luxe Boutique', rating: 4.9, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 4,
    name: "Midnight Velvet Corset Gown",
    category: "dresses",
    subcategory: "Women's Dresses",
    brand: "Myntra Luxe",
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.9,
    reviewsCount: 56,
    images: [
      'https://i.pinimg.com/1200x/b5/30/6c/b5306c46272fa7ac24ef7169fcf0713c.jpg',
      'https://i.pinimg.com/1200x/b5/30/6c/b5306c46272fa7ac24ef7169fcf0713c.jpg'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Deep Onyx', code: '#18181b' },
      { name: 'Royal Sapphire', code: '#1d4ed8' }
    ],
    description: 'Heavyweight velvet masterpiece with dynamic boned corset bodice and a daring thigh-high slit. Tailored to outline an unforgettable high-society contour.',
    specifications: [
      { label: 'Material', value: 'Heavyweight Italian Cotton Velvet' },
      { label: 'Corsetry', value: 'Underwired Steel Boning' },
      { label: 'Lining', value: 'Premium Stretch Satin' }
    ],
    offers: [
      'Alterations: Complimentary in-store fitting and modifications.'
    ],
    stock: 7,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: false,
    isDeal: true,
    seller: { name: 'Myntra Luxe Signature', rating: 4.9, returnPolicy: '7 Days Security Return' }
  },
  {
    id: 5,
    name: "Pleated Tulle Party Dress",
    category: "dresses",
    subcategory: "Women's Dresses",
    brand: "Zara",
    price: 65,
    originalPrice: 89,
    discount: 27,
    rating: 4.7,
    reviewsCount: 94,
    images: [
      'https://i.pinimg.com/736x/df/7f/7e/df7f7e85d99e073dc8a3b919c8513098.jpg',
      'https://i.pinimg.com/736x/df/7f/7e/df7f7e85d99e073dc8a3b919c8513098.jpg'
    ],
    sizes: ['4-5 Y', '6-7 Y', '8-9 Y', '10-11 Y'],
    colors: [
      { name: 'Blush Pink', code: '#fbcfe8' },
      { name: 'Cloud White', code: '#fafafa' }
    ],
    description: 'Perfect for little dancers and grand family dinners. Made of organic light tulle layering with gentle inner cotton lining to avoid skin irritation.',
    specifications: [
      { label: 'Material', value: '100% Recycled Soft Tulle' },
      { label: 'Lining', value: '100% Hypoallergenic Organic Cotton' },
      { label: 'Closure', value: 'Easy Back Snap Buttons' }
    ],
    offers: [
      'Bundle Offer: Buy 2 get 15% off on kids wear.'
    ],
    stock: 20,
    deliveryDays: 3,
    isTrending: false,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Zara Kids Corner', rating: 4.8, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 6,
    name: "Mens' Premium Linen Blazer & Trouser Suit Set",
    category: "dresses",
    subcategory: "Mens Dresses",
    brand: "H&M",
    price: 85,
    originalPrice: 110,
    discount: 22,
    rating: 4.6,
    reviewsCount: 74,
    images: [
      'https://i.pinimg.com/736x/4e/25/3d/4e253dcd514fb10bc8a21361db666dc9.jpg',
      'https://i.pinimg.com/736x/4e/25/3d/4e253dcd514fb10bc8a21361db666dc9.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Desert Beige', code: '#f5f5dc' },
      { name: 'Classic Charcoal', code: '#2e2e2e' }
    ],
    description: 'Extremely handsome tailored smart-casual suit set for little gentlemen. Light, breathable linen structure keeps them comfy all day long.',
    specifications: [
      { label: 'Material', value: '60% Flax Linen, 40% Cotton Blend' },
      { label: 'Includes', value: 'Blazer, Adjusted Trousers, Bow Tie' },
      { label: 'Waistband', value: 'Elasticated adjustable waist' }
    ],
    offers: [
      'H&M Member special: Flat $10 instant discount.'
    ],
    stock: 15,
    deliveryDays: 3,
    isTrending: true,
    isBestseller: false,
    isDeal: false,
    seller: { name: 'H&M Kids Official', rating: 4.6, returnPolicy: '30 Days Return' }
  },
  {
    id: 7,
    name: "WOMENS Organic Cotton Floral Summer Dress",
    category: "dresses",
    subcategory: "Women's Dresses",
    brand: "H&M",
    price: 49,
    originalPrice: 65,
    discount: 24,
    rating: 4.8,
    reviewsCount: 110,
    images: [
      'https://i.pinimg.com/736x/a5/38/7b/a5387b29a98a033c8bf5058f9e2541e9.jpg',
      'https://i.pinimg.com/736x/a5/38/7b/a5387b29a98a033c8bf5058f9e2541e9.jpg'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sunny Sunflower', code: '#fef08a' },
      { name: 'Meadow Floral', code: '#86efac' }
    ],
    description: 'A breezy, lightweight summer dress decorated with gorgeous hand-painted floral motifs. Crafted entirely from sustainably-sourced organic cotton for ultimate cloud-like softness.',
    specifications: [
      { label: 'Material', value: '100% Organic Certified Cotton' },
      { label: 'Design', value: 'Hand-painted summer botanical pattern' },
      { label: 'Weight', value: 'Ultra-lightweight breathable weave' }
    ],
    offers: [
      'Special Promo: Complimenting matching hair-band included!'
    ],
    stock: 18,
    deliveryDays: 3,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'H&M Kids Official', rating: 4.6, returnPolicy: '30 Days Return' }
  },
  {
    id: 8,
    name: "Baby's Premium Knit Organic Romper with Hood",
    category: "dresses",
    subcategory: "Kids' Dresses",
    brand: "Zara",
    price: 38,
    originalPrice: 48,
    discount: 20,
    rating: 4.9,
    reviewsCount: 65,
    images: [
      'https://i.pinimg.com/1200x/61/7f/43/617f43ef7b320085840a38bd1e2a6371.jpg',
      'https://i.pinimg.com/1200x/61/7f/43/617f43ef7b320085840a38bd1e2a6371.jpg'
    ],
    sizes: ['0-3 M', '3-6 M', '6-12 M', '12-18 M'],
    colors: [
      { name: 'Oatmeal Knit', code: '#e4e4e7' },
      { name: 'Sage Green', code: '#d1fae5' }
    ],
    description: 'Extremely soft and adorable knit romper featuring a playful hooded design with tiny animal ears. Tailored with easy snap-buttons at the bottom for easy diaper changes.',
    specifications: [
      { label: 'Material', value: '100% GOTS-Certified Organic Cotton Knit' },
      { label: 'Features', value: 'Playful hood with 3D ears, bottom snap-buttons' },
      { label: 'Care', value: 'Machine washable, gentle tumble dry' }
    ],
    offers: [
      'Bundle Offer: Save 15% when purchased along with Baby Swaddles.'
    ],
    stock: 14,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: false,
    isDeal: true,
    seller: { name: 'Zara Kids Corner', rating: 4.8, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 9,
    name: "Men's Full-Grain Saffiano Leather Wallet",
    category: "accessories",
    subcategory: "Men's Accessories",
    brand: "Gucci",
    price: 220,
    originalPrice: 280,
    discount: 21,
    rating: 4.9,
    reviewsCount: 104,
    images: [
      'https://i.pinimg.com/736x/dc/16/72/dc1672befff5b3ebd6257a1938c84c4a.jpg',
      'https://i.pinimg.com/736x/dc/16/72/dc1672befff5b3ebd6257a1938c84c4a.jpg'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Saddle Brown', code: '#78350f' },
      { name: 'Onyx Black', code: '#09090b' }
    ],
    description: 'A sleek, scratch-resistant wallet designed with multiple card compartments, full-size billfolds, and secure state-of-the-art RFID blocking technology.',
    specifications: [
      { label: 'Material', value: '100% Genuine Saffiano Calfskin Leather' },
      { label: 'Features', value: 'RFID-Shielding, 8 Card Slots, Coin Pocket' },
      { label: 'Dimensions', value: '11cm x 9cm x 1.5cm' }
    ],
    offers: [
      'Gift Wrapping: Free luxury ribbon packing on request.'
    ],
    stock: 18,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Gucci Boutique Store', rating: 4.9, returnPolicy: '14 Days Security Return' }
  },
  {
    id: 10,
    name: "Men's Chronograph Stainless Steel Watch",
    category: "accessories",
    subcategory: "Men's Accessories",
    brand: "Myntra Luxe",
    price: 399,
    originalPrice: 499,
    discount: 20,
    rating: 4.8,
    reviewsCount: 154,
    images: [
      'https://i.pinimg.com/736x/39/c5/7b/39c57bbc5db6d4b4836e7cfed65ab3b1.jpg',
      'https://i.pinimg.com/736x/39/c5/7b/39c57bbc5db6d4b4836e7cfed65ab3b1.jpg'
    ],
    sizes: ['Standard Fit'],
    colors: [
      { name: 'Titanium Slate', code: '#475569' },
      { name: 'Silver Polished', code: '#cbd5e1' }
    ],
    description: 'An engineering marvel. Beautifully styled dial with custom chronograph sub-dials, water resistance up to 100 meters, and a solid titanium link bracelet.',
    specifications: [
      { label: 'Movement', value: 'Japanese Quartz Chronograph' },
      { label: 'Case Diameter', value: '42mm Premium Stainless Steel' },
      { label: 'Water Resistant', value: '10 ATM (100 meters)' }
    ],
    offers: [
      'Warranty: Extended 3-year brand coverage included.'
    ],
    stock: 9,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: true,
    seller: { name: 'Titan Premium Store', rating: 4.9, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 11,
    name: "Women's Premium Quilted Leather Handbag",
    category: "accessories",
    subcategory: "Women's Accessories",
    brand: "Chanel",
    price: 850,
    originalPrice: 999,
    discount: 15,
    rating: 4.9,
    reviewsCount: 112,
    images: [
      'https://i.pinimg.com/736x/0a/34/c3/0a34c32d527f5683c0726bcc7ee743e8.jpg',
      'https://i.pinimg.com/736x/0a/34/c3/0a34c32d527f5683c0726bcc7ee743e8.jpg'
    ],
    sizes: ['Classic Medium'],
    colors: [
      { name: 'Nero Black', code: '#000000' },
      { name: 'Ivory Cream', code: '#fefefc' }
    ],
    description: 'A timeless silhouette defined by impeccable diamond-quilted leather, an interwoven gold metal chain link strap, and the iconic gold-tone lock.',
    specifications: [
      { label: 'Material', value: 'Grained Calfskin (Lambskin Feel)' },
      { label: 'Hardware', value: '24k Gold-Plated Alloy' },
      { label: 'Origin', value: 'Handcrafted in France' }
    ],
    offers: [
      'Certificate of Authenticity and original dustbag included.'
    ],
    stock: 4,
    deliveryDays: 1,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Chanel Luxury Hub', rating: 5.0, returnPolicy: '7 Days Security Return' }
  },
  {
    id: 12,
    name: "Women's Pure Mulberry Silk Scarf",
    category: "accessories",
    subcategory: "Women's Accessories",
    brand: "Myntra Luxe",
    price: 125,
    originalPrice: 165,
    discount: 24,
    rating: 4.7,
    reviewsCount: 132,
    images: [
      'https://i.pinimg.com/1200x/28/21/f2/2821f2734431ab4e4a821c961c2d7b1b.jpg',
      'https://i.pinimg.com/1200x/28/21/f2/2821f2734431ab4e4a821c961c2d7b1b.jpg'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Emerald Paisley', code: '#047857' },
      { name: 'Fuchsia Flare', code: '#db2777' }
    ],
    description: 'Woven with high-density premium mulberry silk threads, displaying a gorgeous traditional hand-printed pattern to gracefully dress up any attire.',
    specifications: [
      { label: 'Material', value: '100% Organic Mulberry Silk (16 Momme)' },
      { label: 'Dimensions', value: '90cm x 90cm square layout' },
      { label: 'Hems', value: 'Exquisite hand-rolled margins' }
    ],
    offers: [
      'Save 10% on matching earrings and headbands.'
    ],
    stock: 25,
    deliveryDays: 2,
    isTrending: false,
    isBestseller: false,
    isDeal: false,
    seller: { name: 'Titan Premium Store', rating: 4.9, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 13,
    name: "Kids' Dino Waterproof School Backpack",
    category: "accessories",
    subcategory: "Kids' Accessories",
    brand: "Nike",
    price: 45,
    originalPrice: 59,
    discount: 23,
    rating: 4.6,
    reviewsCount: 188,
    images: [
      'https://i.pinimg.com/1200x/4f/97/34/4f973423292b738df0f0aed5817afb74.jpg',
      'https://i.pinimg.com/1200x/4f/97/34/4f973423292b738df0f0aed5817afb74.jpg'
    ],
    sizes: ['Standard Small'],
    colors: [
      { name: 'Forest Green', code: '#15803d' },
      { name: 'Sky Blue', code: '#0284c7' }
    ],
    description: 'Fun meets pure utility! Equipped with robust waterproof nylon protection, cute raised 3D dinosaur plates, and comfortable pressure-reducing ergonomic padded straps.',
    specifications: [
      { label: 'Material', value: 'Waterproof Scratch-Resistant Nylon' },
      { label: 'Weight', value: '350g Ultra-Light' },
      { label: 'Safety', value: 'Integrated High-Reflective Night Strips' }
    ],
    offers: [
      'Buy 2 kids items and get free express shipping.'
    ],
    stock: 35,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: false,
    isDeal: true,
    seller: { name: 'Nike Flagship', rating: 4.8, returnPolicy: '30 Days Return' }
  },
  {
    id: 14,
    name: "Kids' Smart Activity Tracker Watch",
    category: "accessories",
    subcategory: "Kids' Accessories",
    brand: "Nike",
    price: 89,
    originalPrice: 119,
    discount: 25,
    rating: 4.7,
    reviewsCount: 92,
    images: [
      'https://i.pinimg.com/1200x/fb/5b/34/fb5b34bb9ec715e14b2aee4f4f710c26.jpg',
      'https://i.pinimg.com/1200x/fb/5b/34/fb5b34bb9ec715e14b2aee4f4f710c26.jpg'
    ],
    sizes: ['Adjustable Strap'],
    colors: [
      { name: 'Neon Yellow', code: '#ca8a04' },
      { name: 'Playful Purple', code: '#7e22ce' }
    ],
    description: 'Encourage healthy activity habits. Features step tracking, fun movement reward badges, sleep metrics, and water resistance to survive rain, puddles, and sinks.',
    specifications: [
      { label: 'Material', value: 'Hypoallergenic Medical-Grade Silicone' },
      { label: 'Battery', value: 'Up to 7 days standby time' },
      { label: 'Screen', value: '1.4" Shockproof Color OLED' }
    ],
    offers: [
      'Complimentary second colorful strap inside the box.'
    ],
    stock: 15,
    deliveryDays: 3,
    isTrending: false,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Nike Flagship', rating: 4.8, returnPolicy: '30 Days Return' }
  },
  {
    id: 15,
    name: "Kids' Polarized Colorful Retro Sunglasses",
    category: "accessories",
    subcategory: "Kids' Accessories",
    brand: "Nike",
    price: 24,
    originalPrice: 35,
    discount: 31,
    rating: 4.7,
    reviewsCount: 42,
    images: [
      'https://i.pinimg.com/1200x/47/e3/8c/47e38c85e52d6084b15ab34e7570b039.jpg',
      'https://i.pinimg.com/1200x/47/e3/8c/47e38c85e52d6084b15ab34e7570b039.jpg'
    ],
    sizes: ['One Size (Kids)'],
    colors: [
      { name: 'Sunny Amber', code: '#f59e0b' },
      { name: 'Ocean Aqua', code: '#06b6d4' }
    ],
    description: 'Unbreakable polarized lenses styled in a fun, retro round layout. Guarantees 100% UVA/UVB protection to keep kids\' eyes fully shielded and looking super cute!',
    specifications: [
      { label: 'Material', value: 'Flexible TPEE Rubber Frame' },
      { label: 'Lens', value: 'Polarized TAC Shatterproof Lens' },
      { label: 'Protection', value: '100% UV400 Protection' }
    ],
    offers: [
      'Warranty: 1 Year Replacement for frame breakages.'
    ],
    stock: 22,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Nike Flagship', rating: 4.8, returnPolicy: '30 Days Return' }
  },
  {
    id: 16,
    name: "Kids' Super-Soft Animal Beanie & Mittens Knit Set",
    category: "accessories",
    subcategory: "Kids' Accessories",
    brand: "H&M",
    price: 19,
    originalPrice: 28,
    discount: 32,
    rating: 4.8,
    reviewsCount: 58,
    images: [
      'https://i.pinimg.com/736x/2c/30/a1/2c30a1fdf7ef792f03d329e3a635cfff.jpg',
      'https://i.pinimg.com/736x/2c/30/a1/2c30a1fdf7ef792f03d329e3a635cfff.jpg'
    ],
    sizes: ['2-4 Y', '5-8 Y'],
    colors: [
      { name: 'Teddy Grey', code: '#71717a' },
      { name: 'Panda White', code: '#f4f4f5' }
    ],
    description: 'A super cozy and warm winter set. Features a thick double-layered fleece lined animal ears beanie paired with matching snug mittens to survive breezy outdoor playtime.',
    specifications: [
      { label: 'Material', value: '100% Soft Acrylic, Fleece Lining' },
      { label: 'Includes', value: '1 Slouchy Beanie, 1 Pair of Snug Mittens' },
      { label: 'Care', value: 'Hand Wash Recommended' }
    ],
    offers: [
      'Save 15% when buying in a cold-wear winter bundle.'
    ],
    stock: 30,
    deliveryDays: 3,
    isTrending: false,
    isBestseller: false,
    isDeal: true,
    seller: { name: 'H&M Kids Official', rating: 4.6, returnPolicy: '30 Days Return' }
  },
  {
    id: 17,
    name: "Men's Premium Sandalwood Beard Oil",
    category: "beauty",
    subcategory: "Men's Beauty",
    brand: "Myntra Luxe",
    price: 35,
    originalPrice: 45,
    discount: 22,
    rating: 4.8,
    reviewsCount: 232,
    images: [
      'https://i.pinimg.com/736x/32/d1/a4/32d1a47ecfe7b11bfb0828028fc8a672.jpg',
      'https://i.pinimg.com/736x/32/d1/a4/32d1a47ecfe7b11bfb0828028fc8a672.jpg'
    ],
    sizes: ['50ml Bottle'],
    colors: [
      { name: 'Golden Amber', code: '#d97706' }
    ],
    description: 'Nourish your beard down to the roots. Blended with organic jojoba, argan oil, and luxury sandalwood extract to soften wild hairs and moisturize skin underneath.',
    specifications: [
      { label: 'Ingredients', value: 'Jojoba, Argan, Almond Oils, Sandalwood Extract' },
      { label: 'Benefits', value: 'Eliminates itchiness, boosts growth shine' },
      { label: 'Skin Type', value: 'Suitable for all skin and beard types' }
    ],
    offers: [
      'Free grooming comb crafted from real pearwood.'
    ],
    stock: 40,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Myntra Luxe Grooming', rating: 4.8, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 18,
    name: "Men's Charcoal Purifying & Hydrating Face Wash",
    category: "beauty",
    subcategory: "Men's Beauty",
    brand: "Zara",
    price: 28,
    originalPrice: 35,
    discount: 20,
    rating: 4.6,
    reviewsCount: 412,
    images: [
      'https://i.pinimg.com/1200x/c3/a3/82/c3a382977754d511f54ac962fbb614ca.jpg',
      'https://i.pinimg.com/1200x/c3/a3/82/c3a382977754d511f54ac962fbb614ca.jpg'
    ],
    sizes: ['150ml Tube'],
    colors: [
      { name: 'Obsidian Black', code: '#09090b' }
    ],
    description: 'Deep-cleaning charcoal active micro-elements capture grease, dirt, and pollution molecules without stripping away your natural essential moisture barriers.',
    specifications: [
      { label: 'Main Actives', value: 'Activated Charcoal, Aloe Vera, Vitamin E' },
      { label: 'pH Balanced', value: '5.5 Perfect Skincare Balance' },
      { label: 'Fragrance', value: 'Crisp Cedarwood & Peppermint Mint' }
    ],
    offers: [
      'Buy 1 Get 1 30% off using coupon code ZARA10.'
    ],
    stock: 50,
    deliveryDays: 2,
    isTrending: false,
    isBestseller: true,
    isDeal: true,
    seller: { name: 'Zara Beauty Direct', rating: 4.7, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 19,
    name: "Hydra-Glow Hyaluronic Acid Serum",
    category: "beauty",
    subcategory: "Women's Beauty",
    brand: "Myntra Luxe",
    price: 59,
    originalPrice: 75,
    discount: 21,
    rating: 4.9,
    reviewsCount: 388,
    images: [
      'https://i.pinimg.com/736x/5f/20/2a/5f202a948bad63474287de627d01633e.jpg',
      'https://i.pinimg.com/736x/5f/20/2a/5f202a948bad63474287de627d01633e.jpg'
    ],
    sizes: ['30ml Deluxe'],
    colors: [
      { name: 'Dewy Clear', code: '#f0f9ff' }
    ],
    description: 'Intense micro-hydration for instant dewy skin. Formulated with three molecular weights of pure hyaluronic acid to deeply penetrate and lock in surface moisture.',
    specifications: [
      { label: 'Composition', value: '2.5% Pure Hyaluronic Acid, Vitamin B5' },
      { label: 'Free From', value: 'Parabens, Silicones, Synthetic Dyes' },
      { label: 'Result', value: 'Up to 24h locked plumping hydration' }
    ],
    offers: [
      'Flat $5 Off instant cash back on first order.'
    ],
    stock: 30,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Myntra Luxe Beauty', rating: 4.9, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 20,
    name: "Matte Velvet Long-Wear Lipstick Set",
    category: "beauty",
    subcategory: "Women's Beauty",
    brand: "Zara",
    price: 42,
    originalPrice: 55,
    discount: 23,
    rating: 4.7,
    reviewsCount: 224,
    images: [
      'https://i.pinimg.com/736x/c8/a5/c2/c8a5c244721bf4ff7a14769f211d40bd.jpg',
      'https://i.pinimg.com/736x/c8/a5/c2/c8a5c244721bf4ff7a14769f211d40bd.jpg'
    ],
    sizes: ['Trio Pack'],
    colors: [
      { name: 'Crimson Charm', code: '#b91c1c' },
      { name: 'Nude Velvet', code: '#d97706' },
      { name: 'Plum Passion', code: '#701a75' }
    ],
    description: 'Ultra-pigmented three signature shades. Glides on smoothly like silk and dries into a weightless, kiss-proof matte finish that lasts up to 16 hours.',
    specifications: [
      { label: 'Finish', value: 'High-coverage Velvet Matte' },
      { label: 'Set Includes', value: 'Classic Red, Soft Nude, Berry Purple' },
      { label: 'Attributes', value: 'Transfer-resistant, Vitamin E infused' }
    ],
    offers: [
      'Zara Club: Complimentary makeup blender sponge.'
    ],
    stock: 45,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: false,
    isDeal: true,
    seller: { name: 'Zara Beauty Direct', rating: 4.7, returnPolicy: '15 Days Easy Returns' }
  },
  {
    id: 21,
    name: "Ultra-Gentle Baby Moisturizing Cream",
    category: "beauty",
    subcategory: "Kids & Baby Creams",
    brand: "Myntra Luxe",
    price: 24,
    originalPrice: 32,
    discount: 25,
    rating: 4.9,
    reviewsCount: 410,
    images: [
      'https://i.pinimg.com/736x/e6/84/5d/e6845d8b922256f3a50a94ed93803355.jpg',
      'https://i.pinimg.com/736x/e6/84/5d/e6845d8b922256f3a50a94ed93803355.jpg'
    ],
    sizes: ['200ml Pump'],
    colors: [
      { name: 'Soft Cream', code: '#fafaf9' }
    ],
    description: 'Pediatrician-tested daily luxury cream. Extremely rich in colloidal oatmeal and natural ceramides to protect your babys softest skin and guard against dryness.',
    specifications: [
      { label: 'Main Active', value: 'Colloidal Oatmeal, Ceramide NP' },
      { label: 'Safety', value: 'Fragrance-free, Hypoallergenic, Paraben-free' },
      { label: 'Skin Concern', value: 'Eczema-prone, sensitive, dry skin' }
    ],
    offers: [
      'Get free sample baby bedtime lotion with this purchase.'
    ],
    stock: 50,
    deliveryDays: 1,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Baby Care Direct', rating: 4.9, returnPolicy: '15 Days Replacement' }
  },
  {
    id: 22,
    name: "Organic Lavender Diaper Rash Relief Cream",
    category: "beauty",
    subcategory: "Kids & Baby Creams",
    brand: "Zara",
    price: 18,
    originalPrice: 24,
    discount: 25,
    rating: 4.8,
    reviewsCount: 295,
    images: [
      'https://i.pinimg.com/1200x/37/8d/8f/378d8f2d32d43a6d62bd70e09c37f51b.jpg',
      'https://i.pinimg.com/1200x/37/8d/8f/378d8f2d32d43a6d62bd70e09c37f51b.jpg'
    ],
    sizes: ['100g Tube'],
    colors: [
      { name: 'Lavender White', code: '#faf5ff' }
    ],
    description: 'Provides lightning-fast soothing relief. Infused with natural zinc oxide, organic calendula, and French lavender essential oil to seal out wetness.',
    specifications: [
      { label: 'Key Actives', value: 'Non-nano Zinc Oxide (15%), Lavender, Calendula' },
      { label: 'Certification', value: 'USDA Organic Certified Ingredients' },
      { label: 'Safe for', value: 'Newborns, Infants, Sensitive Toddlers' }
    ],
    offers: [
      'Save 10% when buying in a twin pack bundle.'
    ],
    stock: 40,
    deliveryDays: 2,
    isTrending: false,
    isBestseller: true,
    isDeal: true,
    seller: { name: 'Baby Care Direct', rating: 4.9, returnPolicy: '15 Days Replacement' }
  },
  {
    id: 23,
    name: "Baby's Nourishing Sweet Almond Massage Oil",
    category: "beauty",
    subcategory: "Kids & Baby Creams",
    brand: "Myntra Luxe",
    price: 29,
    originalPrice: 38,
    discount: 23,
    rating: 4.9,
    reviewsCount: 142,
    images: [
      'https://i.pinimg.com/1200x/d7/8a/bd/d78abd018b032952aa989af8c5ad76fa.jpg',
      'https://i.pinimg.com/1200x/d7/8a/bd/d78abd018b032952aa989af8c5ad76fa.jpg'
    ],
    sizes: ['100ml Glass Bottle'],
    colors: [
      { name: 'Pure Amber', code: '#f59e0b' }
    ],
    description: 'A 100% natural, lightweight massage oil formulated with cold-pressed sweet almond oil and therapeutic vitamin E. Gently nourishes, hydrates, and strengthens your baby\'s skin barriers during relaxing massages.',
    specifications: [
      { label: 'Composition', value: '100% Cold-Pressed Almond Oil, Vitamin E' },
      { label: 'Safety', value: 'Hexane-free, mineral oil free, chemical free' },
      { label: 'Benefits', value: 'Nourishes bone structure, promotes better sleep' }
    ],
    offers: [
      'Free guide booklet on gentle baby massage techniques included!'
    ],
    stock: 35,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: true,
    isDeal: false,
    seller: { name: 'Baby Care Direct', rating: 4.9, returnPolicy: '15 Days Replacement' }
  },
  {
    id: 24,
    name: "Tear-Free Organic Chamomile Baby Hair Wash & Shampoo",
    category: "beauty",
    subcategory: "Kids & Baby Creams",
    brand: "Zara",
    price: 21,
    originalPrice: 28,
    discount: 25,
    rating: 4.8,
    reviewsCount: 184,
    images: [
      'https://i.pinimg.com/1200x/5d/51/a7/5d51a723d3c2b193d49fca13c86da200.jpg',
      'https://i.pinimg.com/1200x/5d/51/a7/5d51a723d3c2b193d49fca13c86da200.jpg'
    ],
    sizes: ['250ml Pump Bottle'],
    colors: [
      { name: 'Clear Chamomile', code: '#fef08a' }
    ],
    description: 'An ultra-mild, clinically-tested tear-free wash infused with organic Roman chamomile and soothing aloe vera extracts. Leaves baby’s hair and sensitive scalp fresh, clean, and ultra-soft.',
    specifications: [
      { label: 'Active Herb', value: 'Organic Roman Chamomile, Aloe Barbadensis' },
      { label: 'Tear-Free', value: 'Pediatrician & ophthalmologist approved' },
      { label: 'Formulation', value: 'Sulfate-free, soap-free, pH 5.5 balanced' }
    ],
    offers: [
      'Complimentary mini organic bath washcloth with each purchase.'
    ],
    stock: 28,
    deliveryDays: 2,
    isTrending: true,
    isBestseller: false,
    isDeal: true,
    seller: { name: 'Baby Care Direct', rating: 4.9, returnPolicy: '15 Days Replacement' }
  }
];

export const REVIEWS = [
  { id: 1, userName: 'Aarav Mehta', rating: 5, date: 'June 18, 2026', comment: 'Absolutely luxurious traditional Sherwani, fit was exactly true to measurements and fabric feels premium.', verified: true },
  { id: 2, userName: 'Priya Sharma', rating: 5, date: 'July 01, 2026', comment: 'The plissé silk dress drapes beautifully. Flowing and elegant!', verified: true },
  { id: 3, userName: 'Sneha Patel', rating: 5, date: 'May 12, 2026', comment: 'Highly recommend the Baby Moisturizing Cream. Perfectly soothing on my baby\'s dry patches.', verified: true }
];

export const QUESTIONS = [
  { question: 'Is the baby cream suitable for newborn infants?', answer: 'Yes, the Ultra-Gentle Baby Moisturizing Cream is entirely pediatrician-tested, hypoallergenic, and clinically proven safe starting from day one.' },
  { question: 'What is the length of the plissé silk gown?', answer: 'The gown features an elegant floor-length flowing drape. We recommend measuring from collarbone to floor to choose the perfect size.' }
];

export const COUPONS = [
  { code: 'LUXURY20', discount: 20, description: 'Flat 20% Off on Premium Brands', minCartValue: 200 },
  { code: 'ZARA10', discount: 10, description: 'Flat 10% Off on Fashion Collections', minCartValue: 100 },
  { code: 'FREESHIP', discount: 15, description: 'Free Express Shipping + $15 off', minCartValue: 50 }
];

export const FAQS = [
  { q: 'How long does shipping take?', a: 'Standard items ship in 2-4 business days. Next-day express shipping is available on select premium zip codes.' },
  { q: 'What is your return/refund policy?', a: 'We offer 15 to 30 days hassle-free returns depending on categories. Refund gets processed directly to your source account within 3-5 bank days.' },
  { q: 'Do you offer international shipping?', a: 'Yes, we ship to over 80 countries globally with customized customs and clearance clearances.' }
];
