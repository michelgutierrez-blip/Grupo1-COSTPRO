
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { contarProductosActivos } from "../../services/productoService";
import {
  contarInsumosActivos,
  obtenerInsumosStockBajo
} from "../../services/insumoService";
import { calcularVentasDelMes } from "../../services/ventaService";
import "../../styles/dashboardAdmin.css";

const indicadores = [
  {
    titulo: "Productos activos",
    valor: "—",
    icono: "fa-solid fa-box",
    color: "verde"
  },
  {
    titulo: "Insumos activos",
    valor: "—",
    icono: "fa-solid fa-boxes-stacked",
    color: "turquesa"
  },
  {
    titulo: "Ventas del mes",
    valor: "—",
    icono: "fa-solid fa-cart-shopping",
    color: "vinotinto"
  },
  {
    titulo: "Producción del mes",
    valor: "—",
    icono: "fa-solid fa-industry",
    color: "oliva"
  }
];

const accesos = [
  {
    nombre: "Insumos",
    icono: "fa-solid fa-boxes-stacked",
    color: "verde"
  },
  {
    nombre: "Proveedores",
    icono: "fa-solid fa-truck",
    color: "oliva"
  },
  {
    nombre: "Productos",
    icono: "fa-solid fa-box",
    color: "turquesa"
  },
  {
    nombre: "Ventas",
    icono: "fa-solid fa-cart-shopping",
    color: "vinotinto"
  }
];

// Formatear valores en pesos colombianos
const formatearMoneda = (valor) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(valor);
};

export default function DashboardAdmin() {

  const { user } = useAuth();

  // Estados de productos
  const [productosActivos, setProductosActivos] = useState(null);
  const [errorProductos, setErrorProductos] = useState(false);

  // Estados de insumos
  const [insumosActivos, setInsumosActivos] = useState(null);
  const [errorInsumos, setErrorInsumos] = useState(false);

  // Estados de ventas
  const [ventasMes, setVentasMes] = useState(null);
  const [errorVentas, setErrorVentas] = useState(false);

  // Estados de alertas
  const [alertas, setAlertas] = useState([]);
  const [cargandoAlertas, setCargandoAlertas] = useState(true);
  const [errorAlertas, setErrorAlertas] = useState(false);

  // Consultar productos activos
  useEffect(() => {

    const cargarProductos = async () => {
      try {
        const cantidad = await contarProductosActivos();
        setProductosActivos(cantidad);
        setErrorProductos(false);
      } catch (error) {
        console.error("Error al cargar productos:", error);
        setErrorProductos(true);
      }
    };

    cargarProductos();

  }, []);

  // Consultar insumos activos
  useEffect(() => {

    const cargarInsumos = async () => {
      try {
        const cantidad = await contarInsumosActivos();
        setInsumosActivos(cantidad);
        setErrorInsumos(false);
      } catch (error) {
        console.error("Error al cargar insumos:", error);
        setErrorInsumos(true);
      }
    };

    cargarInsumos();

  }, []);

  // Consultar ventas del mes
  useEffect(() => {

    const cargarVentas = async () => {
      try {
        const total = await calcularVentasDelMes();

        if (!Number.isFinite(total)) {
          throw new Error("Total de ventas no válido");
        }

        setVentasMes(total);
        setErrorVentas(false);

      } catch (error) {
        console.error("Error al cargar ventas:", error);
        setErrorVentas(true);
      }
    };

    cargarVentas();

  }, []);

  // Consultar insumos con stock bajo
  useEffect(() => {

    const cargarAlertas = async () => {
      try {
        const datos = await obtenerInsumosStockBajo();

        if (!Array.isArray(datos)) {
          throw new Error("Respuesta de alertas no válida");
        }

        setAlertas(datos);
        setErrorAlertas(false);

      } catch (error) {
        console.error("Error al cargar alertas:", error);
        setErrorAlertas(true);

      } finally {
        setCargandoAlertas(false);
      }
    };

    cargarAlertas();

  }, []);

  // Fecha actual
  const fecha = new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Mes actual
  const mesActual = new Date().toLocaleDateString("es-CO", {
    month: "long",
    year: "numeric"
  });

  // Obtener el valor de cada indicador
  const obtenerValorIndicador = (item) => {

    switch (item.titulo) {

      case "Productos activos":
        return productosActivos ?? "—";

      case "Insumos activos":
        return insumosActivos ?? "—";

      case "Ventas del mes":
        return ventasMes === null
          ? "—"
          : formatearMoneda(ventasMes);

      default:
        return item.valor;
    }
  };

  // Obtener el estado de cada indicador
  const obtenerEstadoIndicador = (item) => {

    switch (item.titulo) {

      case "Productos activos":
        return errorProductos
          ? "Error al consultar"
          : productosActivos === null
            ? "Cargando..."
            : "Datos del sistema";

      case "Insumos activos":
        return errorInsumos
          ? "Error al consultar"
          : insumosActivos === null
            ? "Cargando..."
            : "Datos del sistema";

      case "Ventas del mes":
        return errorVentas
          ? "Error al consultar"
          : ventasMes === null
            ? "Cargando..."
            : mesActual;

      default:
        return "Pendiente de conexión";
    }
  };

  return (
    <div className="gp-dashboard">

      {/* Bienvenida */}

      <section className="gp-bienvenida">

        <div className="gp-bienvenida-texto">

          <span className="gp-bienvenida-etiqueta">
            TU CENTRO DE OPERACIONES
          </span>

          <h1>
            ¡Bienvenido, {user?.nombreCompleto || "Administrador"}!
          </h1>

          <p>
            Gestiona, organiza y controla tu producción
            desde un solo lugar.
          </p>

          <span className="gp-fecha">
            <i className="fa-regular fa-calendar"></i>
            {fecha}
          </span>

        </div>

        <div className="gp-bienvenida-decoracion">
          <i className="fa-solid fa-cubes"></i>
        </div>

      </section>

      {/* Indicadores */}

      <section className="gp-resumen">

        <h2>Resumen de tu negocio</h2>

        <div className="gp-indicadores">

          {indicadores.map((item) => (

            <article
              key={item.titulo}
              className={`gp-indicador ${item.color}`}
            >

              <div className="gp-indicador-superior">

                <span>{item.titulo}</span>

                <div className="gp-indicador-icono">
                  <i className={item.icono}></i>
                </div>

              </div>

              <h3>{obtenerValorIndicador(item)}</h3>

              <small>{obtenerEstadoIndicador(item)}</small>

            </article>

          ))}

        </div>

      </section>

      {/* Accesos rápidos y alertas */}

      <div className="gp-dashboard-grid">

        <section className="gp-panel">

          <h2>
            <i className="fa-solid fa-bolt"></i>
            Accesos rápidos
          </h2>

          <p>Accede a los módulos principales.</p>

          <div className="gp-accesos">

            {accesos.map((acceso) => (

              <button
                key={acceso.nombre}
                className={`gp-acceso ${acceso.color}`}
                disabled
              >

                <i className={acceso.icono}></i>
                <span>{acceso.nombre}</span>

              </button>

            ))}

          </div>

        </section>

        {/* Alertas de inventario */}

        <section className="gp-panel gp-panel-alertas">

          <div className="gp-alertas-encabezado">

            <h2>
              <i className="fa-solid fa-triangle-exclamation"></i>
              Alertas de inventario
            </h2>

            {!cargandoAlertas && !errorAlertas && alertas.length > 0 && (
              <span className="gp-alertas-contador">
                {alertas.length} alertas
              </span>
            )}

          </div>

          <p>Insumos que requieren atención.</p>

          {cargandoAlertas ? (

            <div className="gp-alertas-vacio">
              <i className="fa-solid fa-spinner fa-spin"></i>
              <span>Cargando alertas...</span>
            </div>

          ) : errorAlertas ? (

            <div className="gp-alertas-vacio">
              <i className="fa-solid fa-circle-exclamation"></i>
              <span>No se pudieron consultar las alertas.</span>
            </div>

          ) : alertas.length === 0 ? (

            <div className="gp-alertas-correcto">

              <i className="fa-solid fa-shield-halved"></i>

              <strong>¡Todo en orden!</strong>

              <span>No hay insumos con stock bajo.</span>

            </div>

          ) : (

            <div className="gp-alertas-lista">

              {alertas.map((insumo) => (

                <article
                  key={insumo.idInsumo}
                  className="gp-alerta-item"
                >

                  <div className="gp-alerta-informacion">

                    <div className="gp-alerta-icono">
                      <i className="fa-solid fa-boxes-stacked"></i>
                    </div>

                    <div className="gp-alerta-datos">

                      <strong>{insumo.nombreInsumo}</strong>

                      <small>
                        Stock mínimo: {insumo.stockMinimo} {insumo.unidadMedida}
                      </small>

                    </div>

                    <div className="gp-alerta-stock">

                      <strong>
                        {insumo.stock} {insumo.unidadMedida}
                      </strong>

                      <small>Stock bajo</small>

                    </div>

                  </div>

                  <div className="gp-alerta-barra">

                    <div
                      className="gp-alerta-progreso"
                      style={{
                        width: `${
                          insumo.stockMinimo > 0
                            ? Math.max(
                                0,
                                Math.min(
                                  100,
                                  (insumo.stock / insumo.stockMinimo) * 100
                                )
                              )
                            : 0
                        }%`
                      }}
                    />

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

      </div>

    </div>
  );
}
