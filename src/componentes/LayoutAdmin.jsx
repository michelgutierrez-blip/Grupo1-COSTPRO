
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../styles/layoutAdmin.css";

const titulosPaginas = {
  "/admin": "Resumen general",
  "/admin/insumos": "Gestión de insumos",
  "/admin/ingresos": "Ingreso de insumos",
  "/admin/proveedores": "Gestión de proveedores",
  "/admin/productos": "Gestión de productos",
  "/admin/categorias": "Categorías",
  "/admin/recetas": "Gestión de recetas",
  "/admin/produccion": "Control de producción",
  "/admin/pedidos": "Gestión de pedidos",
  "/admin/ventas": "Gestión de ventas",
  "/admin/trabajadores": "Gestión de trabajadores",
  "/admin/clientes": "Gestión de clientes",
  "/admin/reportes": "Reportes"
};

export default function LayoutAdmin() {

  const [sidebarAbierto, setSidebarAbierto] = useState(
    () => window.innerWidth > 768
  );

  const location = useLocation();

  const titulo =
    titulosPaginas[location.pathname] || "Administración";

  const toggleSidebar = () => {
    setSidebarAbierto((estadoAnterior) => !estadoAnterior);
  };

  return (
    <div className="gp-layout-admin">

      <Sidebar abierto={sidebarAbierto} />

      <div className="gp-layout-principal">

        <Navbar
          titulo={titulo}
          toggleSidebar={toggleSidebar}
        />

        <main className="gp-contenido-admin">

          <Outlet />

        </main>

        <footer className="gp-footer-admin">
          <p>
            © {new Date().getFullYear()} GestPro |
            Sistema de gestión de producción
          </p>
        </footer>

      </div>

    </div>
  );
}
