export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: string;
  tags: string[];
  dietaryTags: string[];
  allergens: string[];
  allergyNote: string;
  image: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
  bakerNote: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string | null;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  whatsappNumber: string;
  whatsappMessage: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutQuote: string;
  aboutBio: string[];
  bakerName: string;
  currency: string;
  currencySymbol: string;
  heroImage?: string;
  heroCaption?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  giftNote?: string;
}

export type OrderStatus = "pending" | "preparing" | "delivered";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  giftNote?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryMethod: "pickup" | "delivery";
  deliveryAddress?: string;
  notes?: string;
  subtotal: number;
  total: number;
  status: OrderStatus;
  isGuest: boolean;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  password: string;
}

export interface StoreData {
  site: SiteConfig;
  categories: Category[];
  products: Product[];
  orders: Order[];
}

export interface AdminSession {
  role: "admin";
  email: string;
}

export interface UserSession {
  role: "user";
  userId: string;
  email: string;
  name: string;
}
