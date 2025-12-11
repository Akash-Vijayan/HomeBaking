
import { Product, Order, SiteContent } from '../types';

/**
 * SIMULATED SERVER/DATABASE
 */

// --- INITIAL DATA SEED ---

const INITIAL_CONTENT: SiteContent = {
  hero: {
    title: "Handcrafted Happiness in Every Slice.",
    subtitle: "Experience the joy of artisanal cakes made from scratch using premium ingredients. Custom designed for your special moments.",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=1000",
    ctaText: "Explore Menu"
  },
  features: [
    { title: "Premium Ingredients", desc: "Finest Belgian chocolate, farm-fresh eggs & seasonal fruits." },
    { title: "Baked Fresh Daily", desc: "Baked only after you order to ensure maximum freshness." },
    { title: "Careful Delivery", desc: "Specialized temperature-controlled packaging for safe transport." }
  ],
  bestSellers: {
    badge: "Our Favorites",
    title: "Sweetest Best Sellers"
  },
  cta: {
    title: "Have a Dream Cake?",
    subtitle: "Use our Custom Cake Builder to design your perfect cake. Choose flavors, fillings, decorations, and visualize your creation step-by-step.",
    buttonText: "Start Customizing",
    badgeText: "You Design, We Bake"
  },
  testimonials: [
    { name: "Anjali P.", text: "The custom birthday cake for my son was absolutely perfect! Not only did it look amazing, but it tasted divine.", rating: 5 },
    { name: "Rahul M.", text: "Ordered a last-minute anniversary cake and they delivered it within 24 hours. The Red Velvet is a must-try!", rating: 5 },
    { name: "Sneha K.", text: "Best bakery in town. I love how they use fresh fruits instead of artificial flavorings. Highly recommended.", rating: 4 }
  ],
  galleryImages: [
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1464349095431-e93992307321?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=600"
  ],
  contact: {
    phone: "+91 90000 00000",
    email: "hello@homebaking.com",
    instagram: "@homebaking"
  }
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Classic Chocolate Truffle",
    category: "Designer Cakes",
    variants: [
      { size: "500g", price: 850, serves: 4 },
      { size: "1kg", price: 1500, serves: 8 },
    ],
    tags: ["chocolate", "eggless", "bestseller"],
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 24,
    description: "Rich chocolate cake layered with decadent chocolate ganache. A timeless classic that melts in your mouth.",
    available: true,
  },
  {
    id: "p2",
    name: "Vanilla Rose Delight",
    category: "Theme Cakes",
    variants: [
      { size: "1kg", price: 1600, serves: 8 },
      { size: "2kg", price: 3000, serves: 16 },
    ],
    tags: ["vanilla", "floral", "wedding", "popular"],
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 48,
    description: "Light vanilla sponge infused with organic rose water and topped with edible rose petals and pistachios.",
    available: true,
  },
  {
    id: "p3",
    name: "Red Velvet Dream",
    category: "Celebration",
    variants: [
      { size: "500g", price: 950, serves: 4 },
      { size: "1kg", price: 1800, serves: 8 },
    ],
    tags: ["red velvet", "cream cheese"],
    image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 24,
    description: "Authentic southern-style red velvet sponge with silky smooth cream cheese frosting.",
    available: true,
  },
  {
    id: "p4",
    name: "Blueberry Cheesecake",
    category: "Cheesecakes",
    variants: [
      { size: "500g", price: 1200, serves: 4 },
      { size: "1kg", price: 2200, serves: 8 },
    ],
    tags: ["cheesecake", "fruit", "premium"],
    image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 24,
    description: "No-bake blueberry cheesecake with a buttery digestive biscuit crust and fresh berry compote.",
    available: true,
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-001",
    customerName: "Ravi Sharma",
    customerPhone: "9876543210",
    items: [
      {
        id: "i1",
        productId: "p1",
        productName: "Classic Chocolate Truffle",
        variant: { size: "1kg", price: 1500, serves: 8 },
        quantity: 1,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=200"
      }
    ],
    total: 1500,
    status: "New",
    date: "2023-10-25",
    paymentStatus: 'Pending'
  }
];

// --- API METHODS ---

const getStorage = (key: string, initial: any) => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(stored);
};

const setStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const db = {
  content: {
    get: async (): Promise<SiteContent> => {
      await new Promise(r => setTimeout(r, 200));
      return getStorage('hb_content', INITIAL_CONTENT);
    },
    update: async (content: SiteContent) => {
      setStorage('hb_content', content);
    }
  },
  products: {
    getAll: async (): Promise<Product[]> => {
      await new Promise(r => setTimeout(r, 500));
      return getStorage('hb_products', INITIAL_PRODUCTS);
    },
    update: async (products: Product[]) => {
      setStorage('hb_products', products);
    },
    add: async (product: Product) => {
      const current = getStorage('hb_products', INITIAL_PRODUCTS) as Product[];
      const updated = [...current, product];
      setStorage('hb_products', updated);
    },
    delete: async (id: string) => {
      const current = getStorage('hb_products', INITIAL_PRODUCTS) as Product[];
      const updated = current.filter(p => p.id !== id);
      setStorage('hb_products', updated);
    }
  },
  orders: {
    getAll: async (): Promise<Order[]> => {
      await new Promise(r => setTimeout(r, 500));
      return getStorage('hb_orders', INITIAL_ORDERS);
    },
    updateStatus: async (orderId: string, status: Order['status']) => {
      const orders = getStorage('hb_orders', INITIAL_ORDERS) as Order[];
      const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
      setStorage('hb_orders', updated);
      return updated;
    }
  }
};

export const WHATSAPP_NUMBER = "919000000000"; 
export const CONSTANTS = {
  OCCASIONS: ["Birthday", "Anniversary", "Wedding", "Baby Shower", "Corporate", "Other"],
  FLAVORS: ["Chocolate Truffle", "Classic Vanilla", "Red Velvet", "Black Forest", "Butterscotch", "Lemon"],
  FILLINGS: ["Dark Chocolate Ganache", "Cream Cheese", "Strawberry Compote", "Blueberry Jam", "Salted Caramel"],
  FROSTINGS: ["American Buttercream", "Swiss Meringue", "Fondant Accents", "Fresh Whipped Cream", "Ganache"]
};
