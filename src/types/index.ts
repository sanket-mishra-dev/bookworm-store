// ─── Book Types ──────────────────────────────────────────────────────────────

export interface Book {
  id: string;
  title: string;
  author: string;
  authorId: string;
  publisherId: string;
  publisher: string;
  coverImage: string;
  description: string;
  price: number;
  originalPrice?: number;
  format: BookFormat;
  categories: string[];
  categoryIds: string[];
  language: string;
  isbn: string;
  pages: number;
  rating: number;
  reviewCount: number;
  sellsCount: number;
  stock: number;
  deliveryDate: string;
  isNewLaunch?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  isSale?: boolean;
  tags: string[];
  relatedBookIds: string[];
  createdAt: string;
}

export type BookFormat = 'Paperback' | 'Hardcover' | 'eBook' | 'Audiobook';

// ─── Author Types ─────────────────────────────────────────────────────────────

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  bookIds: string[];
}

// ─── Category Types ───────────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  bookCount: number;
}

// ─── Review Types ─────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// ─── User / Auth Types ────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'registered' | 'guest';
  giftPoints: number;
  savedAddress?: Address;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  loading: boolean;
  error: string | null;
}

// ─── Cart Types ───────────────────────────────────────────────────────────────

export interface CartItem {
  bookId: string;
  book: Book;
  quantity: number;
  format: BookFormat;
}

export interface CartState {
  items: CartItem[];
  couponCode: string | null;
  couponDiscount: number;
  loading: boolean;
  error: string | null;
}

export interface CartTotals {
  subtotal: number;
  tax: number;
  deliveryCharges: number;
  discount: number;
  total: number;
}

// ─── Address & Checkout Types ─────────────────────────────────────────────────

export interface Address {
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pin: string;
  country: string;
  phone: string;
  email: string;
}

export interface CheckoutState {
  address: Address | null;
  useSavedAddress: boolean;
  couponCode: string;
  couponDiscount: number;
  giftPointsRedeemed: number;
  deliveryOption: DeliveryOption;
  loading: boolean;
  error: string | null;
}

export type DeliveryOption = 'standard' | 'express' | 'free';

// ─── Payment Types ────────────────────────────────────────────────────────────

export type PaymentMethod = 'credit_card' | 'debit_card' | 'upi' | 'wallet';

export interface PaymentCardDetails {
  cardNumber: string;
  nameOnCard: string;
  cvv: string;
  expiryDate: string;
}

export interface UPIDetails {
  upiId: string;
}

export interface WalletDetails {
  walletProvider: string;
  phone: string;
}

export interface PaymentState {
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId: string | null;
  amount: number;
  loading: boolean;
  error: string | null;
}

export type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed';

// ─── Order Types ──────────────────────────────────────────────────────────────

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  address: Address;
  paymentMethod: PaymentMethod;
  transactionId: string;
  subtotal: number;
  tax: number;
  deliveryCharges: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  canCancel: boolean;
  deliveryDate: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

// ─── Catalogue / Filter Types ─────────────────────────────────────────────────

export interface CatalogueFilters {
  search: string;
  categoryId: string | null;
  language: string | null;
  format: BookFormat | null;
  priceRange: [number, number] | null;
  sortBy: SortOption;
  page: number;
  pageSize: number;
}

export type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'newest';

// ─── API Response Types ───────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
