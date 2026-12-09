import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function ProtectedRoute() {
  const { usuario, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p>Verificando sesión...</p>;
  if (!usuario) return <Navigate to="/login" replace state={{ from: location }} />;

  return <Outlet />;
}