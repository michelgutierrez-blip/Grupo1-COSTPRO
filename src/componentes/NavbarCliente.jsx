
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../hooks/useAuth";
import "../styles/navbarCliente.css";

export default function NavbarCliente() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [menuPerfil, setMenuPerfil] = useState(false);
  const [menuMovil, setMenuMovil] = useState(false);

  // Opciones de navegación
  const opciones = [
    {
      nombre: "Inicio",
      ruta: "/cliente",
      icono: "fa-solid fa-house"
    },
    {
      nombre: "Productos",
      ruta: "/cliente/productos",
      icono: "fa-solid fa-box"
    },
    {
      nombre: "Mis pedidos",
      ruta: "/cliente/pedidos",
      icono: "fa-solid fa-bag-shopping"
    }
  ];

  // Cerrar sesión
  const cerrarSesion = async () => {

    const resultado = await Swal.fire({
      title: "¿Cerrar sesión?",
      text: "Esperamos verte pronto en GestPro.",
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

    <header className="gc-navbar">

      <div className="gc-navbar-contenido">

        {/* Logo */}

        <NavLink
          to="/cliente"
          className="gc-logo"
        >

          <div className="gc-logo-icono">
            <i className="fa-solid fa-cubes"></i>
          </div>

          <div className="gc-logo-texto">
            <h1>GestPro</h1>
            <span>Tu tienda en línea</span>
          </div>

        </NavLink>

        {/* Menú de navegación */}

        <nav
          className={`gc-navegacion ${
            menuMovil ? "gc-menu-abierto" : ""
          }`}
        >

          {opciones.map((opcion) => (

            <NavLink
              key={opcion.ruta}
              to={opcion.ruta}
              end={opcion.ruta === "/cliente"}
              className={({ isActive }) =>
                `gc-nav-link ${isActive ? "activo" : ""}`
              }
              onClick={() => setMenuMovil(false)}
            >

              <i className={opcion.icono}></i>

              <span>{opcion.nombre}</span>

            </NavLink>

          ))}

        </nav>

        {/* Acciones del cliente */}

        <div className="gc-navbar-acciones">

          {/* Carrito */}

          <button
            type="button"
            className="gc-btn-carrito"
            title="Mi carrito"
            aria-label="Mi carrito"
            onClick={() => navigate("/cliente/carrito")}
          >

            <i className="fa-solid fa-cart-shopping"></i>

          </button>

          {/* Perfil */}

          <div className="gc-perfil">

            <button
              type="button"
              className="gc-btn-perfil"
              aria-expanded={menuPerfil}
              onClick={() => setMenuPerfil(!menuPerfil)}
            >

              <div className="gc-avatar">

                <i className="fa-solid fa-user"></i>

              </div>

              <div className="gc-perfil-texto">

                <strong>
                  {user?.nombreCompleto || "Cliente"}
                </strong>

                <span>Mi cuenta</span>

              </div>

              <i className="fa-solid fa-chevron-down"></i>

            </button>

            {/* Menú desplegable */}

            {menuPerfil && (

              <div className="gc-perfil-menu">

                <div className="gc-perfil-info">

                  <strong>
                    {user?.nombreCompleto || "Cliente"}
                  </strong>

                  <small>{user?.user}</small>

                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuPerfil(false);
                    navigate("/cliente/perfil");
                  }}
                >

                  <i className="fa-solid fa-user"></i>

                  Mi perfil

                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuPerfil(false);
                    navigate("/cliente/pedidos");
                  }}
                >

                  <i className="fa-solid fa-bag-shopping"></i>

                  Mis pedidos

                </button>

                <button
                  type="button"
                  className="gc-cerrar-sesion"
                  onClick={cerrarSesion}
                >

                  <i className="fa-solid fa-right-from-bracket"></i>

                  Cerrar sesión

                </button>

              </div>

            )}

          </div>

          {/* Menú para celulares */}

          <button
            type="button"
            className="gc-btn-menu"
            aria-label="Abrir o cerrar menú"
            aria-expanded={menuMovil}
            onClick={() => setMenuMovil(!menuMovil)}
          >

            <i
              className={
                menuMovil
                  ? "fa-solid fa-xmark"
                  : "fa-solid fa-bars"
              }
            ></i>

          </button>

        </div>

      </div>

    </header>

  );
}
