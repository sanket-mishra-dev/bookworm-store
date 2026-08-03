import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import AppRoutes from '@/routes';

const BASE = import.meta.env.BASE_URL;

// ─── Scroll to top on every route change ─────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

// ─── Root application component ───────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter basename={BASE}>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}
