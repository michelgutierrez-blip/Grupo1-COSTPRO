
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Swal from "sweetalert2";
import "../styles/sidebar.css";

const gruposMenu = [
  {
    titulo: "GENERAL",
    opciones: [
      {
        nombre: "Resumen general",
        ruta: "/admin",
        icono: "fa-solid fa-chart-pie"
      }
    ]
  },
  {
    titulo: "INVENTARIO",
    opciones: [
      {
        nombre: "Insumos",
        ruta: "/admin/insumos",
        icono: "fa-solid fa-boxes-stacked"
      },
      {
        nombre: "Ingreso de insumos",
        ruta: "/admin/ingresos",
        icono: "fa-solid fa-box-open"
      },
      {
        nombre: "Proveedores",
        ruta: "/admin/proveedores",
        icono: "fa-solid fa-truck"
      },
      {
        nombre: "Productos",
        ruta: "/admin/productos",
        icono: "fa-solid fa-box"
      },
      {
        nombre: "Categorías",
        ruta: "/admin/categorias",
        icono: "fa-solid fa-tags"
      },
      {
        nombre: "Recetas",
        ruta: "/admin/recetas",
        icono: "fa-solid fa-clipboard-list"
      }
    ]
  },
  {
    titulo: "OPERACIONES",
    opciones: [
      {
        nombre: "Producción",
        ruta: "/admin/produccion",
        icono: "fa-solid fa-industry"
      },
      {
        nombre: "Pedidos",
        ruta: "/admin/pedidos",
        icono: "fa-solid fa-bag-shopping"
      },
      {
        nombre: "Ventas",
        ruta: "/admin/ventas",
        icono: "fa-solid fa-cart-shopping"
      }
    ]
  },
  {
    titulo: "ADMINISTRACIÓN",
    opciones: [
      {
        nombre: "Trabajadores",
        ruta: "/admin/trabajadores",
        icono: "fa-solid fa-users"
      },
      {
        nombre: "Clientes",
        ruta: "/admin/clientes",
        icono: "fa-solid fa-address-book"
      },
      {
        nombre: "Reportes",
        ruta: "/admin/reportes",
        icono: "fa-solid fa-chart-column"
      }
    ]
  }
];

export default function Sidebar({ abierto = true }) {

  const { logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {

    const resultado = await Swal.fire({
      title: "¿Cerrar sesión?",
      text: "¿Estás seguro de que deseas salir de GestPro?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#7b0016",
      cancelButtonColor: "#0c5048"
    });

    if (resultado.isConfirmed) {
      logout();
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside
      className={`gp-sidebar ${abierto ? "" : "gp-sidebar-cerrado"}`}
    >

      <div className="gp-sidebar-logo">

        <div className="gp-logo-icono">
          <i className="fa-solid fa-cubes"></i>
        </div>

        <div className="gp-logo-texto">
          <h1>GestPro</h1>
          <p>Gestión de producción</p>
        </div>

      </div>

      <nav className="gp-sidebar-menu">

        {gruposMenu.map((grupo) => (

          <div
            className="gp-menu-grupo"
            key={grupo.titulo}
          >

            <span className="gp-menu-titulo">
              {grupo.titulo}
            </span>

            {grupo.opciones.map((opcion) => (

              <NavLink
                key={opcion.ruta}
                to={opcion.ruta}
                end={opcion.ruta === "/admin"}
                title={opcion.nombre}
                className={({ isActive }) =>
                  `gp-menu-link ${isActive ? "activo" : ""}`
                }
              >

                <i className={opcion.icono}></i>

                <span>{opcion.nombre}</span>

              </NavLink>

            ))}

          </div>

        ))}

      </nav>

      <div className="gp-sidebar-footer">

        <button
          className="gp-btn-salir"
          onClick={cerrarSesion}
          title="Cerrar sesión"
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>Cerrar sesión</span>
        </button>

      </div>

    </aside>
  );
}
