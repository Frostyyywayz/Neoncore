import React from 'react';
import { Screen, TransitionDirection, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { EmailAdSignupSection } from '../components/EmailAdSignupSection';

interface CapsuleScreenProps {
  navigate: (screen: Screen, transition?: TransitionDirection, productId?: string, category?: string) => void;
  onQuickAdd?: (product: Product) => void;
  onOpenPromoModal?: () => void;
  onSubscribed?: (email: string, code: string) => void;
  subscriberEmail?: string;
  appliedCode?: string;
}

export const CapsuleScreen: React.FC<CapsuleScreenProps> = ({
  navigate,
  onQuickAdd,
  onOpenPromoModal,
  onSubscribed,
  subscriberEmail,
  appliedCode,
}) => {
  // Sakura Capsule exclusive products (Enoshima Main Event pieces only)
  const sakuraCapsuleProducts = PRODUCTS.filter((p) => p.category === 'sakura-capsule');

  return (
    <main className="flex-grow pt-[70px] md:pt-[80px] pb-[100px] md:pb-0 bg-[#050505] text-white">
      {/* Return to Company Home Bar */}
      <div className="w-full bg-[#0a0a0a] border-b border-white/10 py-2.5 px-6 md:px-12 flex items-center justify-between">
        <button
          id="capsule-back-to-home"
          onClick={() => navigate('home', 'push_back')}
          className="font-mono text-xs text-white/70 hover:text-[#00F3FF] flex items-center gap-2 transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm" data-icon="arrow_back">arrow_back</span>
          <span>RETURN TO COMPANY OVERVIEW</span>
        </button>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#FF00FF] tracking-widest uppercase font-bold">
          <span className="w-2 h-2 rounded-full bg-[#FF00FF] animate-pulse"></span>
          <span>MAIN EVENT DROP LIVE</span>
        </div>
      </div>

      {/* Hero Section: Exact replica of the Sakura Capsule Main Event Drop */}
      <section className="relative w-full min-h-[88vh] flex items-center justify-center overflow-hidden border-b border-white/10">
        {/* Background Image & Effects */}
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-60 filter contrast-125 brightness-90"
            referrerPolicy="no-referrer"
            src={sakuraCapsuleProducts[0]?.image || PRODUCTS[0].image}
            alt="Sakura Capsule Main Event"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-black/50 to-[#050505]/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col items-start justify-center h-full py-16">
          <div className="max-w-4xl">
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-12 h-[2px] bg-[#FF00FF]"></span>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#FF00FF] font-bold">
                SAKURA CAPSULE // MAIN EVENT DROP
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black italic tracking-tighter uppercase leading-[0.95] mb-6">
              SAKURA <br />
              <span className="text-[#FF00FF] glow-text-primary">CAPSULE</span>
            </h1>

            <p className="font-mono text-xs sm:text-sm text-white/80 max-w-xl mb-8 uppercase tracking-widest border-l-2 border-[#FF00FF] pl-4 leading-relaxed">
              THE FLAGSHIP MAIN EVENT COLLECTION OF THE SAKURA CAPSULE. CUSTOM 500GSM HEAVYWEIGHT ORGANIC FRENCH TERRY AND 280GSM VINTAGE ACID-WASHED COTTON, INFUSED WITH ELECTRIC MAGENTA DESPAIR ARTWORK AND CASCADING TOKYO CHERRY BLOSSOMS.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                id="capsule-shop-hoodie-btn"
                onClick={() => navigate('product', 'push', 'sakura-enoshima-hoodie')}
                className="bg-[#FF00FF] text-black font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(255,0,255,0.4)] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>SHOP CAPSULE HOODIE</span>
                <span className="material-symbols-outlined text-base" data-icon="arrow_forward">arrow_forward</span>
              </button>
              <button
                id="capsule-explore-tee-btn"
                onClick={() => navigate('product', 'push', 'sakura-enoshima-tee')}
                className="border border-[#00F3FF] text-[#00F3FF] font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-[#00F3FF] hover:text-black transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>EXPLORE CAPSULE TEE</span>
                <span className="material-symbols-outlined text-base" data-icon="apparel">apparel</span>
              </button>
              <button
                id="capsule-view-catalog-btn"
                onClick={() => navigate('shop', 'push', undefined, 'all')}
                className="border border-white/20 text-white font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:border-white hover:text-white transition-all duration-300 cursor-pointer"
              >
                VIEW FULL CATALOG
              </button>
            </div>

            {/* Google Merchant / Trust micro-tag */}
            <div className="flex items-center gap-3 pt-2 text-white/60 font-mono text-[11px] uppercase tracking-wider">
              <span className="inline-flex items-center text-amber-400">★★★★★</span>
              <span>EXCLUSIVE SAKURA CAPSULE • 100% FRENCH TERRY COTTON • FREE EXPRESS SHIPPING OVER $100</span>
            </div>
          </div>
        </div>

        {/* Corner Telemetry Meta */}
        <div className="absolute bottom-6 right-6 hidden lg:block text-right font-mono text-[10px] text-white/40 tracking-[0.2em]">
          <p>CAPSULE: SAKURA_MAIN_EVENT_01</p>
          <p>EDITION: MAIN_EVENT_EXCLUSIVE</p>
          <p>AUTHENTICITY: NFC_LEDGER_ACTIVE</p>
        </div>
      </section>

      {/* Main Event Product Showcase Grid */}
      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF00FF] rounded-full animate-pulse"></span>
              <span className="font-mono text-[10px] text-[#FF00FF] uppercase tracking-[0.3em] font-bold">
                MAIN EVENT EXCLUSIVE ARCHIVE
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white uppercase mt-1">
              THE SAKURA <span className="text-stroke-white text-[#FF00FF]">CAPSULE PIECES</span>
            </h2>
            <p className="font-mono text-xs text-white/60 mt-1 uppercase max-w-2xl">
              Limited run garments featuring the remade Junko anime artwork with modern braided twin tails, dark cropped tech haori jacket, and glowing Japanese cherry blossom graphics.
            </p>
          </div>
          <button
            id="capsule-to-shop-btn"
            onClick={() => navigate('shop', 'push', undefined, 'sakura-capsule')}
            className="font-mono text-xs text-[#FF00FF] uppercase tracking-widest flex items-center gap-2 hover:text-white transition-all font-bold cursor-pointer"
          >
            FILTER IN CATALOG <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
          </button>
        </div>

        {/* 2-Column Heroic Showcase of Exclusive Capsule Clothes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sakuraCapsuleProducts.map((product) => (
            <div
              key={product.id}
              id={`capsule-page-card-${product.id}`}
              onClick={() => navigate('product', 'push', product.id)}
              className="group bg-[#0a0a0a] border border-[#FF00FF]/30 hover:border-[#FF00FF] transition-all duration-300 flex flex-col cursor-pointer relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            >
              {/* Product Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-black/90 backdrop-blur-md border border-[#FF00FF] text-[#FF00FF] font-mono font-bold text-[10px] uppercase tracking-widest">
                  {product.tag}
                </span>
              </div>

              {/* Product Image */}
              <div className="relative aspect-[4/3] md:aspect-[16/10] w-full bg-[#111] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover object-center transition-all duration-700 brightness-95 group-hover:brightness-105 ${
                    product.gallery && product.gallery.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                  }`}
                />
                {product.gallery && product.gallery.length > 1 && (
                  <img
                    src={product.gallery[1]}
                    alt={`${product.title} alternate view`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none"></div>

                <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-[#FF00FF] text-black font-black text-[11px] font-mono uppercase tracking-widest px-4 py-2 flex items-center gap-1 shadow-lg">
                    VIEW SPECIFICATIONS <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
                  </span>
                </div>

                {product.gallery && product.gallery.length > 1 && (
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-[#FF00FF] border border-[#FF00FF]/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider font-bold backdrop-blur-md">
                    OPPOSITE ANGLE
                  </div>
                )}
              </div>

              {/* Details Content */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-grow border-t border-white/5">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl md:text-2xl font-black italic tracking-tight uppercase group-hover:text-[#FF00FF] transition-colors">
                      {product.title}
                    </h3>
                    <span className="font-mono text-lg font-bold text-[#FF00FF] ml-4 shrink-0">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#00F3FF] uppercase tracking-wider mb-3">
                    {product.subtitle}
                  </p>
                  <p className="font-mono text-xs text-white/70 line-clamp-2 leading-relaxed mb-4">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 my-4 pt-4 border-t border-white/10">
                    {product.specs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-white/60 font-mono text-[10px]">
                        <span className="w-1 h-1 bg-[#FF00FF] rounded-full"></span>
                        <span className="truncate">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-white/40 uppercase">SIZES:</span>
                    <div className="flex gap-1">
                      {product.sizes.map((s) => (
                        <span key={s} className="px-1.5 py-0.5 bg-white/5 border border-white/10 font-mono text-[10px] text-white/70">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onQuickAdd) onQuickAdd(product);
                      else navigate('product', 'push', product.id);
                    }}
                    className="px-4 py-2 bg-white/10 hover:bg-[#FF00FF] text-white hover:text-black font-mono text-xs uppercase font-bold tracking-wider transition-all duration-200"
                  >
                    SELECT OPTIONS
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capsule Fabric & Craftsmanship Specs */}
      <section className="w-full bg-[#080808] border-y border-white/10 py-16 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-l-2 border-[#FF00FF] pl-6">
              <span className="font-mono text-xs text-[#FF00FF] uppercase tracking-widest block mb-2 font-bold">
                01 // TEXTILE DENSITY
              </span>
              <h4 className="text-xl font-bold uppercase mb-2">500GSM Organic French Terry</h4>
              <p className="text-sm text-white/60 font-mono leading-relaxed">
                Custom milled in small artisan batches for structured drape, zero sagging, and brushed interior fleece warmth.
              </p>
            </div>
            <div className="border-l-2 border-[#00F3FF] pl-6">
              <span className="font-mono text-xs text-[#00F3FF] uppercase tracking-widest block mb-2 font-bold">
                02 // DISCHARGE PRINTING
              </span>
              <h4 className="text-xl font-bold uppercase mb-2">14-Pass Pigment Discharge</h4>
              <p className="text-sm text-white/60 font-mono leading-relaxed">
                Water-based ink re-dyes the cotton fibers rather than sitting on top, creating a zero-handfeel print that never cracks.
              </p>
            </div>
            <div className="border-l-2 border-white/40 pl-6">
              <span className="font-mono text-xs text-white/60 uppercase tracking-widest block mb-2 font-bold">
                03 // NFC VERIFICATION
              </span>
              <h4 className="text-xl font-bold uppercase mb-2">Encrypted Identity Tag</h4>
              <p className="text-sm text-white/60 font-mono leading-relaxed">
                Every piece in the Sakura Capsule drop embeds a tamper-proof woven NFC chip verifying archive edition authenticity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Email Newsletter Section */}
      <EmailAdSignupSection
        onOpenPromoModal={onOpenPromoModal}
        onSubscribed={onSubscribed}
        subscriberEmail={subscriberEmail}
        appliedCode={appliedCode}
      />
    </main>
  );
};
