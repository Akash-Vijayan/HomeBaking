
// Shared Types

export enum Page {
  HOME = 'home',
  MENU = 'menu',
  BUILDER = 'builder',
  GALLERY = 'gallery',
  LOGIN = 'login',
  CART = 'cart',
  PRODUCT = 'product'
}

export interface Variant {
  size: string;
  price: number;
  serves: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  variants: Variant[];
  tags: string[];
  image: string;
  prep_time_hours: number;
  description: string;
  available: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  variant: Variant;
  quantity: number;
  notes?: string;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: CartItem[];
  total: number;
  status: 'New' | 'Confirmed' | 'Baking' | 'Delivered' | 'Cancelled';
  date: string;
  paymentStatus: 'Pending' | 'Paid';
}

export interface BuilderState {
  occasion: string;
  size: string;
  layers: number;
  flavor: string;
  filling: string;
  frosting: string;
  decorationNotes: string;
  deliveryDate: string;
  contactName: string;
  contactPhone: string;
}

// Dynamic Content Types for Admin CMS
export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    image: string;
    ctaText: string;
  };
  features: {
    title: string;
    desc: string;
  }[];
  bestSellers: {
    badge: string;
    title: string;
  };
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
    badgeText: string;
  };
  testimonials: {
    name: string;
    text: string;
    rating: number;
  }[];
  galleryImages: string[];
  contact: {
    phone: string;
    email: string;
    instagram: string;
  };
}
