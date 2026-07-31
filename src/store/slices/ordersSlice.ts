import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Order } from '@/types';
import { getOrdersByUserApi, cancelOrderApi } from '@/services/mockApi';

interface OrdersState {
  orders: Order[];
  currentOrder: Order | null;
  loading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchOrdersThunk = createAsyncThunk(
  'orders/fetchAll',
  async (userId: string) => {
    const res = await getOrdersByUserApi(userId);
    return res.data;
  },
);

export const cancelOrderThunk = createAsyncThunk(
  'orders/cancel',
  async (orderId: string) => {
    const res = await cancelOrderApi(orderId);
    return res.data;
  },
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setCurrentOrder(state, action) {
      state.currentOrder = action.payload;
    },
    clearOrders(state) {
      state.orders = [];
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrdersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrdersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load orders';
      });

    builder
      .addCase(cancelOrderThunk.fulfilled, (state, action) => {
        const idx = state.orders.findIndex((o) => o.id === action.payload.id);
        if (idx !== -1) state.orders[idx] = action.payload;
      });
  },
});

export const { setCurrentOrder, clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
