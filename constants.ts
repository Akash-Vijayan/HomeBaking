
import { Product, Order } from './types';

export const WHATSAPP_NUMBER = "919000000000"; // Replace with real number

export const MOCK_PRODUCTS: Product[] = [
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
  },
  {
    id: "p5",
    name: "Salted Caramel Drip",
    category: "Designer Cakes",
    variants: [
      { size: "1kg", price: 1750, serves: 8 },
    ],
    tags: ["caramel", "sweet-salty", "trend"],
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 36,
    description: "Moist caramel sponge with layers of salted caramel sauce and buttercream, finished with a golden drip.",
    available: true,
  },
  {
    id: "p6",
    name: "Fresh Fruit Gateau",
    category: "Fresh Cream",
    variants: [
      { size: "500g", price: 900, serves: 4 },
      { size: "1kg", price: 1600, serves: 8 },
    ],
    tags: ["fruit", "fresh", "light"],
    image: "https://images.unsplash.com/photo-1464349095431-e93992307321?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 6,
    description: "Light vanilla sponge layered with fresh whipped cream and seasonal exotic fruits.",
    available: true,
  },
  {
    id: "p7",
    name: "Lemon Raspberry",
    category: "Celebration",
    variants: [
      { size: "1kg", price: 1700, serves: 8 },
    ],
    tags: ["citrus", "berry", "summer"],
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 24,
    description: "Zesty lemon sponge with raspberry filling and lemon buttercream. Perfect for summer afternoons.",
    available: false,
  },
  {
    id: "p8",
    name: "Hazelnut Praline",
    category: "Premium",
    variants: [
      { size: "1kg", price: 2100, serves: 8 },
    ],
    tags: ["nuts", "chocolate", "luxury"],
    image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=800",
    prep_time_hours: 48,
    description: "Crunchy hazelnut praline combined with smooth milk chocolate mousse.",
    available: true,
  }
];

export const MOCK_ORDERS: Order[] = [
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
  },
  {
    id: "ORD-002",
    customerName: "Priya Singh",
    customerPhone: "9876543211",
    items: [
      {
        id: "i2",
        productId: "p2",
        productName: "Vanilla Rose Delight",
        variant: { size: "1kg", price: 1600, serves: 8 },
        quantity: 1,
        image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=200"
      }
    ],
    total: 1600,
    status: "Baking",
    date: "2023-10-24",
    paymentStatus: 'Paid'
  }
];

export const OCCASIONS = ["Birthday", "Anniversary", "Wedding", "Baby Shower", "Corporate", "Other"];
export const FLAVORS = ["Chocolate Truffle", "Classic Vanilla", "Red Velvet", "Black Forest", "Butterscotch", "Lemon", "Coffee", "Custom"];
export const FILLINGS = ["Dark Chocolate Ganache", "Cream Cheese", "Strawberry Compote", "Blueberry Jam", "Salted Caramel", "Custard", "None"];
export const FROSTINGS = ["American Buttercream", "Swiss Meringue Buttercream", "Fondant Accents", "Fresh Whipped Cream", "Dark Chocolate Ganache", "White Chocolate Ganache"];