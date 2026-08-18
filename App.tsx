import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Screen, TransitionDirection, CartItem, Product, Order } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { LegalModal, LegalModalType } from './components/LegalModals';
import { PromoSignupModal } from './components/PromoSignupModal';
import { FloatingPromoButton } from './components/FloatingPromoButton';
import { HomeScreen } from './screens/HomeScreen';
import { CapsuleScreen } from './screens/CapsuleScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ProductScreen } from './screens/ProductScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { OrderSuccessScreen } from './screens/OrderSuccessScreen';

const INITIAL_CART: CartItem[] = [];

export function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [transitionDirection, setTransitionDirection] = useState<TransitionDirection>('none');
  const [selectedProductId, setSelectedProductId] = useState<string>('sakura-enoshima-hoodie');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [shopResetCount, setShopResetCount] = useState<number>(0);
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState<boolean>(false);
  const [subscriberEmail, setSubscriberEmail] = useState<string>(() => {
    try {
      return localStorage.getItem('neon_subscriber_email') || '';
    } catch {
      return '';
    }
  });
  const [appliedPromoCode, setAppliedPromoCode] = useState<string>(() => {
    try {
      return localStorage.getItem('neon_unlocked_code') || '';
    } catch {
      return '';
    }
  });

  const handleSubscribed = (email: string, code: string) => {
    setSubscriberEmail(email);
    setAppliedPromoCode(code);
  };

  const navigate = (
    nextScreen: Screen,
    transition: TransitionDirection = 'push',
    productId?: string,
    category?: string
  ) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    if (category) {
      setSelectedCategory(category);
    } else if (nextScreen === 'shop') {
      setSelectedCategory('all');
      setShopResetCount((prev) => prev + 1);
    }
    setTransitionDirection(transition);
    setCurrentScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    colorName: string,
    quantity: number
  ) => {
    const cartItemId = `${product.id}-${size}-${colorName}`;
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: cartItemId,
          productId: product.id,
          title: product.title,
          size,
          color: colorName,
          price: product.price,
          quantity,
          image: product.image,
          tag: product.tag,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes ? product.sizes[0] : 'ONE SIZE';
    const defaultColor = product.colors ? product.colors[0].name : 'STANDARD';
    handleAddToCart(product, defaultSize, defaultColor, 1);
  };

  const handleCompleteOrder = (order: Order) => {
    setLastOrder(order);
    setCartItems([]);
    navigate('order-success', 'slide_up');
  };

  const getInitialPosition = () => {
    switch (transitionDirection) {
      case 'push':
        return { x: '100%', y: '0%', opacity: 0.8 };
      case 'push_back':
        return { x: '-100%', y: '0%', opacity: 0.8 };
      case 'slide_up':
        return { x: '0%', y: '100%', opacity: 0.8 };
      case 'none':
      default:
        return { x: '0%', y: '0%', opacity: 1 };
    }
  };

  const getExitPosition = () => {
    switch (transitionDirection) {
      case 'push':
        return { x: '-100%', y: '0%', opacity: 0 };
      case 'push_back':
        return { x: '100%', y: '0%', opacity: 0 };
      case 'slide_up':
        return { x: '0%', y: '100%', opacity: 0 };
      case 'none':
      default:
        return { x: '0%', y: '0%', opacity: 1 };
    }
  };

  const cartTotalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#e2e2e2] selection:bg-[#00F3FF] selection:text-black">
      {/* Top Header Navbar with Ad Promo Announcement */}
      <Header
        currentScreen={currentScreen}
        navigate={navigate}
        cartCount={cartTotalCount}
        onOpenPromoModal={() => setIsPromoModalOpen(true)}
        isSubscribed={!!subscriberEmail}
      />

      {/* Main Animated Screen Container */}
      <div className="flex-grow relative overflow-hidden flex flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentScreen + '-' + selectedProductId + '-' + selectedCategory + '-' + shopResetCount}
            initial={getInitialPosition()}
            animate={{ x: '0%', y: '0%', opacity: 1 }}
            exit={getExitPosition()}
            transition={
              transitionDirection === 'none'
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 28, duration: 0.35 }
            }
            className="w-full flex-grow flex flex-col"
          >
            {currentScreen === 'home' && (
              <HomeScreen
                navigate={navigate}
                onOpenLegalModal={setActiveLegalModal}
                onOpenPromoModal={() => setIsPromoModalOpen(true)}
                onSubscribed={handleSubscribed}
                subscriberEmail={subscriberEmail}
                appliedCode={appliedPromoCode}
              />
            )}
            {currentScreen === 'capsule' && (
              <CapsuleScreen
                navigate={navigate}
                onQuickAdd={handleQuickAdd}
                onOpenPromoModal={() => setIsPromoModalOpen(true)}
                onSubscribed={handleSubscribed}
                subscriberEmail={subscriberEmail}
                appliedCode={appliedPromoCode}
              />
            )}
            {currentScreen === 'shop' && (
              <ShopScreen
                key={`shop-screen-${selectedCategory}-${shopResetCount}`}
                navigate={navigate}
                onQuickAdd={handleQuickAdd}
                initialCategory={selectedCategory}
              />
            )}
            {currentScreen === 'product' && (
              <ProductScreen
                productId={selectedProductId}
                navigate={navigate}
                onAddToCart={handleAddToCart}
              />
            )}
            {currentScreen === 'cart' && (
              <CartScreen
                navigate={navigate}
                cartItems={cartItems}
                setCartItems={setCartItems}
                appliedPromoCode={appliedPromoCode}
                setAppliedPromoCode={setAppliedPromoCode}
                subscriberEmail={subscriberEmail}
                onOpenPromoModal={() => setIsPromoModalOpen(true)}
              />
            )}
            {currentScreen === 'checkout' && (
              <CheckoutScreen
                navigate={navigate}
                cartItems={cartItems}
                onCompleteOrder={handleCompleteOrder}
                appliedPromoCode={appliedPromoCode}
              />
            )}
            {currentScreen === 'order-success' && (
              <OrderSuccessScreen navigate={navigate} order={lastOrder} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Persistent Footer with Legal Disclosures and Ad Newsletter */}
      <Footer
        navigate={navigate}
        onOpenLegalModal={setActiveLegalModal}
        onOpenPromoModal={() => setIsPromoModalOpen(true)}
        subscriberEmail={subscriberEmail}
        onSubscribed={handleSubscribed}
      />

      {/* Interactive Legal & Store Policy Modal */}
      <LegalModal type={activeLegalModal} onClose={() => setActiveLegalModal(null)} />

      {/* VIP Ad & Promo Code Signup Modal */}
      <PromoSignupModal
        isOpen={isPromoModalOpen}
        onClose={() => setIsPromoModalOpen(false)}
        onSubscribed={handleSubscribed}
        appliedCode={appliedPromoCode}
      />

      {/* Floating Corner Clickable Circle for VIP Promo Code */}
      <FloatingPromoButton
        onClick={() => setIsPromoModalOpen(true)}
        isSubscribed={!!subscriberEmail}
        appliedCode={appliedPromoCode}
      />

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        currentScreen={currentScreen}
        navigate={navigate}
        onOpenPromoModal={() => setIsPromoModalOpen(true)}
      />
    </div>
  );
}

export default App;
