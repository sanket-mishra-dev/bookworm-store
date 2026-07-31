import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { PaymentState, PaymentMethod } from '@/types';
import { processPaymentApi, placeOrderApi } from '@/services/mockApi';
import type { CartItem, Address } from '@/types';

interface ProcessPaymentArgs {
  method: PaymentMethod;
  amount: number;
  details: unknown;
  orderPayload: {
    userId: string;
    items: CartItem[];
    address: Address;
    subtotal: number;
    tax: number;
    deliveryCharges: number;
    discount: number;
    total: number;
  };
}

const initialState: PaymentState = {
  method: 'credit_card',
  status: 'idle',
  transactionId: null,
  amount: 0,
  loading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const processPaymentThunk = createAsyncThunk(
  'payment/process',
  async (args: ProcessPaymentArgs) => {
    const payRes = await processPaymentApi(args.method, args.amount, args.details);
    const orderRes = await placeOrderApi({
      ...args.orderPayload,
      paymentMethod: args.method,
      transactionId: payRes.data.transactionId,
    });
    return { transactionId: payRes.data.transactionId, order: orderRes.data };
  },
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setPaymentMethod(state, action: PayloadAction<PaymentMethod>) {
      state.method = action.payload;
    },
    setPaymentAmount(state, action: PayloadAction<number>) {
      state.amount = action.payload;
    },
    resetPayment(state) {
      state.status = 'idle';
      state.transactionId = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(processPaymentThunk.pending, (state) => {
        state.loading = true;
        state.status = 'processing';
        state.error = null;
      })
      .addCase(processPaymentThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.status = 'success';
        state.transactionId = action.payload.transactionId;
      })
      .addCase(processPaymentThunk.rejected, (state, action) => {
        state.loading = false;
        state.status = 'failed';
        state.error = action.error.message ?? 'Payment failed';
      });
  },
});

export const { setPaymentMethod, setPaymentAmount, resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
