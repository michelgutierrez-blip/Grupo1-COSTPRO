
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function SinPermiso() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const volverLogin = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <h1>403 - Acceso denegado</h1>

      <p>
        No tienes permisos para acceder a esta página.
      </p>

      <button onClick={volverLogin}>
        Volver al inicio de sesión
      </button>
    </div>
  );
}
