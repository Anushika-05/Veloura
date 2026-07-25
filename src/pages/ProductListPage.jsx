import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, ChevronRight, RotateCcw, AlertCircle, Grid, Grid3X3, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, CATEGORIES } from '../data/dummyData';
import ProductCard from '../components/ProductCard';

export default function ProductListPage({ onQuickView }) {
  const { formatPrice } = useShop();
  const highestProductPrice = Math.max(...PRODUCTS.map(p => p.price), 600);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialSubcategory = searchParams.get('subcategory') || '';

  // --- Filter States ---
  const [selectedCategories, setSelectedCategories] = useState(initialCategory ? [initialCategory] : []);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(highestProductPrice);
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColor, setSelectedColor] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  // --- Pagination States ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Sync category state when URL search param shifts
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategories([initialCategory]);
    } else {
      setSelectedCategories([]);
    }
  }, [initialCategory]);

  const allBrands = Array.from(new Set(PRODUCTS.map(p => p.brand)));
  const allSizes = Array.from(new Set(PRODUCTS.flatMap(p => p.sizes || [])));
  const allColors = [
    { name: 'Space Gray', code: '#1f2937' },
    { name: 'Silver Slate', code: '#d1d5db' },
    { name: 'Nordic Blue', code: '#1e3a8a' },
    { name: 'Neon Red', code: '#ef4444' },
    { name: 'Midnight Black', code: '#111827' },
    { name: 'Camel Tan', code: '#c5a880' }
  ];

  // Reset Filters helper
  const handleResetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(highestProductPrice);
    setMinRating(0);
    setMinDiscount(0);
    setSelectedSizes([]);
    setSelectedColor('');
    setOnlyInStock(false);
    setSortBy('default');
    setSearchParams({});
  };

  // --- Multi-Criteria Filtering Engine ---
  const filteredProducts = PRODUCTS.filter(p => {
    // 1. Text Search Query Match
    if (query) {
      const lower = query.toLowerCase();
      const matchName = p.name.toLowerCase().includes(lower);
      const matchBrand = p.brand.toLowerCase().includes(lower);
      const matchCategory = p.category.toLowerCase().includes(lower);
      if (!matchName && !matchBrand && !matchCategory) return false;
    }

    // 2. Category Checkboxes
    if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
      return false;
    }

    // 3. Subcategory (URL Param specific)
    if (initialSubcategory && p.subcategory !== initialSubcategory) {
      return false;
    }

    // 4. Brand Checkboxes
    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
      return false;
    }

    // 5. Price Max Bounds
    if (p.price > maxPrice) return false;

    // 6. Rating Lower Bounds
    if (p.rating < minRating) return false;

    // 7. Discount Percent Lower Bounds
    if (p.discount < minDiscount) return false;

    // 8. Size Checkboxes
    if (selectedSizes.length > 0) {
      const hasSize = p.sizes?.some(s => selectedSizes.includes(s));
      if (!hasSize) return false;
    }

    // 9. Color Dot Choice
    if (selectedColor && !p.colors?.some(c => c.name === selectedColor)) {
      return false;
    }

    // 10. Availability Toggle
    if (onlyInStock && p.stock <= 0) return false;

    return true;
  });

  // --- Sorting Engine ---
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'discount':
        return b.discount - a.discount;
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      default:
        return a.id - b.id; // Deterministic default sort order
    }
  });

  // Pagination bounds calculation
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  const toggleCategory = (cat) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (br) => {
    setSelectedBrands(prev =>
      prev.includes(br) ? prev.filter(b => b !== br) : [...prev, br]
    );
  };

  const toggleSize = (sz) => {
    setSelectedSizes(prev =>
      prev.includes(sz) ? prev.filter(s => s !== sz) : [...prev, sz]
    );
  };

  return (
    <div id="product-list-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* 1. BREADCRUMBS AND STATS */}
      <nav id="breadcrumbs" className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500 font-medium">
        <Link to="/" className="hover:text-zinc-700 dark:hover:text-zinc-300">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/search" className="hover:text-zinc-700 dark:hover:text-zinc-300">Catalog</Link>
        {initialCategory && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-700 dark:text-zinc-300 font-semibold uppercase">{initialCategory}</span>
          </>
        )}
        {query && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-700 dark:text-zinc-300 font-semibold">Search: "{query}"</span>
          </>
        )}
      </nav>

      {/* 2. PAGE HEADER ROW */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <span>Exclusive Collection</span>
            <span className="text-sm font-normal text-zinc-400 dark:text-zinc-500">({sortedProducts.length} Items Found)</span>
          </h1>
          {query && <p className="text-xs text-zinc-400 mt-1">Showing result matches for "{query}"</p>}
        </div>

        {/* Top Control Tools (Sorting, Reset) */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 sleek-border px-3 py-1.5 rounded-xl text-xs bg-white/40 dark:bg-white/5 font-medium">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
            <span>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
              className="bg-transparent focus:outline-none font-bold text-zinc-800 dark:text-white cursor-pointer py-0.5"
            >
              <option value="default" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Default Relevance</option>
              <option value="name-asc" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Name: A to Z</option>
              <option value="name-desc" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Name: Z to A</option>
              <option value="price-asc" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Price: Low to High</option>
              <option value="price-desc" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Price: High to Low</option>
              <option value="rating" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Top Rated</option>
              <option value="discount" className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">Highest Discount</option>
            </select>
          </div>

          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 text-xs text-rose-500 hover:text-rose-600 font-semibold bg-rose-50 dark:bg-rose-950/20 px-3 py-1.5 rounded-xl transition"
            title="Clear all active filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 3. SIDEBAR + PRODUCT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <aside id="filters-sidebar" className="space-y-6 lg:border-r sleek-border border-0 lg:pr-6">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-850">
            <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
            <h3 className="text-sm font-bold uppercase tracking-wider">Refine By</h3>
          </div>

          {/* Category Filter Group */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase text-zinc-400">Category</h4>
            <div className="space-y-1.5">
              {CATEGORIES.map(cat => (
                <label key={cat.id} className="flex items-center gap-2.5 text-xs font-medium text-zinc-650 dark:text-zinc-350 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat.id)}
                    onChange={() => { toggleCategory(cat.id); setCurrentPage(1); }}
                    className="w-4 h-4 rounded border-zinc-350 dark:border-zinc-700 bg-transparent text-zinc-950 focus:ring-0 cursor-pointer"
                  />
                  <span>{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Brand Filter Group */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <h4 className="text-xs font-bold uppercase text-zinc-400">Brand</h4>
            <div className="space-y-1.5">
              {allBrands.map(br => (
                <label key={br} className="flex items-center gap-2.5 text-xs font-medium text-zinc-650 dark:text-zinc-350 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(br)}
                    onChange={() => { toggleBrand(br); setCurrentPage(1); }}
                    className="w-4 h-4 rounded border-zinc-350 dark:border-zinc-700 bg-transparent text-zinc-950 focus:ring-0 cursor-pointer"
                  />
                  <span>{br}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Slider Filter Group */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <div className="flex justify-between items-center text-xs font-bold uppercase">
              <span className="text-zinc-400">Max Price</span>
              <span className="text-zinc-800 dark:text-zinc-250 font-mono">{formatPrice(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="50"
              max={highestProductPrice}
              step="10"
              value={maxPrice}
              onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
              className="w-full accent-zinc-950 dark:accent-white h-1 bg-zinc-200 dark:bg-zinc-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Discount Filter Group */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <h4 className="text-xs font-bold uppercase text-zinc-400">Minimum Discount</h4>
            <div className="flex flex-wrap gap-1.5">
              {[0, 10, 20, 25].map(disc => (
                <button
                  key={disc}
                  onClick={() => { setMinDiscount(disc); setCurrentPage(1); }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    minDiscount === disc
                      ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border-zinc-950'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-400'
                  }`}
                >
                  {disc === 0 ? 'All' : `${disc}%+`}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Stars Filter Group */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <h4 className="text-xs font-bold uppercase text-zinc-400">Customer Rating</h4>
            <div className="space-y-1">
              {[4.7, 4.5, 4.0].map(star => (
                <button
                  key={star}
                  onClick={() => { setMinRating(minRating === star ? 0 : star); setCurrentPage(1); }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs transition ${
                    minRating === star
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold border border-amber-500/20'
                      : 'text-zinc-650 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900 border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                    <span>{star} & Above</span>
                  </span>
                  <span className="text-[10px] text-zinc-450">({PRODUCTS.filter(p => p.rating >= star).length})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Color Dot Filter Group */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <h4 className="text-xs font-bold uppercase text-zinc-400">Color Palette</h4>
            <div className="flex flex-wrap gap-2">
              {allColors.map(col => (
                <button
                  key={col.name}
                  onClick={() => { setSelectedColor(selectedColor === col.name ? '' : col.name); setCurrentPage(1); }}
                  className={`w-6 h-6 rounded-full border-2 transition ${
                    selectedColor === col.name ? 'border-zinc-950 dark:border-white scale-110 shadow' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: col.code }}
                  title={col.name}
                />
              ))}
            </div>
          </div>

          {/* Sizes Pill Filter Group */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <h4 className="text-xs font-bold uppercase text-zinc-400">Sizes</h4>
            <div className="flex flex-wrap gap-1.5">
              {allSizes.map(sz => (
                <button
                  key={sz}
                  onClick={() => { toggleSize(sz); setCurrentPage(1); }}
                  className={`px-2 py-1 border rounded text-[10px] font-bold uppercase transition ${
                    selectedSizes.includes(sz)
                      ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border-zinc-950'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-400'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Stock Status Availability Checkbox */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <label className="flex items-center gap-2.5 text-xs font-bold uppercase text-zinc-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={() => { setOnlyInStock(!onlyInStock); setCurrentPage(1); }}
                className="w-4 h-4 rounded border-zinc-350 dark:border-zinc-700 bg-transparent text-zinc-950 focus:ring-0 cursor-pointer"
              />
              <span>Exclude Sold Out</span>
            </label>
          </div>

        </aside>

        {/* Product Grid Stage */}
        <div className="lg:col-span-3 space-y-8">
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in duration-300">
              {paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-zinc-50 dark:bg-zinc-900/30 rounded-3xl p-8 border border-dashed border-zinc-200 dark:border-zinc-800 space-y-3">
              <AlertCircle className="w-10 h-10 text-zinc-400 mx-auto" />
              <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">No Matching Products</h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                No matching catalog items were found with your selected filter parameters. Clear some tags or reset filters to explore our full luxury line.
              </p>
              <button
                onClick={handleResetFilters}
                className="inline-block bg-zinc-950 dark:bg-white hover:bg-zinc-850 text-white dark:text-zinc-950 font-bold px-4 py-2 rounded-xl text-xs transition"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Pagination Blocks */}
          {totalPages > 1 && (
            <nav id="pagination" className="flex items-center justify-center gap-2 border-t border-zinc-100 dark:border-zinc-850 pt-6">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3.5 py-1.5 rounded-lg border text-xs font-bold border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 transition"
              >
                Prev
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition ${
                    currentPage === pageNum
                      ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border border-zinc-950'
                      : 'border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3.5 py-1.5 rounded-lg border text-xs font-bold border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 transition"
              >
                Next
              </button>
            </nav>
          )}
        </div>

      </div>

    </div>
  );
}
