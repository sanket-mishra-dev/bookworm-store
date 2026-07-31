// Route path constants — single source of truth
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  CATALOGUE: '/catalogue',
  BOOK_DETAIL: '/books/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  PAYMENT: '/payment',
  CONFIRMATION: '/confirmation',
  ORDERS: '/orders',
  WISHLIST: '/wishlist',
  NOT_FOUND: '*',
} as const;

// Helper to build typed paths
export const buildRoute = {
  bookDetail: (id: string) => `/books/${id}`,
  catalogue: (categorySlug?: string) =>
    categorySlug ? `/catalogue?category=${categorySlug}` : '/catalogue',
};
