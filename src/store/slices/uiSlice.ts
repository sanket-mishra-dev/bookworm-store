import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  snackbar: {
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info' | 'warning';
  };
  mobileNavOpen: boolean;
  searchOpen: boolean;
}

const initialState: UIState = {
  snackbar: {
    open: false,
    message: '',
    severity: 'info',
  },
  mobileNavOpen: false,
  searchOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showSnackbar(
      state,
      action: PayloadAction<{
        message: string;
        severity?: 'success' | 'error' | 'info' | 'warning';
      }>,
    ) {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity ?? 'info',
      };
    },
    closeSnackbar(state) {
      state.snackbar.open = false;
    },
    setMobileNavOpen(state, action: PayloadAction<boolean>) {
      state.mobileNavOpen = action.payload;
    },
    setSearchOpen(state, action: PayloadAction<boolean>) {
      state.searchOpen = action.payload;
    },
  },
});

export const { showSnackbar, closeSnackbar, setMobileNavOpen, setSearchOpen } = uiSlice.actions;
export default uiSlice.reducer;
