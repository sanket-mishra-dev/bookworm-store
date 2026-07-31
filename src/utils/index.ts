import dayjs from 'dayjs';

/**
 * Format price in Indian Rupees
 */
export const formatPrice = (amount: number): string => `₹${amount.toLocaleString('en-IN')}`;

/**
 * Format a date string to readable format
 */
export const formatDate = (dateString: string): string =>
  dayjs(dateString).format('ddd, DD MMM');

/**
 * Calculate delivery date (n business days from now)
 */
export const getDeliveryDate = (daysFromNow = 4): string =>
  dayjs().add(daysFromNow, 'day').format('ddd, DD MMM');

/**
 * Truncate text to given length
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

/**
 * Generate a slug from a string
 */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Calculate cart totals
 */
export const calculateCartTotals = (
  subtotal: number,
  couponDiscount = 0,
  giftPoints = 0,
) => {
  const TAX_RATE = 0.12;
  const FREE_DELIVERY_THRESHOLD = 500;

  const tax = Math.round(subtotal * TAX_RATE);
  const deliveryCharges = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 50;
  const discount = couponDiscount + Math.min(giftPoints, subtotal * 0.1);
  const total = Math.max(0, subtotal + tax + deliveryCharges - discount);

  return { subtotal, tax, deliveryCharges, discount, total };
};

/**
 * Mask card number for display
 */
export const maskCardNumber = (cardNumber: string): string => {
  const cleaned = cardNumber.replace(/\D/g, '');
  const last4 = cleaned.slice(-4);
  return `**** **** **** ${last4}`;
};

/**
 * Format card number with dashes
 */
export const formatCardNumber = (value: string): string => {
  const cleaned = value.replace(/\D/g, '').slice(0, 16);
  return cleaned.replace(/(.{4})/g, '$1-').replace(/-$/, '');
};

/**
 * Debounce utility
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number,
): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Get discount percentage
 */
export const getDiscountPercent = (original: number, sale: number): number =>
  Math.round(((original - sale) / original) * 100);

/**
 * Check if order can be cancelled (within 48 hours)
 */
export const canCancelOrder = (orderCreatedAt: string): boolean => {
  const hoursSinceOrder = dayjs().diff(dayjs(orderCreatedAt), 'hour');
  return hoursSinceOrder <= 48;
};
