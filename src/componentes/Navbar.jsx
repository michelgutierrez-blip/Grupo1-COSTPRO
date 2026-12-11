
import { useAuth } from "../hooks/useAuth";
import "../styles/navbar.css";

export default function Navbar({
  titulo = "Resumen general",
  toggleSidebar
}) {

  const { user, tieneRol } = useAuth();

  const nombre = user?.nombreCompleto || "Usuario";

  const inicial = nombre.charAt(0).toUpperCase();

  const rol = tieneRol("ROLE_ADMIN")
    ? "Administrador"
    : tieneRol("ROLE_TRABAJADOR")
    ? "Trabajador"
    : "Cliente";

  return (
    <header className="gp-navbar">

      <div className="gp-navbar-izquierda">

        <button
          className="gp-btn-menu"
          onClick={toggleSidebar}
          aria-label="Abrir o cerrar menú"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <div className="gp-navbar-titulo">
          <h2>{titulo}</h2>
          <p>GestPro / {titulo}</p>
        </div>

      </div>

      <div className="gp-navbar-derecha">

        <button
          className="gp-notificaciones"
          aria-label="Notificaciones"
          disabled
        >
          <i className="fa-regular fa-bell"></i>
        </button>

        <div className="gp-navbar-separador"></div>

        <div className="gp-perfil">

          <div className="gp-avatar">
            {inicial}
          </div>

          <div className="gp-perfil-info">
            <span className="gp-perfil-nombre">
              {nombre}
            </span>

            <span className="gp-perfil-rol">
              {rol}
            </span>
          </div>

        </div>

      </div>

    </header>
  );
}
