
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../hooks/useAuth";
import "../styles/sidebarTrabajador.css";

// Opciones del menú del trabajador
const opcionesMenu = [
  {
    nombre: "Inicio",
    ruta: "/trabajador",
    icono: "fa-solid fa-house",
    end: true,
  },
  {
    nombre: "Mi jornada",
    ruta: "/trabajador/jornada",
    icono: "fa-solid fa-calendar-days",
  },
  {
    nombre: "Mis horas",
    ruta: "/trabajador/horas",
    icono: "fa-solid fa-clock",
  },
  {
    nombre: "Pedidos",
    ruta: "/trabajador/pedidos",
    icono: "fa-solid fa-clipboard-list",
  },
  {
    nombre: "Producción",
    ruta: "/trabajador/produccion",
    icono: "fa-solid fa-industry",
  },
  {
    nombre: "Mi perfil",
    ruta: "/trabajador/perfil",
    icono: "fa-solid fa-user",
  },
];

export default function SidebarTrabajador({ abierto }) {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Confirmar cierre de sesión
  const cerrarSesion = async () => {

    const resultado = await Swal.fire({
      title: "¿Cerrar sesión?",
      text: "¿Deseas salir de tu espacio de trabajo?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#7b0016",
      cancelButtonColor: "#0c5048",
    });

    if (resultado.isConfirmed) {
      logout();
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside
      className={`gt-sidebar ${
        !abierto ? "gt-sidebar-cerrado" : ""
      }`}
    >

      {/* LOGO */}
      <div className="gt-sidebar-logo">

        <div className="gt-logo-icono">
          <i className="fa-solid fa-cubes"></i>
        </div>

        <div className="gt-logo-texto">
          <h1>GestPro</h1>
          <p>Espacio de trabajo</p>
        </div>

      </div>

      {/* PERFIL DEL TRABAJADOR */}
      <div className="gt-sidebar-perfil">

        <div className="gt-perfil-avatar">
          <i className="fa-solid fa-user"></i>
        </div>

        <div className="gt-perfil-datos">

          <h3>
            {user?.nombreCompleto || "Trabajador"}
          </h3>

          <span>
            <i className="fa-solid fa-id-badge"></i>
            Trabajador
          </span>

        </div>

      </div>

      {/* MENÚ DE NAVEGACIÓN */}
      <nav className="gt-sidebar-menu">

        <span className="gt-menu-titulo">
          MI ESPACIO LABORAL
        </span>

        {opcionesMenu.map((opcion) => (

          <NavLink
            key={opcion.ruta}
            to={opcion.ruta}
            end={opcion.end}
            title={opcion.nombre}
            className={({ isActive }) =>
              `gt-menu-link ${isActive ? "activo" : ""}`
            }
          >

            <i className={opcion.icono}></i>

            <span>{opcion.nombre}</span>

          </NavLink>

        ))}

      </nav>

      {/* PIE DE LA BARRA LATERAL */}
      <div className="gt-sidebar-footer">

        <button
          type="button"
          className="gt-btn-cerrar-sesion"
          onClick={cerrarSesion}
          title="Cerrar sesión"
        >

          <i className="fa-solid fa-right-from-bracket"></i>

          <span>Cerrar sesión</span>

        </button>

        <p>GestPro · Espacio laboral</p>

      </div>

    </aside>
  );
}
