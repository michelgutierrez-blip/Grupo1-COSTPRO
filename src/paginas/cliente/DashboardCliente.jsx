
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { obtenerProductosActivos } from "../../services/productoService";
import { obtenerCategoriasActivas } from "../../services/categoriaService";
import { obtenerPedidosRecientes } from "../../services/pedidoService";
import "../../styles/dashboardCliente.css";

const beneficios = [
  {
    titulo: "Compra fácilmente",
    descripcion: "Encuentra todo en un solo lugar",
    icono: "fa-solid fa-cart-shopping",
    color: "verde",
  },
  {
    titulo: "Sigue tus pedidos",
    descripcion: "Consulta el estado de tus compras",
    icono: "fa-solid fa-truck-fast",
    color: "vinotinto",
  },
  {
    titulo: "Calidad y confianza",
    descripcion: "Conoce nuestros productos",
    icono: "fa-solid fa-shield-halved",
    color: "oliva",
  },
];

const formatearMoneda = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(valor);

// Formatear la fecha del pedido
const formatearFechaPedido = (fecha) => {
  if (!fecha) return "Fecha no disponible";

  const valor = new Date(`${fecha}T00:00:00`);

  return Number.isNaN(valor.getTime())
    ? "Fecha no disponible"
    : valor.toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

// Estados de los pedidos
const estadosPedido = {
  PENDIENTE: "Pendiente",
  APROBADO: "Aprobado",
  RECHAZADO: "Rechazado",
  CANCELADO: "Cancelado",
};

export default function DashboardCliente() {
  const { user } = useAuth();

  // Estados de productos
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Estados de categorías
  const [categorias, setCategorias] = useState([]);
  const [cargandoCategorias, setCargandoCategorias] = useState(true);
  const [errorCategorias, setErrorCategorias] = useState(null);

  // Estados de búsqueda y filtros
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState("todas");

  // Estados de pedidos recientes
  const [pedidos, setPedidos] = useState([]);
  const [cargandoPedidos, setCargandoPedidos] = useState(true);
  const [errorPedidos, setErrorPedidos] = useState(null);

  // Consultar productos activos
  const cargarProductos = async () => {
    try {
      setCargando(true);
      setError(null);

      const datos = await obtenerProductosActivos();

      setProductos(datos);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  // Consultar categorías activas
  const cargarCategorias = async () => {
    try {
      setCargandoCategorias(true);
      setErrorCategorias(null);

      const datos = await obtenerCategoriasActivas();

      setCategorias(datos);
    } catch (error) {
      setErrorCategorias(error.message);
    } finally {
      setCargandoCategorias(false);
    }
  };

  // Consultar pedidos recientes del cliente autenticado
  const cargarPedidos = async () => {
    try {
      setCargandoPedidos(true);
      setErrorPedidos(null);

      const datos = await obtenerPedidosRecientes();

      setPedidos(datos);
    } catch (error) {
      setErrorPedidos(error.message);
    } finally {
      setCargandoPedidos(false);
    }
  };

  // Cargar información al ingresar al dashboard
  useEffect(() => {
    cargarProductos();
    cargarCategorias();
    cargarPedidos();
  }, []);

  // Filtrar productos por búsqueda y categoría
  const productosFiltrados = productos.filter((producto) => {
    const texto = busqueda.trim().toLowerCase();

    const coincideBusqueda =
      (producto.nombre || "").toLowerCase().includes(texto) ||
      (producto.descripcion || "").toLowerCase().includes(texto);

    const coincideCategoria =
      categoriaSeleccionada === "todas" ||
      String(producto.categoriaId) === categoriaSeleccionada;

    return coincideBusqueda && coincideCategoria;
  });

  // Limpiar filtros
  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoriaSeleccionada("todas");
  };

  // Desplazarse al catálogo
  const explorarCatalogo = () => {
    document.getElementById("gc-catalogo")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="gc-dashboard">

      {/* SALUDO */}
      <section className="gc-saludo">
        <div>
          <h2>¡Hola, {user?.nombreCompleto || "Cliente"}!</h2>
          <p>Nos alegra tenerte de nuevo en GestPro.</p>
        </div>

        <span className="gc-saludo-etiqueta">
          <i className="fa-solid fa-store"></i>
          Tu tienda en línea
        </span>
      </section>

      {/* BANNER PRINCIPAL */}
      <section className="gc-banner">
        <div className="gc-banner-texto">
          <span className="gc-banner-etiqueta">
            <i className="fa-solid fa-star"></i>
            CALIDAD Y CONFIANZA
          </span>

          <h1>
            Encuentra lo que necesitas
            <span> en GestPro</span>
          </h1>

          <p>
            Descubre nuestros productos, encuentra lo que buscas
            y realiza tus pedidos de manera fácil y rápida.
          </p>

          <button
            type="button"
            className="gc-btn-explorar"
            onClick={explorarCatalogo}
          >
            Explorar catálogo
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className="gc-banner-decoracion">
          <div className="gc-banner-circulo">
            <i className="fa-solid fa-box-open"></i>
          </div>

          <div className="gc-banner-flotante gc-flotante-uno">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>

          <div className="gc-banner-flotante gc-flotante-dos">
            <i className="fa-solid fa-check"></i>
          </div>

          <div className="gc-banner-flotante gc-flotante-tres">
            <i className="fa-solid fa-star"></i>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="gc-beneficios">
        {beneficios.map((beneficio) => (
          <article
            className="gc-beneficio"
            key={beneficio.titulo}
          >
            <div
              className={`gc-beneficio-icono ${beneficio.color}`}
            >
              <i className={beneficio.icono}></i>
            </div>

            <div>
              <h3>{beneficio.titulo}</h3>
              <p>{beneficio.descripcion}</p>
            </div>
          </article>
        ))}
      </section>

      {/* CATÁLOGO */}
      <section id="gc-catalogo" className="gc-catalogo">

        <div className="gc-seccion-encabezado">
          <div>
            <span className="gc-seccion-etiqueta">
              NUESTRO CATÁLOGO
            </span>

            <h2>Explora nuestros productos</h2>
            <p>Encuentra los productos que necesitas.</p>
          </div>

          <button
            type="button"
            className="gc-btn-ver-todos"
            onClick={limpiarFiltros}
          >
            Ver todos
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        {/* BUSCADOR */}
        <div className="gc-buscador">
          <i className="fa-solid fa-magnifying-glass"></i>

          <input
            type="search"
            placeholder="¿Qué estás buscando?"
            aria-label="Buscar productos"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {busqueda && (
            <button
              type="button"
              onClick={() => setBusqueda("")}
              aria-label="Limpiar búsqueda"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>

        {/* CATEGORÍAS DINÁMICAS */}
        <div className="gc-categorias">

          <button
            type="button"
            className={`gc-categoria ${
              categoriaSeleccionada === "todas" ? "activa" : ""
            }`}
            onClick={() => setCategoriaSeleccionada("todas")}
          >
            <i className="fa-solid fa-border-all"></i>
            Todos
          </button>

          {cargandoCategorias ? (
            <span className="gc-categoria">
              <i className="fa-solid fa-spinner fa-spin"></i>
              Cargando categorías...
            </span>
          ) : errorCategorias ? (
            <button
              type="button"
              className="gc-categoria"
              onClick={cargarCategorias}
              title={errorCategorias}
            >
              <i className="fa-solid fa-rotate-right"></i>
              Reintentar categorías
            </button>
          ) : (
            categorias.map((categoria) => (
              <button
                type="button"
                key={categoria.id}
                className={`gc-categoria ${
                  categoriaSeleccionada === String(categoria.id)
                    ? "activa"
                    : ""
                }`}
                onClick={() =>
                  setCategoriaSeleccionada(String(categoria.id))
                }
              >
                {categoria.nombre}
              </button>
            ))
          )}
        </div>

        {/* ESTADOS DEL CATÁLOGO */}
        {cargando ? (
          <div className="gc-catalogo-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-spinner fa-spin"></i>
            </div>

            <h3>Cargando productos...</h3>
            <p>Estamos consultando nuestro catálogo.</p>
          </div>
        ) : error ? (
          <div className="gc-catalogo-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>

            <h3>No pudimos cargar los productos</h3>
            <p>{error}</p>

            <button
              type="button"
              className="gc-btn-comprar"
              onClick={cargarProductos}
            >
              <i className="fa-solid fa-rotate-right"></i>
              Intentar nuevamente
            </button>
          </div>
        ) : productos.length === 0 ? (
          <div className="gc-catalogo-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-box-open"></i>
            </div>

            <h3>Catálogo en preparación</h3>

            <p>
              Actualmente no tenemos productos activos.
              Vuelve pronto para conocer nuestro catálogo.
            </p>
          </div>
        ) : productosFiltrados.length === 0 ? (
          <div className="gc-catalogo-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>

            <h3>No encontramos productos</h3>
            <p>Intenta buscar con otro nombre o categoría.</p>

            <button
              type="button"
              className="gc-btn-comprar"
              onClick={limpiarFiltros}
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="gc-productos-grid">
            {productosFiltrados.map((producto) => (
              <article
                className="gc-producto"
                key={producto.id}
              >
                <div className="gc-producto-imagen">
                  <i className="fa-solid fa-box"></i>

                  <span
                    className={`gc-producto-stock ${
                      producto.stock > 0
                        ? "disponible"
                        : "agotado"
                    }`}
                  >
                    {producto.stock > 0
                      ? "Disponible"
                      : "Agotado"}
                  </span>
                </div>

                <div className="gc-producto-contenido">
                  <h3>{producto.nombre}</h3>

                  <p>
                    {producto.descripcion || "Producto GestPro"}
                  </p>

                  <span className="gc-producto-unidad">
                    {producto.unidadMedida}
                  </span>

                  <strong className="gc-producto-precio">
                    {formatearMoneda(producto.precioVenta)}
                  </strong>

                  <button
                    type="button"
                    className="gc-btn-agregar"
                    disabled
                  >
                    <i className="fa-solid fa-cart-plus"></i>

                    {producto.stock > 0
                      ? "Agregar al carrito"
                      : "Agotado"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* PEDIDOS RECIENTES */}
      <section className="gc-pedidos">

        <div className="gc-seccion-encabezado">
          <div>
            <span className="gc-seccion-etiqueta">
              TUS COMPRAS
            </span>

            <h2>Mis pedidos recientes</h2>
            <p>Consulta y sigue el estado de tus pedidos.</p>
          </div>

          <button
            type="button"
            className="gc-btn-ver-todos"
            disabled
          >
            Ver mis pedidos
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        {/* ESTADOS DE LOS PEDIDOS */}
        {cargandoPedidos ? (
          <div className="gc-pedidos-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-spinner fa-spin"></i>
            </div>

            <h3>Cargando pedidos...</h3>
            <p>Estamos consultando tus pedidos.</p>
          </div>
        ) : errorPedidos ? (
          <div className="gc-pedidos-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>

            <h3>No pudimos cargar tus pedidos</h3>
            <p>{errorPedidos}</p>

            <button
              type="button"
              className="gc-btn-comprar"
              onClick={cargarPedidos}
            >
              <i className="fa-solid fa-rotate-right"></i>
              Intentar nuevamente
            </button>
          </div>
        ) : pedidos.length === 0 ? (
          <div className="gc-pedidos-vacio">
            <div className="gc-vacio-icono">
              <i className="fa-solid fa-bag-shopping"></i>
            </div>

            <h3>Tus pedidos en un solo lugar</h3>

            <p>
              Todavía no tienes pedidos registrados.
              Aquí podrás consultar tus próximas compras.
            </p>

            <button
              type="button"
              className="gc-btn-comprar"
              onClick={explorarCatalogo}
            >
              <i className="fa-solid fa-store"></i>
              Explorar productos
            </button>
          </div>
        ) : (
          <div className="gc-pedidos-lista">
            {pedidos.map((pedido) => {

              const cantidadProductos = Array.isArray(pedido.detalles)
                ? pedido.detalles.length
                : null;

              return (
                <article
                  className="gc-pedido-item"
                  key={pedido.id}
                >
                  <div className="gc-pedido-icono">
                    <i className="fa-solid fa-bag-shopping"></i>
                  </div>

                  <div className="gc-pedido-datos">
                    <h3>Pedido #{pedido.id}</h3>

                    <p>
                      {formatearFechaPedido(pedido.fechaPedido)}

                      {cantidadProductos !== null &&
                        ` · ${cantidadProductos} ${
                          cantidadProductos === 1
                            ? "producto"
                            : "productos"
                        }`}
                    </p>
                  </div>

                  <span
                    className={`gc-pedido-estado ${String(
                      pedido.estado || ""
                    ).toLowerCase()}`}
                  >
                    {estadosPedido[pedido.estado] ||
                      pedido.estado ||
                      "Sin estado"}
                  </span>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
