
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ roles = [] }) {
  const { isAuthenticated, tieneRol } = useAuth();

  // Verificar si inició sesión
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Verificar si tiene los permisos necesarios
  if (roles.length > 0 && !roles.some(tieneRol)) {
    return <Navigate to="/sin-permiso" replace />;
  }

  return <Outlet />;
}