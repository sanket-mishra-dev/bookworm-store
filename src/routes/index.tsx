import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';

import AppLayout from '@/layouts/AppLayout';
import AuthLayout from '@/layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import { ROUTES } from './paths';

// ─── Lazy-loaded pages ────────────────────────────────────────────────────────
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const HomePage = lazy(() => import('@/pages/HomePage'));
const CataloguePage = lazy(() => import('@/pages/CataloguePage'));
const BookDetailPage = lazy(() => import('@/pages/BookDetailPage'));
const CartPage = lazy(() => import('@/pages/CartPage'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'));
const PaymentPage = lazy(() => import('@/pages/PaymentPage'));
const ConfirmationPage = lazy(() => import('@/pages/ConfirmationPage'));
const OrdersPage = lazy(() => import('@/pages/OrdersPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

// ─── Page-level loading fallback ──────────────────────────────────────────────
function PageLoader() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
      }}
    >
      <CircularProgress size={40} />
    </Box>
  );
}

// ─── Route tree ───────────────────────────────────────────────────────────────
export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── Auth routes (unauthenticated shell) ── */}
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        </Route>

        {/* ── Main app routes (with persistent nav/footer) ── */}
        <Route element={<AppLayout />}>
          {/* Public routes */}
          <Route index element={<HomePage />} />
          <Route path={ROUTES.CATALOGUE} element={<CataloguePage />} />
          <Route path={ROUTES.BOOK_DETAIL} element={<BookDetailPage />} />

          {/* Cart is accessible to both authenticated & guest users */}
          <Route
            path={ROUTES.CART}
            element={
              <ProtectedRoute allowGuest>
                <CartPage />
              </ProtectedRoute>
            }
          />

          {/* Checkout requires auth or guest session */}
          <Route
            path={ROUTES.CHECKOUT}
            element={
              <ProtectedRoute allowGuest>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />

          {/* Payment requires auth or guest session */}
          <Route
            path={ROUTES.PAYMENT}
            element={
              <ProtectedRoute allowGuest>
                <PaymentPage />
              </ProtectedRoute>
            }
          />

          {/* Confirmation requires auth or guest session */}
          <Route
            path={ROUTES.CONFIRMATION}
            element={
              <ProtectedRoute allowGuest>
                <ConfirmationPage />
              </ProtectedRoute>
            }
          />

          {/* Orders requires full authentication (no guest) */}
          <Route
            path={ROUTES.ORDERS}
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            }
          />

          {/* Wishlist redirect to catalogue until Step 8 */}
          <Route
            path={ROUTES.WISHLIST}
            element={<Navigate to={ROUTES.CATALOGUE} replace />}
          />
        </Route>

        {/* 404 — catch all */}
        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
