import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CartState, CartItem, Book, BookFormat } from '@/types';

const CART_STORAGE_KEY = 'bw_cart';

function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

const initialState: CartState = {
  items: loadCart(),
  couponCode: null,
  couponDiscount: 0,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ book: Book; format?: BookFormat; quantity?: number }>,
    ) {
      const { book, format = book.format, quantity = 1 } = action.payload;
      const existing = state.items.find(
        (i) => i.bookId === book.id && i.format === format,
      );
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ bookId: book.id, book, quantity, format });
      }
      saveCart(state.items);
    },

    removeFromCart(state, action: PayloadAction<{ bookId: string; format: BookFormat }>) {
      state.items = state.items.filter(
        (i) => !(i.bookId === action.payload.bookId && i.format === action.payload.format),
      );
      saveCart(state.items);
    },

    updateQuantity(
      state,
      action: PayloadAction<{ bookId: string; format: BookFormat; quantity: number }>,
    ) {
      const { bookId, format, quantity } = action.payload;
      const item = state.items.find((i) => i.bookId === bookId && i.format === format);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (i) => !(i.bookId === bookId && i.format === format),
          );
        } else {
          item.quantity = quantity;
        }
        saveCart(state.items);
      }
    },

    clearCart(state) {
      state.items = [];
      state.couponCode = null;
      state.couponDiscount = 0;
      localStorage.removeItem(CART_STORAGE_KEY);
    },

    applyCoupon(state, action: PayloadAction<{ code: string; discount: number }>) {
      state.couponCode = action.payload.code;
      state.couponDiscount = action.payload.discount;
    },

    removeCoupon(state) {
      state.couponCode = null;
      state.couponDiscount = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyCoupon,
  removeCoupon,
} = cartSlice.actions;

export default cartSlice.reducer;
