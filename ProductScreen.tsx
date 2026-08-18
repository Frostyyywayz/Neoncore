import React, { useState, useEffect } from 'react';
import { Screen, TransitionDirection, Product } from '../types';
import { PRODUCTS, getProductById } from '../data/products';

interface ProductScreenProps {
  productId: string;
  navigate: (screen: Screen, transition?: TransitionDirection, productId?: string) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export const ProductScreen: React.FC<ProductScreenProps> = ({
  productId,
  navigate,
  onAddToCart,
}) => {
  const product = getProductById(productId);

  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name || 'Standard'
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] || 'M'
  );
  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [showAddedToast, setShowAddedToast] = useState<boolean>(false);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);

  // Precision Magnifier & Detail Inspector States
  const [isHoverZooming, setIsHoverZooming] = useState<boolean>(false);
  const [zoomCoord, setZoomCoord] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);
  const [modalZoomLevel, setModalZoomLevel] = useState<number>(2.2);

  // Reset local state when productId changes
  useEffect(() => {
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setSelectedSize(product.sizes[0] || 'M');
    setSelectedImage(product.image);
    setQuantity(1);
    setShowAddedToast(false);
    setShowSizeGuide(false);
    setIsHoverZooming(false);
    setShowDetailModal(false);
    setModalZoomLevel(2.2);
  }, [productId, product]);

  // Determine current active side and matched detail image
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const primaryFrontImage = gallery[0];
  const oppositeReverseImage = gallery[1] || primaryFrontImage;
  const frontDetailImage = gallery[2] || primaryFrontImage;
  const reverseDetailImage = gallery[3] || oppositeReverseImage;

  const isCurrentReverseSide = selectedImage === oppositeReverseImage || selectedImage === reverseDetailImage;
  const currentSideTitle = isCurrentReverseSide ? 'OPPOSITE / REVERSE SIDE' : 'PRIMARY / FRONT SIDE';

  // Mouse move handler for live precision loupe
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomCoord({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const getThumbnailLabel = (imgUrl: string, idx: number) => {
    if (idx === 0) return { title: 'PRIMARY FRONT', badge: 'FRONT', icon: 'view_in_ar' };
    if (idx === 1) return { title: 'OPPOSITE REVERSE', badge: 'REVERSE', icon: '360' };
    if (idx === 2) return { title: 'FRONT DETAIL ZOOM', badge: 'FRONT DETAIL', icon: 'zoom_in' };
    if (idx === 3) return { title: 'REVERSE DETAIL ZOOM', badge: 'REVERSE DETAIL', icon: 'zoom_in' };
    return { title: `VIEW ${idx + 1}`, badge: `ANGLE ${idx + 1}`, icon: 'photo_camera' };
  };

  const handleAddToCartClick = () => {
    if (product.isSoldOut) return;
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setShowAddedToast(true);
    setTimeout(() => {
      setShowAddedToast(false);
    }, 4000);
  };

  // Contextual smart recommendation based on business casual and outfit pairings
  const recommended = React.useMemo(() => {
    if (product.category === 'business-casual') {
      const sameCategory = PRODUCTS.filter((p) => p.category === 'business-casual' && p.id !== product.id);
      const others = PRODUCTS.filter((p) => p.category !== 'business-casual' && p.id !== product.id);
      return [...sameCategory, ...others].slice(0, 4);
    }
    const sameCat = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
    const complementary = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
    return [...sameCat, ...complementary].slice(0, 4);
  }, [product]);

  return (
    <main className="flex-grow pt-24 md:pt-32 pb-32 bg-[#050505] text-white relative">
      {/* Precision Detail Inspector Modal (Synchronized with exact side) */}
      {showDetailModal && (
        <div
          id="detail-inspector-backdrop"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl animate-fadeIn"
          onClick={() => setShowDetailModal(false)}
        >
          <div
            id="detail-inspector-modal"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#090a0d] border border-[#00F3FF]/40 max-w-5xl w-full text-white shadow-[0_0_50px_rgba(0,243,255,0.15)] relative flex flex-col max-h-[92vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 border-b border-white/10 bg-black/60">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#00F3FF] rounded-full animate-ping"></span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.25em] font-bold">
                      PRECISION DETAIL INSPECTOR
                    </span>
                    <span className="bg-white/10 text-white font-mono text-[9px] px-2 py-0.5 uppercase tracking-wider font-bold">
                      {isCurrentReverseSide ? 'OPPOSITE / REVERSE SIDE' : 'PRIMARY / FRONT SIDE'}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-black italic tracking-tight uppercase text-white">
                    {product.title}
                  </h3>
                </div>
              </div>

              {/* Side Match Switchers & Zoom Controls */}
              <div className="flex items-center flex-wrap gap-2">
                <div className="flex items-center bg-white/5 border border-white/15 p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(primaryFrontImage)}
                    className={`px-3 py-1 font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                      !isCurrentReverseSide
                        ? 'bg-[#00F3FF] text-black shadow-sm'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    FRONT SIDE
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedImage(oppositeReverseImage)}
                    className={`px-3 py-1 font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                      isCurrentReverseSide
                        ? 'bg-[#00F3FF] text-black shadow-sm'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    REVERSE SIDE
                  </button>
                </div>

                <div className="hidden sm:flex items-center bg-white/5 border border-white/15 p-1 gap-1">
                  {[1.5, 2.2, 3.2].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setModalZoomLevel(lvl)}
                      className={`px-2.5 py-1 font-mono text-[9px] font-bold uppercase transition-all cursor-pointer ${
                        modalZoomLevel === lvl ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {lvl}X
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowDetailModal(false)}
                  className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-sm cursor-pointer transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Image Viewport */}
            <div
              className="relative flex-grow bg-[#050507] overflow-hidden flex items-center justify-center p-4 cursor-crosshair min-h-[420px]"
              onMouseMove={handleMouseMove}
            >
              {/* Coordinate Reticle Overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#00F3FF_1px,transparent_1px),linear-gradient(to_bottom,#00F3FF_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

              <div className="w-full h-full max-h-[600px] flex items-center justify-center overflow-hidden relative">
                <img
                  src={selectedImage}
                  alt={`${product.title} - ${currentSideTitle} Detail`}
                  referrerPolicy="no-referrer"
                  style={{
                    transformOrigin: `${zoomCoord.x}% ${zoomCoord.y}%`,
                    transform: `scale(${modalZoomLevel})`,
                  }}
                  className="max-h-full max-w-full object-contain transition-transform duration-100 ease-out"
                />
              </div>

              {/* Status Info Footer Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/80 border border-white/15 px-4 py-2 text-white font-mono text-[10px] tracking-wider pointer-events-none backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="text-[#00F3FF] font-bold">MATCHED VIEW:</span>
                  <span>{currentSideTitle}</span>
                  <span className="text-white/40">|</span>
                  <span className="text-white/60">POS: X {Math.round(zoomCoord.x)}% Y {Math.round(zoomCoord.y)}%</span>
                </div>
                <div className="hidden sm:block text-white/50">
                  MOVE CURSOR TO INSPECT SEAMS, WEAVE & GRAPHICS
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sizing Guide Modal */}
      {showSizeGuide && (
        <div
          id="size-guide-backdrop"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            id="size-guide-modal"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0e0e0e] border border-white/20 p-6 md:p-8 max-w-lg w-full text-white shadow-2xl relative"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
              <h3 className="text-xl font-black italic uppercase">SIZING & FIT SPECIFICATIONS</h3>
              <button
                onClick={() => setShowSizeGuide(false)}
                className="text-white/60 hover:text-[#00F3FF] p-1 cursor-pointer font-mono text-sm"
              >
                ✕
              </button>
            </div>
            <p className="font-mono text-xs text-white/70 uppercase mb-4 leading-relaxed">
              Engineered with a modern Tokyo drop-shoulder relaxed silhouette. For standard streetwear fit, select your true size. For exaggerated oversized drape, size up one grade.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full font-mono text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/20 text-[#00F3FF]">
                    <th className="py-2">SIZE</th>
                    <th className="py-2">CHEST (IN)</th>
                    <th className="py-2">LENGTH (IN)</th>
                    <th className="py-2">SLEEVE (IN)</th>
                  </tr>
                </thead>
                <tbody className="text-white/80 divide-y divide-white/10">
                  <tr>
                    <td className="py-2 font-bold">S</td>
                    <td className="py-2">42 - 44</td>
                    <td className="py-2">28.0</td>
                    <td className="py-2">24.5</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold">M</td>
                    <td className="py-2">44 - 46</td>
                    <td className="py-2">29.0</td>
                    <td className="py-2">25.0</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold">L</td>
                    <td className="py-2">46 - 48</td>
                    <td className="py-2">30.0</td>
                    <td className="py-2">25.5</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold">XL</td>
                    <td className="py-2">48 - 50</td>
                    <td className="py-2">31.0</td>
                    <td className="py-2">26.0</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold">XXL</td>
                    <td className="py-2">50 - 52</td>
                    <td className="py-2">32.0</td>
                    <td className="py-2">26.5</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button
              onClick={() => setShowSizeGuide(false)}
              className="w-full py-3 bg-[#00F3FF] text-black font-mono text-xs uppercase font-bold tracking-widest hover:bg-white transition-colors cursor-pointer"
            >
              CLOSE GUIDE
            </button>
          </div>
        </div>
      )}

      {/* Added to Cart Notification Toast */}
      {showAddedToast && (
        <div className="fixed bottom-24 right-6 z-50 glass-panel border-2 border-[#00F3FF] p-4 bg-black/95 text-white max-w-md shadow-[0_0_30px_rgba(0,243,255,0.4)] animate-bounce-short flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#00F3FF] text-2xl" data-icon="check_circle">
              check_circle
            </span>
            <div>
              <p className="font-mono text-xs text-[#00F3FF] uppercase font-bold tracking-wider">
                ADDED TO CART
              </p>
              <p className="font-black italic text-sm uppercase line-clamp-1">
                {product.title} ({selectedSize} / {selectedColor})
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

      {/* Navigation Breadcrumb / Back to Shop */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            id="product-back-to-shop-btn"
            onClick={() => navigate('shop', 'push_back')}
            className="group inline-flex items-center gap-2 px-4 py-2 border border-white/20 bg-white/5 hover:border-[#00F3FF] hover:bg-[#00F3FF]/10 text-white hover:text-[#00F3FF] transition-all font-mono text-xs uppercase tracking-widest cursor-pointer"
          >
            <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1" data-icon="arrow_back">
              arrow_back
            </span>
            <span>BACK TO SHOP</span>
          </button>
          <button
            id="product-back-to-menu-btn"
            onClick={() => navigate('home', 'push_back')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 border border-white/10 hover:border-white/40 text-white/60 hover:text-white transition-all font-mono text-xs uppercase tracking-wider cursor-pointer"
          >
            <span>MENU</span>
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-white/40 uppercase tracking-widest">
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('home', 'push_back')}>
            HOME
          </span>
          <span>/</span>
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('shop', 'push_back')}>
            SHOP
          </span>
          <span>/</span>
          <span className="text-[#00F3FF] truncate max-w-[200px]">{product.title}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Image Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Main Image Stage with Hover Magnifier */}
          <div
            id="product-main-stage"
            className="w-full aspect-[4/5] md:aspect-square bg-[#0a0a0a] border border-white/15 overflow-hidden relative group cursor-crosshair"
            onMouseEnter={() => setIsHoverZooming(true)}
            onMouseLeave={() => setIsHoverZooming(false)}
            onMouseMove={handleMouseMove}
          >
            {/* Live Synchronized Image */}
            <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
              <img
                src={selectedImage}
                alt={`${product.title} - ${currentSideTitle}`}
                referrerPolicy="no-referrer"
                style={{
                  transformOrigin: `${zoomCoord.x}% ${zoomCoord.y}%`,
                  transform: isHoverZooming ? 'scale(1.85)' : 'scale(1)',
                }}
                className="w-full h-full object-cover transition-transform duration-200 ease-out"
              />
            </div>

            {/* Top Side Indicator & Tag */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
              <div className="flex items-center gap-2">
                {product.tag && (
                  <span className={`px-2.5 py-1 font-mono font-bold text-[9px] uppercase tracking-widest ${
                    product.category === 'business-casual' ? 'bg-[#00F3FF] text-black' : 'bg-[#FF00FF] text-black'
                  }`}>
                    {product.tag}
                  </span>
                )}
                <span className="bg-black/90 text-[#00F3FF] border border-[#00F3FF]/40 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider backdrop-blur-md">
                  {currentSideTitle}
                </span>
              </div>

              {isHoverZooming && (
                <div className="hidden sm:flex items-center gap-1.5 bg-black/90 border border-white/20 px-2.5 py-1 font-mono text-[9px] text-white/90 uppercase tracking-widest backdrop-blur-md animate-fadeIn">
                  <span className="w-1.5 h-1.5 bg-[#00F3FF] rounded-full animate-ping"></span>
                  <span>1.85X DETAIL LENS</span>
                </div>
              )}
            </div>

            {/* Bottom Quick Action Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
              {/* Button: Open Detail Inspector for THIS side */}
              <button
                type="button"
                onClick={() => setShowDetailModal(true)}
                className="bg-black/85 hover:bg-[#00F3FF] text-white hover:text-black border border-white/20 hover:border-[#00F3FF] px-3.5 py-2 font-mono text-[10px] uppercase font-bold tracking-widest transition-all backdrop-blur-md flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <span className="material-symbols-outlined text-sm" data-icon="zoom_in">zoom_in</span>
                <span>INSPECT {isCurrentReverseSide ? 'REVERSE' : 'FRONT'} DETAIL (MACRO)</span>
              </button>

              {/* Button: Quick Flip to Opposite View */}
              {gallery.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = gallery.indexOf(selectedImage);
                    const nextIndex = ((currentIndex >= 0 ? currentIndex : 0) + 1) % gallery.length;
                    setSelectedImage(gallery[nextIndex]);
                  }}
                  className="bg-black/85 hover:bg-[#00F3FF] text-white hover:text-black border border-white/20 hover:border-[#00F3FF] px-3.5 py-2 font-mono text-[10px] uppercase font-bold tracking-widest transition-all backdrop-blur-md flex items-center gap-2 cursor-pointer shadow-lg"
                >
                  <span className="material-symbols-outlined text-sm" data-icon="360">360</span>
                  <span>FLIP TO {isCurrentReverseSide ? 'FRONT' : 'REVERSE'} ({((gallery.indexOf(selectedImage) ?? 0) + 1)} / {gallery.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* Thumbnail Grid with Angle & Side Matched Labels */}
          {gallery.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {gallery.map((imgUrl, idx) => {
                const isCurrent = selectedImage === imgUrl;
                const thumbInfo = getThumbnailLabel(imgUrl, idx);
                return (
                  <div
                    key={idx}
                    id={`product-thumb-${idx}`}
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`flex flex-col bg-[#0a0a0a] border cursor-pointer transition-all overflow-hidden ${
                      isCurrent
                        ? 'border-[#00F3FF] ring-2 ring-[#00F3FF]/40 shadow-[0_0_15px_rgba(0,243,255,0.25)]'
                        : 'border-white/10 hover:border-white/40'
                    }`}
                  >
                    <div className="aspect-square overflow-hidden bg-black/60 relative">
                      <img
                        src={imgUrl}
                        alt={`${product.title} - ${thumbInfo.title}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute top-1.5 left-1.5 bg-black/80 px-1.5 py-0.5 font-mono text-[8px] text-white/80 font-bold uppercase tracking-wider">
                        {thumbInfo.badge}
                      </div>
                    </div>
                    <div
                      className={`py-1.5 px-2 font-mono text-[9px] uppercase tracking-wider font-bold text-center truncate flex items-center justify-center gap-1 ${
                        isCurrent ? 'bg-[#00F3FF] text-black' : 'bg-black/80 text-white/60'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[11px]" data-icon={thumbInfo.icon}>
                        {thumbInfo.icon}
                      </span>
                      <span>{thumbInfo.title}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="lg:col-span-5 flex flex-col pt-4 lg:pt-8 lg:sticky lg:top-32 lg:h-max">
          {/* Title & Price */}
          <div className="mb-6 border-b border-white/10 pb-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em]">
                SKU: {product.id.toUpperCase()}
              </span>
              <div className="flex items-center gap-1 text-amber-400 text-xs font-mono">
                {'★'.repeat(5)} <span className="text-white/60 ml-1 text-[10px]">(4.9/5 • 48 REVIEWS)</span>
              </div>
            </div>

            {product.category === 'sakura-capsule' && (
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[#FF00FF]/15 border border-[#FF00FF] text-[#FF00FF] font-mono text-[10px] font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#FF00FF] animate-ping"></span>
                <span>SAKURA CAPSULE // MAIN EVENT EXCLUSIVE PIECE</span>
              </div>
            )}

            {product.dressCode && (
              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-[#00F3FF] font-mono text-[10px] font-bold uppercase tracking-widest">
                <span className="material-symbols-outlined text-xs" data-icon="work">work</span>
                <span>DRESS CODE: {product.dressCode}</span>
              </div>
            )}

            <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase text-white mt-2 mb-2">
              {product.title}
            </h1>
            <p className="font-mono text-xs text-white/50 uppercase tracking-widest mb-4">
              {product.subtitle}
            </p>
            <div className="font-mono text-3xl font-black text-[#00F3FF] glow-text-primary">
              ${product.price.toFixed(2)}
            </div>
          </div>

          {/* Description & Styling Guide */}
          <div className="mb-6 space-y-4">
            <p className="font-mono text-xs md:text-sm text-white/70 leading-relaxed uppercase tracking-wider">
              {product.description}
            </p>

            {product.pairingGuide && (
              <div className="p-3.5 bg-[#00F3FF]/5 border border-[#00F3FF]/30 text-white flex items-start gap-3">
                <span className="material-symbols-outlined text-[#00F3FF] text-base mt-0.5" data-icon="style">
                  style
                </span>
                <div>
                  <p className="font-mono text-[10px] text-[#00F3FF] uppercase font-bold tracking-wider">
                    ATELIER PAIRING & BUSINESS STYLING NOTE
                  </p>
                  <p className="font-mono text-xs text-white/80 uppercase tracking-wide mt-0.5">
                    {product.pairingGuide}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Selectors */}
          <div className="mb-8 space-y-6">
            {/* Color selector */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <div className="font-mono text-xs text-white/70 uppercase mb-3 tracking-widest flex items-center justify-between">
                  <span>Color</span>
                  <span className="text-[#00F3FF] font-bold">{selectedColor}</span>
                </div>
                <div className="flex gap-3 flex-wrap">
                  {product.colors.map((col) => (
                    <button
                      key={col.value}
                      onClick={() => setSelectedColor(col.name)}
                      className={`px-4 py-2 border font-mono text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-2 ${
                        selectedColor === col.name
                          ? 'border-[#00F3FF] text-[#00F3FF] bg-[#00F3FF]/10 neon-glow-tertiary-active'
                          : 'border-white/20 text-white/70 hover:border-white'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/40"
                        style={{ backgroundColor: col.hex }}
                      ></span>
                      {col.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-3">
                  <div className="font-mono text-xs text-white/70 uppercase tracking-widest">
                    Size
                  </div>
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="font-mono text-xs text-[#00F3FF] hover:text-white transition-colors uppercase tracking-widest underline decoration-1 underline-offset-4 cursor-pointer"
                  >
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-3 border font-mono text-xs font-bold transition-all focus:outline-none cursor-pointer uppercase tracking-wider ${
                        selectedSize === sz
                          ? 'border-[#00F3FF] text-[#00F3FF] bg-[#00F3FF]/10 neon-glow-tertiary-active'
                          : 'border-white/20 text-white hover:border-[#00F3FF] hover:text-[#00F3FF]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            {!product.isSoldOut && (
              <div>
                <div className="font-mono text-xs text-white/70 uppercase mb-3 tracking-widest">
                  Quantity
                </div>
                <div className="flex items-center border border-white/20 w-max bg-black">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2 text-white/70 hover:text-[#00F3FF] transition-colors font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono px-4 py-2 text-white font-bold text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-2 text-white/70 hover:text-[#00F3FF] transition-colors font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 mt-auto">
            <button
              onClick={handleAddToCartClick}
              disabled={product.isSoldOut}
              className={`w-full py-5 font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer ${
                product.isSoldOut
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/10'
                  : 'bg-[#00F3FF] text-black hover:bg-white neon-glow-primary'
              }`}
            >
              <span className="material-symbols-outlined text-lg" data-icon="add_shopping_cart">
                add_shopping_cart
              </span>
              {product.isSoldOut ? 'SOLD OUT' : 'ADD TO CART'}
            </button>

            <button
              onClick={() => navigate('cart', 'push')}
              className="w-full py-4 bg-transparent border border-white/20 text-white font-mono text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:border-[#00F3FF] hover:text-[#00F3FF] transition-all duration-300 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" data-icon="shopping_bag">
                shopping_bag
              </span>
              VIEW BAG & CHECKOUT
            </button>
          </div>

          {/* Details Accordion / Specs */}
          {product.specs && product.specs.length > 0 && (
            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base text-white uppercase font-bold tracking-wider">
                  Specs & Materials
                </h3>
                <span className="material-symbols-outlined text-white/50" data-icon="construction">
                  construction
                </span>
              </div>
              <ul className="font-mono text-xs text-white/60 space-y-2 list-disc list-inside uppercase tracking-wider">
                {product.specs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Recommended Section */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-32">
        <div className="flex justify-between items-end mb-10 border-b border-white/10 pb-4">
          <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase">
            Complete The Look
          </h2>
          <button
            onClick={() => navigate('shop', 'push_back')}
            className="hidden md:flex font-mono text-xs text-[#00F3FF] hover:text-white transition-colors uppercase tracking-widest items-center gap-1 font-bold cursor-pointer"
          >
            SHOP ALL <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommended.map((rec) => (
            <div
              key={rec.id}
              onClick={() => navigate('product', 'push', rec.id)}
              className="group block cursor-pointer border border-white/10 bg-[#0a0a0a] p-3 hover:border-[#00F3FF] transition-all"
            >
              <div className="aspect-[3/4] bg-black overflow-hidden relative mb-3">
                <img
                  src={rec.image}
                  alt={rec.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="font-mono text-xs text-black font-bold bg-[#00F3FF] px-2 py-0.5">
                    ${rec.price.toFixed(2)}
                  </span>
                </div>
              </div>
              <h3 className="font-black italic text-base text-white group-hover:text-[#00F3FF] transition-colors uppercase truncate">
                {rec.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
