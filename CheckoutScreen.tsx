import React, { useState } from 'react';
import { Screen, TransitionDirection, CartItem, Order } from '../types';

interface CheckoutScreenProps {
  navigate: (screen: Screen, transition?: TransitionDirection) => void;
  cartItems: CartItem[];
  onCompleteOrder: (order: Order) => void;
  appliedPromoCode?: string;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  navigate,
  cartItems,
  onCompleteOrder,
  appliedPromoCode = '',
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'crypto'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [errorMsg, setErrorMsg] = useState('');

  const rawSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountRate = appliedPromoCode ? 0.15 : 0;
  const discountAmount = rawSubtotal * discountRate;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim() || !address.trim() || !city.trim() || !zip.trim()) {
      setErrorMsg('Please complete all shipping address fields.');
      return;
    }

    if (paymentMethod === 'card') {
      if (!cardNumber.trim() || !expiry.trim() || !cvv.trim()) {
        setErrorMsg('Please complete card payment details.');
        return;
      }
    }

    const newOrder: Order = {
      id: `SNC-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...cartItems],
      subtotal,
      tax,
      total,
      shippingAddress: {
        fullName,
        email,
        address,
        city,
        zip,
      },
      paymentMethod:
        paymentMethod === 'card'
          ? 'CREDIT / DEBIT CARD'
          : paymentMethod === 'apple_pay'
          ? 'APPLE PAY'
          : 'CYBER-PAY / CRYPTO',
    };

    onCompleteOrder(newOrder);
  };

  if (cartItems.length === 0) {
    return (
      <main className="flex-grow pt-[100px] pb-32 px-6 md:px-12 max-w-[1440px] mx-auto text-center bg-[#050505] text-white">
        <div className="glass-panel p-12 border border-white/10 max-w-lg mx-auto">
          <span className="material-symbols-outlined text-6xl text-[#FF00FF] mb-4" data-icon="remove_shopping_cart">
            remove_shopping_cart
          </span>
          <h2 className="text-2xl font-black italic uppercase mb-2">Cart is empty</h2>
          <p className="font-mono text-xs text-white/50 uppercase mb-6">
            Add items to your cart before proceeding to checkout.
          </p>
          <button
            onClick={() => navigate('shop', 'push_back')}
            className="bg-[#00F3FF] text-black font-mono text-xs uppercase tracking-[0.2em] px-8 py-3 font-bold cursor-pointer"
          >
            RETURN TO SHOP
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow pt-[80px] md:pt-[100px] pb-32 w-full max-w-[1440px] mx-auto px-6 md:px-12 bg-[#050505] text-white">
      {/* Header */}
      <div className="py-8 border-b border-white/10 mb-8 flex justify-between items-end">
        <div>
          <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em]">STEP 2 OF 2 // ENCRYPTED</span>
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-white mt-1">
            EXPRESS <span className="text-stroke-white">CHECKOUT</span>
          </h1>
        </div>
        <button
          onClick={() => navigate('cart', 'push_back')}
          className="font-mono text-xs text-[#00F3FF] uppercase tracking-widest flex items-center gap-2 hover:text-white transition-all font-bold cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm" data-icon="west">
            west
          </span>{' '}
          BACK TO CART
        </button>
      </div>

      {errorMsg && (
        <div className="mb-8 p-4 bg-red-950/80 border border-red-500 text-red-200 font-mono text-xs uppercase tracking-wider flex items-center gap-3">
          <span className="material-symbols-outlined text-red-400 text-lg" data-icon="error">
            error
          </span>
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Shipping & Payment Details */}
        <div className="lg:col-span-7 space-y-8">
          {/* Shipping Address Box */}
          <div className="glass-panel p-6 border border-white/10 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="w-6 h-6 rounded-full bg-[#00F3FF] text-black font-mono font-bold text-xs flex items-center justify-center">
                1
              </span>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-white">
                SHIPPING DESTINATION
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="E.G. AKIRA SATO"
                  className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                  Email Address (For Order Tracking) *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="AKIRA@NEONNOIR.IO"
                  className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="104 SHIBUYA CROSSING BLVD, APT 4B"
                  className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="TOKYO"
                    className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                    Postal / Zip Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="150-0002"
                    className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Box */}
          <div className="glass-panel p-6 border border-white/10 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="w-6 h-6 rounded-full bg-[#00F3FF] text-black font-mono font-bold text-xs flex items-center justify-center">
                2
              </span>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-white">
                PAYMENT METHOD
              </h2>
            </div>

            {/* Payment Tabs */}
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-2 border font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  paymentMethod === 'card'
                    ? 'border-[#00F3FF] text-[#00F3FF] bg-[#00F3FF]/10 neon-glow-tertiary-active'
                    : 'border-white/20 text-white/60 hover:border-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg" data-icon="credit_card">
                  credit_card
                </span>
                <span>Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('apple_pay')}
                className={`py-3 px-2 border font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  paymentMethod === 'apple_pay'
                    ? 'border-[#00F3FF] text-[#00F3FF] bg-[#00F3FF]/10 neon-glow-tertiary-active'
                    : 'border-white/20 text-white/60 hover:border-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg" data-icon="phone_iphone">
                  phone_iphone
                </span>
                <span>Apple Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('crypto')}
                className={`py-3 px-2 border font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  paymentMethod === 'crypto'
                    ? 'border-[#00F3FF] text-[#00F3FF] bg-[#00F3FF]/10 neon-glow-tertiary-active'
                    : 'border-white/20 text-white/60 hover:border-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg" data-icon="currency_bitcoin">
                  currency_bitcoin
                </span>
                <span>Cyber-Pay</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4 pt-2">
                <div>
                  <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                    Card Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 •••• •••• 4242"
                    className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                      Expires (MM/YY) *
                    </label>
                    <input
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="12/28"
                      className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] text-white/60 uppercase block mb-1 tracking-wider">
                      CVV *
                    </label>
                    <input
                      type="text"
                      required
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="888"
                      className="brutalist-input w-full p-3 font-mono text-xs uppercase tracking-wider bg-black/50"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'apple_pay' && (
              <div className="p-4 bg-white/5 border border-white/10 text-center space-y-2">
                <p className="font-mono text-xs text-[#00F3FF] uppercase tracking-wider font-bold">
                  APPLE PAY INSTANT AUTHENTICATION
                </p>
                <p className="font-mono text-[11px] text-white/60 uppercase">
                  Biometric authorization will prompt upon submitting order.
                </p>
              </div>
            )}

            {paymentMethod === 'crypto' && (
              <div className="p-4 bg-white/5 border border-white/10 text-center space-y-2">
                <p className="font-mono text-xs text-[#FF00FF] uppercase tracking-wider font-bold">
                  CYBER-PAY ENCRYPTED GATEWAY
                </p>
                <p className="font-mono text-[11px] text-white/60 uppercase">
                  Direct wallet authorization with zero third-party processing fee.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary & Complete Button */}
        <div className="lg:col-span-5">
          <div className="glass-panel p-6 border border-white/10 space-y-6 sticky top-28">
            <h3 className="text-xl font-black italic uppercase text-white border-b border-white/10 pb-4">
              ORDER RECAP ({cartItems.length})
            </h3>

            {/* Item Mini-List */}
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 border-b border-white/10 pb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-16 object-cover bg-black border border-white/10 flex-shrink-0"
                  />
                  <div className="flex-grow">
                    <h4 className="font-bold text-xs uppercase text-white line-clamp-1">{item.title}</h4>
                    <p className="font-mono text-[10px] text-white/50 uppercase">
                      SIZE: {item.size} | {item.color} | QTY: {item.quantity}
                    </p>
                  </div>
                  <div className="font-mono text-xs font-bold text-[#00F3FF]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 font-mono text-xs uppercase tracking-wider">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span className="text-white">${rawSubtotal.toFixed(2)}</span>
              </div>

              {appliedPromoCode && (
                <div className="flex justify-between text-[#00F3FF]">
                  <span>Ad Promo Discount (15%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span className="text-[#00F3FF] font-bold">FREE (NOIR EXPRESS)</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Est. Tax (8%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-black pt-3 border-t border-white/10">
                <span className="text-white italic">TOTAL</span>
                <span className="text-[#00F3FF] text-2xl font-mono font-black glow-text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#00F3FF] text-black font-black text-xs uppercase tracking-[0.25em] py-5 hover:bg-white transition-all cursor-pointer neon-glow-primary flex items-center justify-center gap-2"
            >
              AUTHORIZE & PLACE ORDER
              <span className="material-symbols-outlined text-lg" data-icon="lock">
                lock
              </span>
            </button>

            <div className="text-center font-mono text-[10px] text-white/30 uppercase tracking-widest">
              BY PLACING YOUR ORDER YOU AGREE TO NEON NOIR TERMS & CONDITIONS
            </div>
          </div>
        </div>
      </form>
    </main>
  );
};
