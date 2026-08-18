import React, { useState, useEffect } from 'react';
import { Screen, TransitionDirection, Product } from '../types';
import { PRODUCTS } from '../data/products';

interface ShopScreenProps {
  navigate: (screen: Screen, transition?: TransitionDirection, productId?: string, category?: string) => void;
  onQuickAdd: (product: Product) => void;
  initialCategory?: string;
}

export const ShopScreen: React.FC<ShopScreenProps> = ({
  navigate,
  onQuickAdd,
  initialCategory = 'all',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'new' | 'price_asc' | 'price_desc'>('new');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const handleQuickAddWithFeedback = (p: Product) => {
    onQuickAdd(p);
    setLastAddedProduct(p);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('ALL');
    setMinPrice('');
    setMaxPrice('');
    setSearchQuery('');
  };

  const [showStyleGuide, setShowStyleGuide] = useState<boolean>(true);

  // Filter products
  const filteredProducts = PRODUCTS.filter((p) => {
    // Category check
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'pants') {
        if (p.category !== 'pants' && p.id !== 'pleated-commuter-trousers') {
          return false;
        }
      } else if (p.category !== selectedCategory) {
        return false;
      }
    }
    // Size check
    if (selectedSize !== 'ALL' && p.sizes) {
      const match = p.sizes.some((s) => s.toUpperCase().includes(selectedSize.toUpperCase()));
      if (!match) return false;
    }
    // Price min
    if (minPrice && p.price < parseFloat(minPrice)) {
      return false;
    }
    // Price max
    if (maxPrice && p.price > parseFloat(maxPrice)) {
      return false;
    }
    // Search query
    if (
      searchQuery.trim() &&
      !p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !(p.dressCode && p.dressCode.toLowerCase().includes(searchQuery.toLowerCase()))
    ) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'new') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return 0;
  });

  const categories = [
    { id: 'all', label: 'All Apparel', count: PRODUCTS.length, icon: 'apps' },
    { id: 'business-casual', label: 'Business Casual (NEW)', count: PRODUCTS.filter((p) => p.category === 'business-casual').length, icon: 'work', isNewRelease: true },
    { id: 'sakura-capsule', label: 'Sakura Capsule', count: PRODUCTS.filter((p) => p.category === 'sakura-capsule').length, icon: 'auto_awesome', highlight: true },
    { id: 'hoodies', label: 'Heavyweight Hoodies', count: PRODUCTS.filter((p) => p.category === 'hoodies').length, icon: 'dry_cleaning' },
    { id: 'tees', label: 'Graphic Acid Tees', count: PRODUCTS.filter((p) => p.category === 'tees').length, icon: 'apparel' },
    { id: 'pants', label: 'Trousers & Cargos', count: PRODUCTS.filter((p) => p.category === 'pants' || p.id === 'pleated-commuter-trousers').length, icon: 'straighten' },
    { id: 'headwear', label: 'Headwear', count: PRODUCTS.filter((p) => p.category === 'headwear').length, icon: 'face' },
    { id: 'accessories', label: 'Crossbody Bags', count: PRODUCTS.filter((p) => p.category === 'accessories').length, icon: 'backpack' },
  ];

  return (
    <main className="flex-grow w-full max-w-[1440px] mx-auto px-6 md:px-12 py-12 md:py-20 bg-[#050505] text-white relative">
      {/* Quick Add Notification Toast */}
      {showToast && lastAddedProduct && (
        <div className="fixed bottom-24 right-6 z-50 glass-panel border-2 border-[#00F3FF] p-4 bg-black/95 text-white max-w-md shadow-[0_0_30px_rgba(0,243,255,0.4)] flex items-center justify-between gap-4 animate-bounce-short">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#00F3FF] text-2xl" data-icon="check_circle">
              check_circle
            </span>
            <div>
              <p className="font-mono text-[10px] text-[#00F3FF] uppercase font-bold tracking-wider">
                ITEM ADDED TO CART
              </p>
              <p className="font-black italic text-xs uppercase line-clamp-1">
                {lastAddedProduct.title}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('cart', 'slide_up')}
            className="bg-[#00F3FF] text-black font-mono text-xs uppercase tracking-wider px-3 py-2 font-black hover:bg-white transition-colors cursor-pointer flex-shrink-0"
          >
            VIEW CART
          </button>
        </div>
      )}

      {/* Back to Menu & Breadcrumb Bar */}
      <div className="mb-8 flex items-center justify-between">
        <button
          id="shop-back-to-menu-btn"
          onClick={() => navigate('home', 'push_back')}
          className="group inline-flex items-center gap-2.5 px-4 py-2 border border-white/20 bg-white/5 hover:border-[#00F3FF] hover:bg-[#00F3FF]/10 text-white hover:text-[#00F3FF] transition-all font-mono text-xs uppercase tracking-widest cursor-pointer"
        >
          <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1" data-icon="arrow_back">
            arrow_back
          </span>
          <span>BACK TO MAIN MENU</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-white/40 uppercase tracking-widest">
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('home', 'push_back')}>
            HOME
          </span>
          <span>/</span>
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => handleResetFilters()}>
            CATALOG
          </span>
          <span>/</span>
          <span className="text-[#00F3FF]">
            {categories.find((c) => c.id === selectedCategory)?.label.toUpperCase() || 'ALL GEAR'}
          </span>
        </div>
      </div>

      {/* Page Header */}
      <header className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 bg-[#00F3FF] rounded-full"></span>
            <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em] font-bold">
              NEONCORE CATALOG // {filteredProducts.length} ITEMS MATCHING
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter text-white uppercase mt-1">
            {selectedCategory === 'all' ? (
              <>ALL <span className="text-stroke-white">GEAR</span></>
            ) : (
              <span className="text-[#00F3FF]">
                {categories.find((c) => c.id === selectedCategory)?.label.toUpperCase()}
              </span>
            )}
          </h1>
          <p className="font-mono text-xs md:text-sm text-white/60 mt-3 max-w-xl uppercase tracking-wider">
            Curated heavyweight Sakura Ronin hoodies, discharge tees, matching tactical cargos & headwear.
          </p>
        </div>

        {/* Sort & Search Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH GEAR..."
              className="brutalist-input py-2 pl-9 pr-8 font-mono text-xs uppercase bg-black/60 border border-white/20 text-white w-full sm:w-56 focus:border-[#00F3FF]"
            />
            <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-sm text-white/50" data-icon="search">
              search
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-xs text-white/40 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Desktop Sort */}
          <div className="flex items-center space-x-3 bg-black/60 border border-white/20 px-3 py-2">
            <span className="font-mono text-xs text-white/50 uppercase">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="font-mono text-xs uppercase cursor-pointer text-white bg-transparent focus:outline-none"
            >
              <option value="new" className="bg-[#050505] text-white">Newest Drops</option>
              <option value="price_asc" className="bg-[#050505] text-white">Price: Low → High</option>
              <option value="price_desc" className="bg-[#050505] text-white">Price: High → Low</option>
            </select>
          </div>
        </div>
      </header>

      {/* Top Category Filter Tabs Bar (Horizontal scrolling on mobile/tablet) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar border-b border-white/10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`shop-tab-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider font-bold whitespace-nowrap transition-all cursor-pointer border ${
              selectedCategory === cat.id
                ? 'bg-[#00F3FF] text-black border-[#00F3FF] shadow-[0_0_15px_rgba(0,243,255,0.4)]'
                : 'bg-white/5 text-white/70 border-white/10 hover:border-white/40 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-sm" data-icon={cat.icon}>
              {cat.icon}
            </span>
            <span>{cat.label}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-sm ${selectedCategory === cat.id ? 'bg-black/20 text-black' : 'bg-white/10 text-white/50'}`}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Business Casual Wardrobe & Pairing Matrix (Featured when Business Casual is selected or toggled) */}
      {(selectedCategory === 'business-casual' || (selectedCategory === 'all' && showStyleGuide)) && (
        <section className="mb-10 bg-gradient-to-r from-[#0c0d12] via-[#10121a] to-[#0a0a0c] border border-[#00F3FF]/30 p-6 md:p-8 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 bg-[#00F3FF] rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em] font-bold">
                  CONTEMPORARY BUSINESS WEAR // PAIRING MATRIX
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black italic tracking-tight text-white uppercase">
                ARCHITECTURAL <span className="text-[#00F3FF]">BUSINESS SENSE</span> & OUTFIT CURATION
              </h2>
              <p className="font-mono text-xs text-white/70 max-w-2xl mt-1 uppercase tracking-wide">
                Engineered for executive boardrooms, hybrid client meetings, and high-velocity urban commutes. 4-way stretch Japanese tech-wool, wrinkle-resistant poplins, and seamless fine merino knitwear.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedCategory('business-casual')}
                className={`px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                  selectedCategory === 'business-casual'
                    ? 'bg-[#00F3FF] text-black border-[#00F3FF]'
                    : 'bg-white/5 text-white border-white/20 hover:border-[#00F3FF]'
                }`}
              >
                FILTER BUSINESS ITEMS ONLY
              </button>
            </div>
          </div>

          {/* 3 Core Business Styling Outfits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {/* Outfit 1: Executive Boardroom */}
            <div className="bg-black/60 border border-white/10 p-5 flex flex-col justify-between hover:border-[#00F3FF]/60 transition-all">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[9px] px-2 py-0.5 bg-white/10 text-[#00F3FF] font-bold uppercase tracking-widest">
                    OUTFIT 01 // EXECUTIVE FORMAL
                  </span>
                </div>
                <h3 className="font-black italic text-base uppercase text-white mb-2">
                  The Atelier Tailored Suit
                </h3>
                <p className="font-mono text-[11px] text-white/60 leading-relaxed mb-4">
                  Pair the <strong className="text-white">Tech-Wool Blazer</strong> with the <strong className="text-white">Merino Mockneck Knit</strong> and <strong className="text-white">Pleated Commuter Trousers</strong> for a progressive, pristine boardroom aesthetic.
                </p>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  onClick={() => navigate('product', 'push', 'tech-wool-tailored-blazer')}
                  className="font-mono text-[10px] text-[#00F3FF] hover:underline uppercase font-bold cursor-pointer"
                >
                  View Blazer →
                </button>
                <span className="text-white/20">|</span>
                <button
                  onClick={() => navigate('product', 'push', 'pleated-commuter-trousers')}
                  className="font-mono text-[10px] text-[#00F3FF] hover:underline uppercase font-bold cursor-pointer"
                >
                  View Trousers →
                </button>
              </div>
            </div>

            {/* Outfit 2: Urban Transit & Commute */}
            <div className="bg-black/60 border border-white/10 p-5 flex flex-col justify-between hover:border-[#00F3FF]/60 transition-all">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[9px] px-2 py-0.5 bg-white/10 text-[#00F3FF] font-bold uppercase tracking-widest">
                    OUTFIT 02 // ALL-WEATHER COMMUTE
                  </span>
                </div>
                <h3 className="font-black italic text-base uppercase text-white mb-2">
                  The Tech-Twill Commuter
                </h3>
                <p className="font-mono text-[11px] text-white/60 leading-relaxed mb-4">
                  Layer the water-repellent <strong className="text-white">Commuter Mac Coat</strong> over the crisp <strong className="text-white">Oxford Poplin Overshirt</strong> with hidden internal passport/phone zip storage.
                </p>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  onClick={() => navigate('product', 'push', 'commuter-mac-coat')}
                  className="font-mono text-[10px] text-[#00F3FF] hover:underline uppercase font-bold cursor-pointer"
                >
                  View Mac Coat →
                </button>
                <span className="text-white/20">|</span>
                <button
                  onClick={() => navigate('product', 'push', 'commuter-oxford-poplin-overshirt')}
                  className="font-mono text-[10px] text-[#00F3FF] hover:underline uppercase font-bold cursor-pointer"
                >
                  View Shirt →
                </button>
              </div>
            </div>

            {/* Outfit 3: Creative Smart-Casual */}
            <div className="bg-black/60 border border-white/10 p-5 flex flex-col justify-between hover:border-[#00F3FF]/60 transition-all">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[9px] px-2 py-0.5 bg-white/10 text-[#00F3FF] font-bold uppercase tracking-widest">
                    OUTFIT 03 // CREATIVE SMART-CASUAL
                  </span>
                </div>
                <h3 className="font-black italic text-base uppercase text-white mb-2">
                  Seamless Merino Minimalist
                </h3>
                <p className="font-mono text-[11px] text-white/60 leading-relaxed mb-4">
                  Wear the <strong className="text-white">Fine-Gauge Merino Knit Polo</strong> standalone or under an unbuttoned overshirt paired with <strong className="text-white">Pleated Trousers</strong>.
                </p>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  onClick={() => navigate('product', 'push', 'fine-gauge-merino-polo')}
                  className="font-mono text-[10px] text-[#00F3FF] hover:underline uppercase font-bold cursor-pointer"
                >
                  View Polo →
                </button>
                <span className="text-white/20">|</span>
                <button
                  onClick={() => navigate('product', 'push', 'merino-knit-mockneck')}
                  className="font-mono text-[10px] text-[#00F3FF] hover:underline uppercase font-bold cursor-pointer"
                >
                  View Mockneck →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Grid Layout */}
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-8 md:pr-8 md:border-r border-white/10">
          {/* Category Filter */}
          <div>
            <h3 className="font-mono text-xs text-[#00F3FF] font-bold mb-4 uppercase tracking-widest border-b border-white/10 pb-2">
              Filter by Division
            </h3>
            <div className="space-y-2 font-mono text-xs uppercase tracking-wider">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left py-2 px-3 transition-all cursor-pointer flex justify-between items-center ${
                    selectedCategory === cat.id
                      ? 'bg-[#00F3FF] text-black font-bold'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="text-[10px] opacity-70">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <h3 className="font-mono text-xs text-[#00F3FF] font-bold mb-4 uppercase tracking-widest border-b border-white/10 pb-2">
              Size Filter
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {['ALL', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-2 font-mono text-xs font-bold transition-all cursor-pointer ${
                    selectedSize === sz
                      ? 'border border-[#00F3FF] text-[#00F3FF] bg-[#00F3FF]/10'
                      : 'border border-white/20 text-white/60 hover:border-white'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div>
            <h3 className="font-mono text-xs text-[#00F3FF] font-bold mb-4 uppercase tracking-widest border-b border-white/10 pb-2">
              Price Range ($)
            </h3>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="MIN"
                className="brutalist-input w-full font-mono text-xs text-center py-2 bg-black/50"
              />
              <span className="text-white/40">-</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="MAX"
                className="brutalist-input w-full font-mono text-xs text-center py-2 bg-black/50"
              />
            </div>
          </div>

          {/* Reset Filters CTA */}
          <button
            onClick={handleResetFilters}
            className="w-full py-2.5 border border-white/20 text-white/70 hover:text-white hover:border-white font-mono text-[11px] uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm" data-icon="restart_alt">
              restart_alt
            </span>
            <span>RESET ALL FILTERS</span>
          </button>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length === 0 ? (
            <div className="glass-panel p-12 text-center border border-white/10 space-y-4">
              <span className="material-symbols-outlined text-5xl text-[#00F3FF]" data-icon="search_off">
                search_off
              </span>
              <h3 className="text-xl font-black italic uppercase">No Products Found</h3>
              <p className="font-mono text-xs text-white/50 uppercase">
                No items match your active filters ({selectedCategory !== 'all' ? selectedCategory : ''} {selectedSize !== 'ALL' ? `size ${selectedSize}` : ''} {searchQuery ? `"${searchQuery}"` : ''}).
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-white text-black font-mono text-xs font-bold uppercase px-6 py-3 hover:bg-[#00F3FF] transition-colors cursor-pointer"
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  id={`product-card-${p.id}`}
                  onClick={() => navigate('product', 'push', p.id)}
                  className="group relative bg-[#0a0a0a] border border-white/10 hover:border-[#00F3FF] transition-all duration-300 cursor-pointer p-4 flex flex-col justify-between"
                >
                  {/* Top image box */}
                  <div className="aspect-[3/4] bg-black overflow-hidden relative mb-4">
                    <img
                      src={p.image}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-all duration-700 opacity-90 group-hover:opacity-100 ${
                        p.gallery && p.gallery.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                      }`}
                    />

                    {/* Secondary Opposite Side Image on Hover */}
                    {p.gallery && p.gallery.length > 1 && (
                      <img
                        src={p.gallery[1]}
                        alt={`${p.title} reverse side`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      />
                    )}

                    {/* Tag / Dress Code badges */}
                    <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                      {p.tag && (
                        <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest ${
                          p.category === 'business-casual' ? 'bg-[#00F3FF] text-black' : 'bg-[#FF00FF] text-black'
                        }`}>
                          {p.tag}
                        </span>
                      )}
                      {p.dressCode && (
                        <span className="bg-black/90 text-white/90 border border-white/20 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider backdrop-blur-sm">
                          {p.dressCode}
                        </span>
                      )}
                    </div>

                    {/* Multi-angle indicator pill */}
                    {p.gallery && p.gallery.length > 1 && (
                      <div className="absolute bottom-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[#00F3FF] border border-[#00F3FF]/40 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider font-bold backdrop-blur-sm">
                        FLIP VIEW (OPPOSITE)
                      </div>
                    )}

                    {p.isSoldOut && (
                      <div className="absolute inset-0 z-20 bg-black/70 flex items-center justify-center backdrop-blur-[2px]">
                        <span className="bg-black text-white border border-white/40 px-4 py-1.5 font-mono text-xs uppercase tracking-widest font-bold">
                          SOLD OUT
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title and details */}
                  <div className="space-y-2">
                    <h3 className="font-black italic text-lg text-white uppercase group-hover:text-[#00F3FF] transition-colors line-clamp-1">
                      {p.title}
                    </h3>
                    <p className="font-mono text-[10px] text-white/50 uppercase truncate">
                      {p.subtitle}
                    </p>

                    {/* Business pairing advice snippet if available */}
                    {p.pairingGuide && (
                      <p className="font-mono text-[10px] text-[#00F3FF]/80 line-clamp-1 border-t border-white/5 pt-1.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]" data-icon="style">style</span>
                        <span>{p.pairingGuide}</span>
                      </p>
                    )}
                  </div>

                  {/* Footer Price and Quick Add */}
                  <div className="flex justify-between items-center pt-4 mt-3 border-t border-white/10">
                    <span className="font-mono text-lg text-[#00F3FF] font-black glow-text-primary">
                      ${p.price.toFixed(2)}
                    </span>

                    {!p.isSoldOut && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickAddWithFeedback(p);
                        }}
                        className="border border-white/20 text-white hover:border-[#00F3FF] hover:text-black hover:bg-[#00F3FF] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-xs" data-icon="add_shopping_cart">
                          add_shopping_cart
                        </span>
                        QUICK ADD
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
