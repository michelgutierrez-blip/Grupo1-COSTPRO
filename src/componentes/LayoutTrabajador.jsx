
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import SidebarTrabajador from "./SidebarTrabajador";
import "../styles/layoutAdmin.css";

// Títulos de las páginas del trabajador
const titulosPaginas = {
  "/trabajador": "Mi espacio de trabajo",
  "/trabajador/jornada": "Mi jornada laboral",
  "/trabajador/horas": "Mis horas trabajadas",
  "/trabajador/pedidos": "Gestión de pedidos",
  "/trabajador/produccion": "Control de producción",
  "/trabajador/perfil": "Mi perfil",
};

export default function LayoutTrabajador() {

  // Estado de la barra lateral
  const [sidebarAbierto, setSidebarAbierto] = useState(
    () => window.innerWidth > 768
  );

  // Obtener la ruta actual
  const location = useLocation();

  // Obtener el título correspondiente
  const titulo =
    titulosPaginas[location.pathname] ||
    "Mi espacio de trabajo";

  // Abrir o cerrar la barra lateral
  const toggleSidebar = () => {
    setSidebarAbierto(
      (estadoAnterior) => !estadoAnterior
    );
  };

  return (
    <div className="gp-layout-admin">

      {/* BARRA LATERAL DEL TRABAJADOR */}
      <SidebarTrabajador
        abierto={sidebarAbierto}
      />

      {/* CONTENIDO PRINCIPAL */}
      <div className="gp-layout-principal">

        {/* BARRA DE NAVEGACIÓN SUPERIOR */}
        <Navbar
          titulo={titulo}
          toggleSidebar={toggleSidebar}
        />

        {/* CONTENIDO DE CADA PÁGINA */}
        <main className="gp-contenido-admin">

          <Outlet />

        </main>

        {/* PIE DE PÁGINA */}
        <footer className="gp-footer-admin">

          <p>
            © {new Date().getFullYear()} GestPro |
            Mi espacio laboral
          </p>

        </footer>

      </div>

    </div>
  );
}
