import React from 'react';
import { Screen, TransitionDirection, Order } from '../types';

interface OrderSuccessScreenProps {
  navigate: (screen: Screen, transition?: TransitionDirection) => void;
  order: Order | null;
}

export const OrderSuccessScreen: React.FC<OrderSuccessScreenProps> = ({ navigate, order }) => {
  if (!order) {
    return (
      <main className="flex-grow pt-[100px] pb-32 px-6 text-center max-w-[1440px] mx-auto bg-[#050505] text-white">
        <div className="glass-panel p-12 border border-white/10 max-w-lg mx-auto">
          <h2 className="text-2xl font-black italic uppercase mb-4">No recent order found</h2>
          <button
            onClick={() => navigate('shop', 'push_back')}
            className="bg-[#00F3FF] text-black font-mono text-xs uppercase px-8 py-3 font-bold"
          >
            RETURN TO SHOP
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow pt-[80px] md:pt-[100px] pb-32 w-full max-w-[1000px] mx-auto px-6 md:px-12 bg-[#050505] text-white">
      {/* Success Banner */}
      <div className="glass-panel p-8 md:p-12 border border-[#00F3FF]/40 text-center space-y-6 relative overflow-hidden mb-12">
        <div className="w-20 h-20 bg-[#00F3FF]/10 border-2 border-[#00F3FF] rounded-full mx-auto flex items-center justify-center text-[#00F3FF] neon-glow-tertiary">
          <span className="material-symbols-outlined text-4xl" data-icon="check_circle">
            check_circle
          </span>
        </div>

        <div>
          <span className="font-mono text-[10px] text-[#00F3FF] uppercase tracking-[0.3em]">
            TRANSACTION CONFIRMED // ENCRYPTED
          </span>
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-white mt-2">
            ORDER <span className="text-[#00F3FF]">CONFIRMED</span>
          </h1>
          <p className="font-mono text-xs text-white/60 uppercase tracking-widest mt-2 max-w-md mx-auto">
            Your gear is locked in and dispatched for cyber express delivery.
          </p>
        </div>

        <div className="inline-block bg-white/5 border border-white/10 px-6 py-3 font-mono text-xs uppercase tracking-wider">
          ORDER NUMBER: <span className="text-[#00F3FF] font-bold">{order.id}</span>
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Shipping Summary */}
        <div className="glass-panel p-6 border border-white/10 space-y-4">
          <h3 className="font-mono text-xs text-[#00F3FF] uppercase tracking-widest font-bold border-b border-white/10 pb-2">
            SHIPPING DESTINATION
          </h3>
          <div className="font-mono text-xs uppercase space-y-1 text-white/80">
            <p className="font-bold text-white">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.zip}
            </p>
            <p className="text-white/50 pt-1">{order.shippingAddress.email}</p>
          </div>
        </div>

        {/* Dispatch Status */}
        <div className="glass-panel p-6 border border-white/10 space-y-4">
          <h3 className="font-mono text-xs text-[#00F3FF] uppercase tracking-widest font-bold border-b border-white/10 pb-2">
            ESTIMATED DELIVERY
          </h3>
          <div className="font-mono text-xs uppercase space-y-1 text-white/80">
            <p className="text-2xl font-black italic text-white">2 - 3 BUSINESS DAYS</p>
            <p className="text-white/50">TRACKING CODE WILL BE SENT TO YOUR EMAIL</p>
            <p className="text-[#00F3FF] pt-2 font-bold">PAYMENT: {order.paymentMethod}</p>
          </div>
        </div>
      </div>

      {/* Item Breakdown */}
      <div className="glass-panel p-6 border border-white/10 mb-12 space-y-6">
        <h3 className="text-lg font-black italic uppercase text-white border-b border-white/10 pb-4">
          PURCHASED GEAR ({order.items.reduce((a, b) => a + b.quantity, 0)})
        </h3>

        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-4 items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-20 object-cover bg-black border border-white/10 flex-shrink-0"
              />
              <div className="flex-grow">
                <h4 className="font-black italic text-sm uppercase text-white">{item.title}</h4>
                <p className="font-mono text-xs text-white/50 uppercase tracking-wider">
                  SIZE: {item.size} | COLOR: {item.color}
                </p>
                <p className="font-mono text-xs text-white/80 uppercase">QTY: {item.quantity}</p>
              </div>
              <div className="font-mono text-sm font-bold text-[#00F3FF]">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t border-white/10 pt-4 space-y-2 font-mono text-xs uppercase tracking-wider text-right">
          <div className="text-white/60">Subtotal: ${order.subtotal.toFixed(2)}</div>
          <div className="text-white/60">Tax: ${order.tax.toFixed(2)}</div>
          <div className="text-white/60">Shipping: FREE EXPRESS</div>
          <div className="text-[#00F3FF] text-xl font-black italic pt-2">
            TOTAL PAID: ${order.total.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => navigate('shop', 'push_back')}
          className="bg-white text-black font-black text-xs uppercase tracking-[0.2em] px-10 py-5 hover:bg-[#00F3FF] transition-all cursor-pointer text-center"
        >
          CONTINUE SHOPPING
        </button>
        <button
          onClick={() => window.print()}
          className="bg-transparent border border-white/20 text-white font-mono text-xs uppercase tracking-[0.2em] px-8 py-5 hover:border-[#00F3FF] hover:text-[#00F3FF] transition-all cursor-pointer text-center"
        >
          PRINT RECEIPT
        </button>
      </div>
    </main>
  );
};
