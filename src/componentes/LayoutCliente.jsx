
import { Outlet, Link } from "react-router-dom";
import NavbarCliente from "./NavbarCliente";
import "../styles/layoutCliente.css";

export default function LayoutCliente() {

  const anioActual = new Date().getFullYear();

  return (

    <div className="gc-layout">

      {/* Barra de navegación */}

      <NavbarCliente />

      {/* Contenido principal */}

      <main className="gc-contenido">

        <Outlet />

      </main>

      {/* Pie de página */}

      <footer className="gc-footer">

        <div className="gc-footer-contenido">

          {/* Información de GestPro */}

          <div className="gc-footer-marca">

            <div className="gc-footer-logo">

              <i className="fa-solid fa-cubes"></i>

              <h2>GestPro</h2>

            </div>

            <p>
              Calidad y confianza en cada producto.
              Encuentra lo que necesitas y realiza
              tus pedidos de manera fácil y segura.
            </p>

          </div>

          {/* Enlaces de navegación */}

          <div className="gc-footer-seccion">

            <h3>Explora</h3>

            <Link to="/cliente">
              Inicio
            </Link>

            <Link to="/cliente/productos">
              Nuestros productos
            </Link>

            <Link to="/cliente/pedidos">
              Mis pedidos
            </Link>

          </div>

          {/* Enlaces de cuenta */}

          <div className="gc-footer-seccion">

            <h3>Mi cuenta</h3>

            <Link to="/cliente/perfil">
              Mi perfil
            </Link>

            <Link to="/cliente/carrito">
              Mi carrito
            </Link>

          </div>

          {/* Beneficios */}

          <div className="gc-footer-seccion">

            <h3>Compra con confianza</h3>

            <span>
              <i className="fa-solid fa-shield-halved"></i>
              Cuenta protegida
            </span>

            <span>
              <i className="fa-solid fa-box"></i>
              Gestión de pedidos
            </span>

            <span>
              <i className="fa-solid fa-cart-shopping"></i>
              Compra fácilmente
            </span>

          </div>

        </div>

        {/* Derechos reservados */}

        <div className="gc-footer-inferior">

          <p>
            © {anioActual} GestPro |
            Todos los derechos reservados.
          </p>

          <span>
            Diseñado para ti
            <i className="fa-solid fa-heart"></i>
          </span>

        </div>

      </footer>

    </div>

  );
}
