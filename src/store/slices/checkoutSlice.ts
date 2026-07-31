import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { CheckoutState, Address, DeliveryOption } from '@/types';
import { validateCouponApi } from '@/services/mockApi';

const initialState: CheckoutState = {
  address: null,
  useSavedAddress: false,
  couponCode: '',
  couponDiscount: 0,
  giftPointsRedeemed: 0,
  deliveryOption: 'standard',
  loading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const validateCouponThunk = createAsyncThunk(
  'checkout/validateCoupon',
  async ({ code, subtotal }: { code: string; subtotal: number }) => {
    const res = await validateCouponApi(code, subtotal);
    return res.data;
  },
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setAddress(state, action: PayloadAction<Address>) {
      state.address = action.payload;
    },
    setUseSavedAddress(state, action: PayloadAction<boolean>) {
      state.useSavedAddress = action.payload;
    },
    setDeliveryOption(state, action: PayloadAction<DeliveryOption>) {
      state.deliveryOption = action.payload;
    },
    redeemGiftPoints(state, action: PayloadAction<number>) {
      state.giftPointsRedeemed = action.payload;
    },
    removeCoupon(state) {
      state.couponCode = '';
      state.couponDiscount = 0;
    },
    resetCheckout(state) {
      state.address = null;
      state.useSavedAddress = false;
      state.couponCode = '';
      state.couponDiscount = 0;
      state.giftPointsRedeemed = 0;
      state.deliveryOption = 'standard';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(validateCouponThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(validateCouponThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.couponCode = action.payload.code;
        state.couponDiscount = action.payload.discount;
      })
      .addCase(validateCouponThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Invalid coupon';
      });
  },
});

export const {
  setAddress,
  setUseSavedAddress,
  setDeliveryOption,
  redeemGiftPoints,
  removeCoupon,
  resetCheckout,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
