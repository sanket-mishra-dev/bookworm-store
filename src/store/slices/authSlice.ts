import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from '@/types';
import { loginApi, loginAsGuestApi, logoutApi } from '@/services/mockApi';

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }) => {
    const res = await loginApi(email, password);
    localStorage.setItem('bw_token', res.data.token);
    localStorage.setItem('bw_user', JSON.stringify(res.data.user));
    localStorage.removeItem('bw_guest');
    return res.data;
  },
);

export const loginAsGuestThunk = createAsyncThunk('auth/loginAsGuest', async () => {
  const res = await loginAsGuestApi();
  localStorage.setItem('bw_guest', 'true');
  localStorage.setItem('bw_token', res.data.token);
  localStorage.setItem('bw_user', JSON.stringify(res.data.user));
  return res.data;
});

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await logoutApi();
  localStorage.removeItem('bw_token');
  localStorage.removeItem('bw_user');
  localStorage.removeItem('bw_guest');
});

// ─── Rehydrate from localStorage ─────────────────────────────────────────────

function rehydrate(): Pick<AuthState, 'user' | 'token' | 'isAuthenticated' | 'isGuest'> {
  try {
    const token = localStorage.getItem('bw_token');
    const userStr = localStorage.getItem('bw_user');
    const isGuest = localStorage.getItem('bw_guest') === 'true';
    if (token && userStr) {
      const user: User = JSON.parse(userStr);
      return { token, user, isAuthenticated: true, isGuest };
    }
  } catch {
    // ignore parse errors
  }
  return { token: null, user: null, isAuthenticated: false, isGuest: false };
}

// ─── Initial state ─────────────────────────────────────────────────────────

const initialState: AuthState = {
  ...rehydrate(),
  loading: false,
  error: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem('bw_user', JSON.stringify(state.user));
      }
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.isGuest = false;
        state.error = null;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Login failed';
      });

    // Guest login
    builder
      .addCase(loginAsGuestThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsGuestThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.isGuest = true;
        state.error = null;
      })
      .addCase(loginAsGuestThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Guest login failed';
      });

    // Logout
    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isGuest = false;
      state.loading = false;
      state.error = null;
    });
  },
});

export const { clearError, updateUser } = authSlice.actions;
export default authSlice.reducer;
