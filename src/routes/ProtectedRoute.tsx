import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from './paths';
import { useAppSelector } from '@/store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowGuest?: boolean;
}

export default function ProtectedRoute({ children, allowGuest = false }: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, isGuest } = useAppSelector((s) => s.auth);

  const canAccess = isAuthenticated && (!isGuest || allowGuest);

  if (!canAccess) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
