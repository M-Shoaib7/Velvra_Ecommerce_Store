export interface ProductVariant {
  colorName: string;
  colorHex: string;
  images: string[];
  sizes: Array<{
    size: string;
    stock: number;
    sku: string;
  }>;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  subCategory: string;
  shortDescription: string;
  description: string;
  tags: string[];
  basePrice: number;
  compareAtPrice?: number;
  costPrice: number;
  variants: ProductVariant[];
  attributes: {
    fabric: string;
    careInstructions: string[];
    origin: string;
    fitType: string;
    occasions: string[];
    seasons: string[];
    ageGroup: string;
    modelHeight?: string;
    modelSize?: string;
  };
  seo: {
    title: string;
    description: string;
    slug: string;
  };
  shipping: {
    weight: number;
    dimensions: { l: number; w: number; h: number };
    class: string;
  };
  rating: number;
  reviewCount: number;
  totalSales: number;
  isFeatured: boolean;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  brand: string;
  image: string;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
  unitPrice: number;
  compareAtPrice?: number;
  slug: string;
}

export interface Order {
  id: string;
  customerId?: string;
  guestEmail?: string;
  items: Array<{
    productId: string;
    productName: string;
    brand: string;
    image: string;
    color: string;
    size: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }>;
  pricing: {
    subtotal: number;
    discount: number;
    promoCode?: string;
    shipping: number;
    total: number;
  };
  delivery: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
    type: 'standard' | 'express' | 'same-day';
    estimatedDays: number;
    trackingNumber?: string;
    courier?: string;
  };
  payment: {
    method: 'cod' | 'easypaisa' | 'jazzcash' | 'bank-transfer' | 'card';
    status: 'pending' | 'paid' | 'failed' | 'refunded';
  };
  status: 'pending' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled' | 'returned';
  timeline: Array<{
    status: string;
    timestamp: string;
    note?: string;
  }>;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  gender: 'Male' | 'Female' | 'Prefer not to say';
  dateOfBirth?: string;
  addresses: Address[];
  rewardPoints: number;
  wishlist: string[];
  savedForLater: string[];
  followedBrands: string[];
  totalOrders: number;
  totalSpent: number;
  newsletterSubscribed: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  orderId: string;
  rating: number;
  title: string;
  body: string;
  images?: string[];
  fit: 'Runs Small' | 'True to Size' | 'Runs Large';
  helpfulCount: number;
  status: 'published' | 'pending' | 'rejected';
  createdAt: string;
}

export interface PromoCode {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'free-shipping';
  value: number;
  minOrderAmount: number;
  usageLimit: number;
  perCustomerLimit: number;
  usageCount: number;
  applicableTo: 'all' | string[];
  startDate: string;
  expiryDate: string;
  status: 'active' | 'inactive';
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description: string;
  founded: number;
  logo: string;
  banner: string;
  categories: string[];
  productCount: number;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  readTime: number;
  publishedAt: string;
}

export interface FilterState {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  fabrics: string[];
  occasions: string[];
  discount: string;
  rating: string;
  inStockOnly: boolean;
}

export interface SortOption {
  label: string;
  value: string;
}
