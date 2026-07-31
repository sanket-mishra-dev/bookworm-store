/**
 * Mock API service layer — simulates HTTP calls with realistic delays.
 * Swap these functions for real Axios calls when a backend is available.
 */

import type {
  Book,
  Author,
  Category,
  User,
  Order,
  Review,
  CatalogueFilters,
  PaginatedResponse,
  ApiResponse,
  Address,
  PaymentMethod,
  CartItem,
} from '@/types';
import { BOOKS, AUTHORS, CATEGORIES, USERS, ORDERS, REVIEWS } from './data';
import { canCancelOrder } from '@/utils';

// ─── Simulated network delay ──────────────────────────────────────────────────
const delay = (ms = 400) => new Promise<void>((res) => setTimeout(res, ms));

function ok<T>(data: T, message = 'OK'): ApiResponse<T> {
  return { data, message, success: true };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function loginApi(
  email: string,
  password: string,
): Promise<ApiResponse<{ user: User; token: string }>> {
  await delay(600);
  const user = USERS.find((u) => u.email === email);
  if (!user || password.length < 6) {
    throw new Error('Invalid email or password');
  }
  return ok({ user, token: `mock_token_${user.id}_${Date.now()}` });
}

export async function loginAsGuestApi(): Promise<ApiResponse<{ user: User; token: string }>> {
  await delay(300);
  const guest: User = {
    id: `guest_${Date.now()}`,
    name: 'Guest User',
    email: '',
    role: 'guest',
    giftPoints: 0,
  };
  return ok({ user: guest, token: `guest_token_${Date.now()}` });
}

export async function logoutApi(): Promise<void> {
  await delay(200);
}

// ─── Books ────────────────────────────────────────────────────────────────────

export async function getBooksApi(
  filters: Partial<CatalogueFilters> = {},
): Promise<ApiResponse<PaginatedResponse<Book>>> {
  await delay(500);

  let books = [...BOOKS];

  // Filter by category
  if (filters.categoryId && filters.categoryId !== 'all') {
    books = books.filter((b) => b.categoryIds.includes(filters.categoryId!));
  }

  // Filter by search
  if (filters.search) {
    const q = filters.search.toLowerCase();
    books = books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.categories.some((c) => c.toLowerCase().includes(q)),
    );
  }

  // Filter by language
  if (filters.language) {
    books = books.filter(
      (b) => b.language.toLowerCase() === filters.language!.toLowerCase(),
    );
  }

  // Filter by format
  if (filters.format) {
    books = books.filter((b) => b.format === filters.format);
  }

  // Filter by price range
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    books = books.filter((b) => b.price >= min && b.price <= max);
  }

  // Sort
  switch (filters.sortBy) {
    case 'price_asc':
      books.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      books.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      books.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      books.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    default:
      break;
  }

  // Paginate
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 12;
  const total = books.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = books.slice(start, start + pageSize);

  return ok({ data, total, page, pageSize, totalPages });
}

export async function getBookByIdApi(id: string): Promise<ApiResponse<Book>> {
  await delay(400);
  const book = BOOKS.find((b) => b.id === id);
  if (!book) throw new Error(`Book not found: ${id}`);
  return ok(book);
}

export async function getFeaturedBooksApi(): Promise<ApiResponse<Book[]>> {
  await delay(400);
  return ok(BOOKS.filter((b) => b.isFeatured));
}

export async function getBestsellerBooksApi(): Promise<ApiResponse<Book[]>> {
  await delay(400);
  return ok(BOOKS.filter((b) => b.isBestseller));
}

export async function getNewLaunchBooksApi(): Promise<ApiResponse<Book[]>> {
  await delay(400);
  return ok(BOOKS.filter((b) => b.isNewLaunch));
}

export async function getRelatedBooksApi(bookId: string): Promise<ApiResponse<Book[]>> {
  await delay(400);
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return ok([]);
  const related = book.relatedBookIds
    .map((id) => BOOKS.find((b) => b.id === id))
    .filter(Boolean) as Book[];
  return ok(related);
}

// ─── Authors ──────────────────────────────────────────────────────────────────

export async function getAuthorByIdApi(id: string): Promise<ApiResponse<Author>> {
  await delay(300);
  const author = AUTHORS.find((a) => a.id === id);
  if (!author) throw new Error(`Author not found: ${id}`);
  return ok(author);
}

// ─── Categories ───────────────────────────────────────────────────────────────

export async function getCategoriesApi(): Promise<ApiResponse<Category[]>> {
  await delay(300);
  return ok(CATEGORIES);
}

// ─── Reviews ──────────────────────────────────────────────────────────────────

export async function getReviewsByBookIdApi(bookId: string): Promise<ApiResponse<Review[]>> {
  await delay(400);
  return ok(REVIEWS.filter((r) => r.bookId === bookId));
}

export async function submitReviewApi(
  bookId: string,
  comment: string,
  rating: number,
  userId: string,
  userName: string,
): Promise<ApiResponse<Review>> {
  await delay(500);
  const review: Review = {
    id: `review-${Date.now()}`,
    bookId,
    userId,
    userName,
    rating,
    comment,
    createdAt: new Date().toISOString(),
  };
  REVIEWS.push(review);
  return ok(review, 'Review submitted successfully');
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export async function getOrdersByUserApi(userId: string): Promise<ApiResponse<Order[]>> {
  await delay(500);
  return ok(ORDERS.filter((o) => o.userId === userId));
}

export async function getOrderByIdApi(id: string): Promise<ApiResponse<Order>> {
  await delay(400);
  const order = ORDERS.find((o) => o.id === id);
  if (!order) throw new Error(`Order not found: ${id}`);
  return ok(order);
}

export async function cancelOrderApi(orderId: string): Promise<ApiResponse<Order>> {
  await delay(600);
  const idx = ORDERS.findIndex((o) => o.id === orderId);
  if (idx === -1) throw new Error('Order not found');
  if (!canCancelOrder(ORDERS[idx].createdAt)) {
    throw new Error('Order cannot be cancelled after 48 hours');
  }
  ORDERS[idx] = { ...ORDERS[idx], status: 'cancelled', canCancel: false };
  return ok(ORDERS[idx], 'Order cancelled successfully');
}

// ─── Checkout / Payment ───────────────────────────────────────────────────────

export async function validateCouponApi(
  code: string,
  subtotal: number,
): Promise<ApiResponse<{ discount: number; code: string }>> {
  await delay(500);
  const coupons: Record<string, number> = {
    BOOK10: 100,
    SAVE50: 50,
    WELCOME: 75,
    FIRST20: 200,
  };
  const discount = coupons[code.toUpperCase()];
  if (!discount) throw new Error('Invalid or expired coupon code');
  if (subtotal < 200) throw new Error('Minimum order value of ₹200 required');
  return ok({ discount, code: code.toUpperCase() }, `Coupon applied! You save ₹${discount}`);
}

export async function processPaymentApi(
  _method: PaymentMethod,
  amount: number,
  _details: unknown,
): Promise<ApiResponse<{ transactionId: string; status: 'success' }>> {
  await delay(1500); // Simulate payment gateway
  // In mock: always succeed (except if amount is negative)
  if (amount <= 0) throw new Error('Invalid payment amount');
  return ok(
    {
      transactionId: `TXN${Date.now()}`,
      status: 'success' as const,
    },
    'Payment processed successfully',
  );
}

export async function placeOrderApi(payload: {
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
}): Promise<ApiResponse<Order>> {
  await delay(600);
  const order: Order = {
    id: `order-${Date.now()}`,
    userId: payload.userId,
    items: payload.items,
    address: payload.address,
    paymentMethod: payload.paymentMethod,
    transactionId: payload.transactionId,
    subtotal: payload.subtotal,
    tax: payload.tax,
    deliveryCharges: payload.deliveryCharges,
    discount: payload.discount,
    total: payload.total,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    canCancel: true,
    deliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  };
  ORDERS.push(order);
  return ok(order, 'Order placed successfully');
}
