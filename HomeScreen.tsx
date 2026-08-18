import React from 'react';
import { Screen, TransitionDirection, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { LegalModalType } from '../components/LegalModals';
import { EmailAdSignupSection } from '../components/EmailAdSignupSection';

interface HomeScreenProps {
  navigate: (screen: Screen, transition?: TransitionDirection, productId?: string, category?: string) => void;
  onOpenLegalModal?: (type: LegalModalType) => void;
  onOpenPromoModal?: () => void;
  onSubscribed?: (email: string, code: string) => void;
  subscriberEmail?: string;
  appliedCode?: string;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  navigate,
  onOpenPromoModal,
  onSubscribed,
  subscriberEmail,
  appliedCode,
}) => {
  // Business casual apparel line
  const businessCasualProducts = PRODUCTS.filter((p) => p.category === 'business-casual');
  // Sakura Capsule exclusive products (Enoshima Main Event pieces)
  const sakuraCapsuleProducts = PRODUCTS.filter((p) => p.category === 'sakura-capsule');
  // Streetwear pieces
  const streetwearHighlights = PRODUCTS.filter(
    (p) => p.id === 'sakura-ronin-hoodie' || p.id === 'cherry-forest-hoodie' || p.id === 'sakura-tactical-cargos' || p.id === 'sakura-ronin-tee'
  );

  return (
    <main className="flex-grow pt-[70px] md:pt-[80px] pb-[100px] md:pb-0 bg-[#050505] text-white">
      {/* 1. Company Brand Hero Header */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/10 bg-[#070709]">
        {/* Subtle Architectural Grid & Ambient Gradient Background */}
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-[radial-gradient(#1f242d_1px,transparent_1px)] [background-size:24px_24px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"></div>
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#00F3FF]/10 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#FF00FF]/10 rounded-full blur-[140px] pointer-events-none"></div>
        </div>

        {/* Hero Brand Container */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 py-20 flex flex-col justify-center">
          <div className="max-w-4xl">
            {/* Top Micro-Tag */}
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-8 h-[2px] bg-[#00F3FF]"></span>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00F3FF] font-bold">
                NEONCORE ATELIER // EST. TOKYO & GLOBAL
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black italic tracking-tighter uppercase leading-[0.98] mb-6">
              CONTEMPORARY <br />
              <span className="text-stroke-white text-white">TAILORING &</span> <br />
              <span className="text-[#00F3FF] glow-text-primary">TECHNICAL APPAREL</span>
            </h1>

            {/* Realistic Brand Description */}
            <p className="font-mono text-xs sm:text-sm text-white/80 max-w-2xl mb-8 uppercase tracking-widest border-l-2 border-[#00F3FF] pl-4 leading-relaxed">
              NEONCORE is an independent Japanese contemporary apparel house. We design elevated business casual workwear, architectural tailoring, and subcultural graphic streetwear crafted from certified Okayama cottons, Australian merino wools, and technical stretch blends.
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap gap-4 mb-10">
              <button
                id="hero-explore-business-casual"
                onClick={() => navigate('shop', 'push', undefined, 'business-casual')}
                className="bg-white text-black font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-[#00F3FF] hover:text-black transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.2)] cursor-pointer flex items-center justify-center gap-2 relative overflow-hidden group"
              >
                <span className="w-2 h-2 rounded-full bg-[#00F3FF] animate-pulse"></span>
                <span>NEW RELEASE // BUSINESS CASUAL</span>
                <span className="material-symbols-outlined text-base" data-icon="work">work</span>
              </button>

              <button
                id="hero-enter-capsule-btn"
                onClick={() => navigate('capsule', 'push')}
                className="bg-[#FF00FF] text-black font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-all duration-300 shadow-[0_0_25px_rgba(255,0,255,0.4)] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>SAKURA CAPSULE DROP</span>
                <span className="material-symbols-outlined text-base" data-icon="stars">stars</span>
              </button>

              <button
                id="hero-view-all-catalog"
                onClick={() => navigate('shop', 'push', undefined, 'all')}
                className="border border-white/20 text-white font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:border-[#00F3FF] hover:text-[#00F3FF] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>FULL CATALOG</span>
                <span className="material-symbols-outlined text-base" data-icon="arrow_forward">arrow_forward</span>
              </button>
            </div>

            {/* Value Pillars Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10 text-white/60 font-mono text-[11px] uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00F3FF] text-base" data-icon="verified">verified</span>
                <span>Small-Batch Craftsmanship</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00F3FF] text-base" data-icon="eco">eco</span>
                <span>Sustainable Natural Fibers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00F3FF] text-base" data-icon="local_shipping">local_shipping</span>
                <span>Worldwide Express Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Story & Brand Heritage Section */}
      <section id="about-section" className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Brand Statement */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-[#00F3FF] rounded-full"></span>
              <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em] font-bold">
                COMPANY PHILOSOPHY // ATELIER STANDARDS
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-tight mb-6">
              REDEFINING MODERN <br />
              <span className="text-stroke-white text-[#00F3FF]">WORK & STREET</span> <br />
              DYNAMICS.
            </h2>
            <p className="text-sm text-white/70 font-mono leading-relaxed mb-6">
              Founded in Shibuya, Tokyo with design offices in London and New York, NEONCORE bridges the gap between structured corporate aesthetics and raw subcultural expression.
            </p>
            <p className="text-sm text-white/70 font-mono leading-relaxed mb-8">
              Whether tailored blazers for the boardroom or 500GSM heavyweight French terry fleece for late-night transit, every single piece is drafted with architectural precision and guaranteed durability.
            </p>
            
            <div className="p-5 bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-white/40 uppercase">CERTIFIED MILLS</p>
                <p className="font-mono text-sm font-bold text-white uppercase">Okayama, Japan & Portugal</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs text-white/40 uppercase">ANNUAL RELEASES</p>
                <p className="font-mono text-sm font-bold text-[#00F3FF] uppercase">Numbered Small Batches</p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Core Brand Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-[#0c0c0e] border border-white/10 hover:border-[#00F3FF]/50 transition-colors">
              <span className="font-mono text-xs text-[#00F3FF] font-bold uppercase tracking-widest block mb-2">
                01 // TEXTILE INTEGRITY
              </span>
              <h3 className="text-lg font-bold uppercase mb-2">Uncompromised Fabric Weights</h3>
              <p className="text-xs text-white/60 font-mono leading-relaxed">
                From 19.5 micron Australian Merino wool to 500GSM organic French terry and water-resistant 1000D Cordura, we never cut corners on raw material density.
              </p>
            </div>

            <div className="p-6 bg-[#0c0c0e] border border-white/10 hover:border-[#00F3FF]/50 transition-colors">
              <span className="font-mono text-xs text-[#00F3FF] font-bold uppercase tracking-widest block mb-2">
                02 // ERGONOMIC TAILORING
              </span>
              <h3 className="text-lg font-bold uppercase mb-2">Architectural Cut & Fit</h3>
              <p className="text-xs text-white/60 font-mono leading-relaxed">
                Forward double pleats, relaxed unstructured soft shoulders, split yokes, and concealed phone security pockets designed for effortless city commuting.
              </p>
            </div>

            <div className="p-6 bg-[#0c0c0e] border border-white/10 hover:border-[#00F3FF]/50 transition-colors">
              <span className="font-mono text-xs text-[#00F3FF] font-bold uppercase tracking-widest block mb-2">
                03 // ETHICAL PRODUCTION
              </span>
              <h3 className="text-lg font-bold uppercase mb-2">Zero Mass-Waste Mandate</h3>
              <p className="text-xs text-white/60 font-mono leading-relaxed">
                We manufacture exclusively in small, controlled runs with audited ethical ateliers. No landfill overstock, zero non-biodegradable excess packaging.
              </p>
            </div>

            <div className="p-6 bg-[#0c0c0e] border border-white/10 hover:border-[#00F3FF]/50 transition-colors">
              <span className="font-mono text-xs text-[#00F3FF] font-bold uppercase tracking-widest block mb-2">
                04 // LIFETIME REPAIRS
              </span>
              <h3 className="text-lg font-bold uppercase mb-2">Complimentary Atelier Care</h3>
              <p className="text-xs text-white/60 font-mono leading-relaxed">
                Every NEONCORE garment carries our craftsmanship guarantee. We offer complimentary seam reinforcement and hardware maintenance for the garment&apos;s life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Division 01: Modern Business Casual & Commuter Line (NEW RELEASE) */}
      <section className="w-full bg-[#08080a] border-y border-white/10 py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00F3FF]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-[1440px] mx-auto relative z-10">
          {/* Division Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#00F3FF] rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em] font-bold">
                  NEW RELEASE // SS26 ATELIER WORKWEAR DROP
                </span>
                <span className="px-2 py-0.5 bg-[#00F3FF] text-black font-mono text-[9px] font-black uppercase tracking-widest">
                  JUST LAUNCHED
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white uppercase mt-1">
                BUSINESS <span className="text-[#00F3FF]">CASUAL ATELIER</span>
              </h2>
              <p className="font-mono text-xs text-white/60 mt-1 uppercase max-w-2xl">
                Brand-new release: Refined tech-wool blazers, crisp long-staple poplin overshirts, fine merino knits, and architectural pleated trousers tailored for the modern workspace.
              </p>
            </div>
            <button
              id="view-all-business-casual-btn"
              onClick={() => navigate('shop', 'push', undefined, 'business-casual')}
              className="font-mono text-xs text-[#00F3FF] uppercase tracking-widest flex items-center gap-2 hover:text-white transition-all font-bold cursor-pointer"
            >
              EXPLORE NEW RELEASE <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </div>

          {/* 4-Item Product Grid with NEW RELEASE badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessCasualProducts.map((product) => (
              <div
                key={product.id}
                id={`bc-card-${product.id}`}
                onClick={() => navigate('product', 'push', product.id)}
                className="group bg-[#0f0f12] border border-[#00F3FF]/30 hover:border-[#00F3FF] transition-all duration-300 flex flex-col cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
              >
                {/* Image */}
                <div className="relative aspect-square w-full bg-[#16161a] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-center transition-all duration-500 brightness-95 group-hover:brightness-105 ${
                      product.gallery && product.gallery.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                  {product.gallery && product.gallery.length > 1 && (
                    <img
                      src={product.gallery[1]}
                      alt={`${product.title} reverse profile`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                    <span className="px-2.5 py-1 bg-[#00F3FF] text-black font-mono font-black text-[9px] uppercase tracking-widest shadow-md">
                      NEW RELEASE
                    </span>
                    <span className="px-2 py-0.5 bg-black/80 backdrop-blur-md border border-white/20 font-mono text-[9px] uppercase tracking-widest text-white/90">
                      {product.tag?.split('//')[1]?.trim() || 'WORKWEAR'}
                    </span>
                  </div>
                  {product.gallery && product.gallery.length > 1 && (
                    <div className="absolute bottom-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[#00F3FF] border border-[#00F3FF]/40 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider font-bold backdrop-blur-sm">
                      OPPOSITE SIDE
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-bold text-sm uppercase tracking-tight group-hover:text-[#00F3FF] transition-colors mb-1">
                      {product.title}
                    </h3>
                    <p className="font-mono text-[11px] text-white/50 mb-3 truncate">
                      {product.subtitle}
                    </p>
                  </div>
                  
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-[#00F3FF]">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="font-mono text-[10px] text-white/80 group-hover:text-[#00F3FF] uppercase font-bold tracking-wider group-hover:underline flex items-center gap-1">
                      VIEW PIECE <span className="material-symbols-outlined text-xs" data-icon="arrow_forward">arrow_forward</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dedicated Sakura Capsule Spotlight Banner (Keeps Capsule separate & prominent) */}
      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        <div className="relative bg-[#0d070f] border border-[#FF00FF]/40 overflow-hidden p-8 md:p-14 shadow-[0_0_50px_rgba(255,0,255,0.15)]">
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF00FF]/15 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 bg-[#FF00FF] rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] text-[#FF00FF] uppercase tracking-[0.3em] font-bold">
                  SPECIAL EVENT RELEASE // SAKURA CAPSULE
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black italic tracking-tighter uppercase leading-[0.95] mb-4">
                THE SAKURA <br />
                <span className="text-[#FF00FF] glow-text-primary">CAPSULE DROP</span>
              </h2>
              <p className="font-mono text-xs sm:text-sm text-white/80 max-w-xl mb-6 uppercase tracking-wider leading-relaxed">
                Featuring the remade Junko Enoshima artwork with modern braided twin tails, dark cropped tech haori jacket, glowing Japanese cherry blossom graphics, 500GSM French terry hoodies, and 280GSM acid-wash tees.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button
                  id="home-banner-enter-capsule"
                  onClick={() => navigate('capsule', 'push')}
                  className="bg-[#FF00FF] text-black font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(255,0,255,0.4)] cursor-pointer flex items-center gap-2"
                >
                  <span>ENTER SAKURA CAPSULE EXPERIENCE</span>
                  <span className="material-symbols-outlined text-base" data-icon="arrow_forward">arrow_forward</span>
                </button>
                <button
                  id="home-banner-hoodie-quick"
                  onClick={() => navigate('product', 'push', 'sakura-enoshima-hoodie')}
                  className="border border-[#FF00FF] text-[#FF00FF] font-mono text-xs uppercase tracking-widest px-6 py-4 hover:bg-[#FF00FF] hover:text-black transition-all cursor-pointer"
                >
                  VIEW CAPSULE HOODIE
                </button>
              </div>
            </div>

            {/* Thumbnail Preview of Capsule pieces */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {sakuraCapsuleProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => navigate('product', 'push', p.id)}
                  className="group bg-black/60 border border-[#FF00FF]/30 p-2 cursor-pointer hover:border-[#FF00FF] transition-all"
                >
                  <div className="aspect-[4/3] bg-black overflow-hidden mb-2">
                    <img
                      src={p.image}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="font-mono text-[10px] text-white font-bold uppercase truncate">{p.title}</p>
                  <p className="font-mono text-[10px] text-[#FF00FF]">${p.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Division 02: Heavyweight Streetwear Line */}
      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 border-b border-white/10 pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#00F3FF] rounded-full"></span>
              <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em] font-bold">
                DIVISION 02 // TECHNICAL STREETWEAR
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white uppercase mt-1">
              HEAVYWEIGHT <span className="text-stroke-white">FLEECE & CARGOS</span>
            </h2>
            <p className="font-mono text-xs text-white/60 mt-1 uppercase">
              Signature 500GSM hoodies, hand-distressed acid wash tees, and Cordura reinforced cargos.
            </p>
          </div>
          <button
            id="view-streetwear-division-btn"
            onClick={() => navigate('shop', 'push', undefined, 'hoodies')}
            className="font-mono text-xs text-white/80 hover:text-[#00F3FF] uppercase tracking-widest flex items-center gap-2 transition-all font-bold cursor-pointer"
          >
            VIEW ALL STREETWEAR <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {streetwearHighlights.map((product) => (
            <div
              key={product.id}
              id={`streetwear-card-${product.id}`}
              onClick={() => navigate('product', 'push', product.id)}
              className="group bg-[#0a0a0a] border border-white/10 hover:border-[#00F3FF] transition-all duration-300 flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-square w-full bg-[#111] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover object-center transition-all duration-500 brightness-95 ${
                    product.gallery && product.gallery.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                  }`}
                />
                {product.gallery && product.gallery.length > 1 && (
                  <img
                    src={product.gallery[1]}
                    alt={`${product.title} reverse side`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 bg-black/80 backdrop-blur-md border border-white/20 font-mono text-[9px] uppercase tracking-widest text-white/80">
                    {product.tag}
                  </span>
                </div>
                {product.gallery && product.gallery.length > 1 && (
                  <div className="absolute bottom-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[#00F3FF] border border-[#00F3FF]/40 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider font-bold backdrop-blur-sm">
                    OPPOSITE SIDE
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-tight group-hover:text-[#00F3FF] transition-colors mb-1">
                    {product.title}
                  </h3>
                  <p className="font-mono text-[10px] text-white/40 mb-2 truncate">
                    {product.subtitle}
                  </p>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="font-mono text-[10px] text-white/50 group-hover:text-[#00F3FF] uppercase">
                    VIEW →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Company Studio Showrooms & Global Logistics Section */}
      <section className="w-full bg-[#080808] border-t border-white/10 py-16 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em] font-bold block mb-2">
              GLOBAL ATELIER NETWORK
            </span>
            <h2 className="text-2xl md:text-4xl font-black italic tracking-tight uppercase">
              STUDIOS & APPOINTMENTS
            </h2>
            <p className="font-mono text-xs text-white/60 mt-2 uppercase">
              Visit our physical atelier spaces for bespoke fittings and archival garment viewings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#0d0d10] border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-base uppercase">Tokyo Flagship</h4>
                <span className="font-mono text-[10px] text-[#00F3FF] uppercase px-2 py-0.5 bg-[#00F3FF]/10 border border-[#00F3FF]/30">HQ & DESIGN LAB</span>
              </div>
              <p className="font-mono text-xs text-white/70 mb-2">3-18-4 Jinnan, Shibuya-ku, Tokyo 150-0041</p>
              <p className="font-mono text-[11px] text-white/40">Mon - Sun: 11:00 - 20:00 JST</p>
            </div>

            <div className="p-6 bg-[#0d0d10] border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-base uppercase">London Studio</h4>
                <span className="font-mono text-[10px] text-white/70 uppercase px-2 py-0.5 bg-white/5 border border-white/10">SHOWROOM</span>
              </div>
              <p className="font-mono text-xs text-white/70 mb-2">42 Redchurch Street, Shoreditch, London E2 7DD</p>
              <p className="font-mono text-[11px] text-white/40">Tue - Sat: 11:00 - 19:00 GMT</p>
            </div>

            <div className="p-6 bg-[#0d0d10] border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-base uppercase">New York Showroom</h4>
                <span className="font-mono text-[10px] text-white/70 uppercase px-2 py-0.5 bg-white/5 border border-white/10">APPOINTMENT ONLY</span>
              </div>
              <p className="font-mono text-xs text-white/70 mb-2">96 Mercer Street, SoHo, New York, NY 10012</p>
              <p className="font-mono text-[11px] text-white/40">Wed - Sun: 12:00 - 18:00 EST</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Email VIP Newsletter Section */}
      <EmailAdSignupSection
        onOpenPromoModal={onOpenPromoModal}
        onSubscribed={onSubscribed}
        subscriberEmail={subscriberEmail}
        appliedCode={appliedCode}
      />
    </main>
  );
};
