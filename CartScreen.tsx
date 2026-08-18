import React, { useState } from 'react';
import { Screen, TransitionDirection, CartItem } from '../types';

interface CartScreenProps {
  navigate: (screen: Screen, transition?: TransitionDirection, productId?: string) => void;
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  appliedPromoCode?: string;
  setAppliedPromoCode?: (code: string) => void;
  subscriberEmail?: string;
  onOpenPromoModal?: () => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({
  navigate,
  cartItems,
  setCartItems,
  appliedPromoCode = '',
  setAppliedPromoCode,
  subscriberEmail = '',
  onOpenPromoModal,
}) => {
  const [inputCode, setInputCode] = useState(appliedPromoCode);
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError?: boolean } | null>(null);

  const discountRate = appliedPromoCode ? 0.15 : 0;

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyCode = () => {
    setPromoMessage(null);
    const code = inputCode.trim().toUpperCase();

    if (!code) {
      setPromoMessage({ text: 'Please enter a promo code.', isError: true });
      return;
    }

    if (code === 'NEONVIP15' || code === 'VIP15' || code === 'SAKURA15') {
      if (!subscriberEmail) {
        setPromoMessage({
          text: 'This code requires joining our promotional ad list. Click below to enter your email.',
          isError: true,
        });
        if (onOpenPromoModal) onOpenPromoModal();
        return;
      }
      if (setAppliedPromoCode) {
        setAppliedPromoCode(code);
      }
      setPromoMessage({ text: '15% Subscriber Ad Promo Applied!', isError: false });
    } else {
      setPromoMessage({
        text: 'Invalid code. Sign up with your email to get an active 15% discount code!',
        isError: true,
      });
    }
  };

  const handleRemoveCode = () => {
    if (setAppliedPromoCode) {
      setAppliedPromoCode('');
    }
    setInputCode('');
    setPromoMessage(null);
  };

  const rawSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = rawSubtotal * discountRate;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <main className="flex-grow pt-[80px] md:pt-[100px] pb-32 w-full max-w-[1440px] mx-auto px-6 md:px-12 bg-[#050505] text-white">
      {/* Header */}
      <div className="py-8 border-b border-white/10 mb-8 flex justify-between items-end">
        <div>
          <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em]">SECURE CHECKOUT</span>
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-white mt-1">
            YOUR <span className="text-stroke-white">CART</span>
          </h1>
          <p className="font-mono text-xs text-white/50 uppercase tracking-widest mt-2">
            {cartItems.length} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'} RESERVED FOR YOUR SESSION
          </p>
        </div>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate('shop', 'push_back');
          }}
          className="font-mono text-xs text-[#00F3FF] uppercase tracking-widest flex items-center gap-2 hover:text-white transition-all font-bold"
        >
          <span className="material-symbols-outlined text-sm" data-icon="west">west</span> SHOP ALL
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-6">
          {cartItems.length === 0 ? (
            <div className="glass-panel p-8 md:p-12 text-center space-y-6 border border-white/10">
              <span className="material-symbols-outlined text-6xl text-[#00F3FF]" data-icon="shopping_bag">
                shopping_bag
              </span>
              <h2 className="text-2xl md:text-3xl font-black italic uppercase text-white tracking-tight">
                Your Cart Is Currently Empty
              </h2>
              <p className="font-mono text-xs text-white/60 uppercase tracking-widest max-w-md mx-auto leading-relaxed">
                You have not added any gear to your cart yet. Explore our Sakura Ronin capsule drops or browse the complete cyberpunk catalog.
              </p>

              {/* Promo Signup Callout for Empty Cart */}
              <div className="p-6 bg-black/80 border border-[#00F3FF]/40 max-w-lg mx-auto text-left space-y-3">
                <div className="flex items-center gap-2 text-[#00F3FF]">
                  <span className="material-symbols-outlined text-base" data-icon="local_offer">local_offer</span>
                  <span className="font-mono text-[11px] uppercase tracking-widest font-bold">
                    GET 15% OFF CODE BEFORE YOU SHOP
                  </span>
                </div>
                <p className="font-mono text-xs text-white/70 uppercase leading-relaxed">
                  Sign up with your email to receive our promotional ads and capsule alerts, and unlock your 15% discount code ready for checkout.
                </p>
                <button
                  id="empty-cart-promo-signup-btn"
                  onClick={onOpenPromoModal}
                  className="w-full py-3 bg-[#00F3FF] text-black font-mono text-xs uppercase font-bold tracking-wider hover:bg-white transition-colors cursor-pointer"
                >
                  {subscriberEmail ? 'VIEW YOUR UNLOCKED CODE' : 'ENTER EMAIL FOR ADS & GET 15% CODE'}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <button
                  id="empty-cart-shop-ronin"
                  onClick={() => navigate('product', 'push', 'sakura-ronin-hoodie')}
                  className="bg-white text-black font-black text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-[#00F3FF] transition-all cursor-pointer font-mono"
                >
                  SHOP SAKURA RONIN HOODIE
                </button>
                <button
                  id="empty-cart-shop-all"
                  onClick={() => navigate('shop', 'push_back')}
                  className="border border-white/20 text-white font-mono text-xs uppercase tracking-[0.2em] px-8 py-4 hover:border-white transition-all cursor-pointer font-bold"
                >
                  EXPLORE ALL GEAR
                </button>
              </div>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate('product', 'push', item.productId)}
                className="glass-panel p-4 md:p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center relative border border-white/10 hover:border-[#00F3FF]/50 transition-colors cursor-pointer group"
              >
                {/* Product Image */}
                <div className="w-24 h-32 md:w-32 md:h-40 bg-black overflow-hidden flex-shrink-0 relative border border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  {item.tag && (
                    <span className="absolute top-1 left-1 bg-[#00F3FF] text-black text-[9px] font-mono font-bold px-1.5 py-0.5 uppercase tracking-widest">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex-grow space-y-2">
                  <h3 className="text-lg md:text-xl font-black italic text-white uppercase tracking-tight group-hover:text-[#00F3FF] transition-colors">
                    {item.title}
                  </h3>
                  <div className="font-mono text-xs text-white/60 space-x-3 uppercase tracking-wider">
                    <span>SIZE: <strong className="text-white">{item.size}</strong></span>
                    <span>|</span>
                    <span>COLOR: <strong className="text-white">{item.color}</strong></span>
                  </div>
                  <div className="font-mono text-lg text-[#00F3FF] font-black glow-text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center border border-white/20 bg-black">
                    <button
                      aria-label="Decrease Quantity"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateQuantity(item.id, -1);
                      }}
                      className="px-3 py-1 text-white/60 hover:text-[#00F3FF] transition-colors cursor-pointer font-bold"
                    >
                      -
                    </button>
                    <span className="font-mono px-3 py-1 text-white font-bold text-sm">{item.quantity}</span>
                    <button
                      aria-label="Increase Quantity"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateQuantity(item.id, 1);
                      }}
                      className="px-3 py-1 text-white/60 hover:text-[#00F3FF] transition-colors cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    aria-label="Remove item"
                    onClick={(e) => removeItem(item.id, e)}
                    className="text-[#FF00FF] hover:text-white transition-colors p-1 cursor-pointer flex items-center gap-1 font-mono text-xs uppercase tracking-wider"
                  >
                    <span className="material-symbols-outlined text-base" data-icon="delete">delete</span>
                    <span className="hidden sm:inline">REMOVE</span>
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Continue Shopping Button */}
          {cartItems.length > 0 && (
            <div className="pt-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('shop', 'push_back');
                }}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#00F3FF] uppercase tracking-widest hover:text-white transition-colors font-bold"
              >
                <span className="material-symbols-outlined text-sm" data-icon="arrow_back">arrow_back</span>
                CONTINUE SHOPPING
              </a>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-4">
          <div className="glass-panel p-6 space-y-6 sticky top-28 border border-white/10">
            <h2 className="text-xl font-black italic text-white uppercase border-b border-white/10 pb-4 tracking-tight">
              ORDER SUMMARY
            </h2>

            {/* Promo Code Input & Ad Signup Hook */}
            <div>
              <label className="font-mono text-xs text-white/60 uppercase mb-2 block tracking-widest font-bold">
                Promo Code
              </label>

              {appliedPromoCode ? (
                <div className="p-3 bg-black/80 border border-[#00F3FF] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] text-[#00F3FF] uppercase font-bold block">
                      CODE APPLIED (15% OFF)
                    </span>
                    <span className="font-mono text-sm font-black text-white">{appliedPromoCode}</span>
                  </div>
                  <button
                    onClick={handleRemoveCode}
                    className="text-xs font-mono text-red-400 hover:text-white uppercase tracking-wider cursor-pointer"
                  >
                    REMOVE
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      placeholder="ENTER CODE"
                      className="brutalist-input flex-grow px-3 py-2 font-mono text-xs uppercase tracking-wider bg-black border border-white/20 text-white"
                    />
                    <button
                      id="apply-promo-code-btn"
                      onClick={handleApplyCode}
                      className="bg-[#00F3FF] text-black font-mono text-xs uppercase tracking-wider px-4 py-2 hover:bg-white transition-colors cursor-pointer font-bold"
                    >
                      APPLY
                    </button>
                  </div>

                  {promoMessage && (
                    <p
                      className={`font-mono text-[11px] mt-2 flex items-center gap-1 uppercase tracking-wider ${
                        promoMessage.isError ? 'text-red-400' : 'text-[#00F3FF]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm" data-icon={promoMessage.isError ? 'error' : 'check_circle'}>
                        {promoMessage.isError ? 'error' : 'check_circle'}
                      </span>
                      {promoMessage.text}
                    </p>
                  )}

                  {/* Banner prompting user to give email for ads to get code */}
                  <div className="mt-3 p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[10px] text-[#FF00FF] font-bold uppercase tracking-wider">
                        NEED A 15% DISCOUNT CODE?
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-white/60 uppercase leading-relaxed mb-2">
                      Sign up with your email to receive our promotional ads and capsule drop alerts, and get code <strong className="text-white">NEONVIP15</strong>.
                    </p>
                    <button
                      id="cart-signup-for-ads-btn"
                      onClick={onOpenPromoModal}
                      className="w-full py-2 border border-[#00F3FF] text-[#00F3FF] hover:bg-[#00F3FF] hover:text-black font-mono text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer"
                    >
                      {subscriberEmail ? 'VIEW MY CODE' : 'ENTER EMAIL FOR ADS & GET 15%'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Line Items */}
            <div className="space-y-3 font-mono text-xs uppercase tracking-wider border-t border-b border-white/10 py-4">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span className="text-white font-bold">${rawSubtotal.toFixed(2)}</span>
              </div>
              {appliedPromoCode && (
                <div className="flex justify-between text-[#00F3FF]">
                  <span>VIP Promo (15%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span className="text-[#00F3FF] font-bold">FREE (EXPRESS)</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Estimated Tax</span>
                <span className="text-white font-bold">${tax.toFixed(2)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="text-white font-black italic text-lg uppercase">TOTAL</span>
              <span className="font-mono text-[#00F3FF] text-3xl font-black glow-text-primary">${total.toFixed(2)}</span>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => navigate('checkout', 'slide_up')}
              disabled={cartItems.length === 0}
              className={`w-full font-black text-xs uppercase tracking-[0.2em] py-4 transition-all flex items-center justify-center gap-2 ${
                cartItems.length === 0
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/10'
                  : 'bg-white text-black hover:bg-[#00F3FF] cursor-pointer neon-glow-primary'
              }`}
            >
              PROCEED TO CHECKOUT
              <span className="material-symbols-outlined text-base" data-icon="lock">lock</span>
            </button>

            {/* Security Badges */}
            <div className="flex justify-center items-center gap-4 text-white/40 font-mono text-[10px] uppercase tracking-wider pt-2">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xs" data-icon="verified">verified</span> 256-BIT ENCRYPTED
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xs" data-icon="local_shipping">local_shipping</span> FAST SHIPPING
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
