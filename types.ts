export type Screen = 'home' | 'capsule' | 'shop' | 'product' | 'cart' | 'checkout' | 'order-success';

export type TransitionDirection = 'push' | 'push_back' | 'slide_up' | 'none';

export interface CartItem {
  id: string; // Cart-item specific key (e.g. productId + size + color)
  productId: string;
  title: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image: string;
  tag?: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: 'sakura-capsule' | 'hoodies' | 'tees' | 'headwear' | 'pants' | 'accessories' | 'business-casual';
  price: number;
  image: string;
  gallery: string[];
  description: string;
  specs: string[];
  colors: { name: string; value: string; hex: string }[];
  sizes: string[];
  tag?: string;
  dressCode?: string;
  pairingGuide?: string;
  isNew?: boolean;
  isSoldOut?: boolean;
  lowStock?: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    zip: string;
  };
  paymentMethod: string;
}

