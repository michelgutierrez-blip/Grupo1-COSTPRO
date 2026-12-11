
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import "../../styles/dashboardTrabajador.css";

// Indicadores del trabajador
const indicadores = [
  {
    titulo: "Horas trabajadas",
    valor: "—",
    descripcion: "Registro de horas",
    icono: "fa-solid fa-clock",
    color: "verde",
  },
  {
    titulo: "Pedidos pendientes",
    valor: "—",
    descripcion: "Pedidos por atender",
    icono: "fa-solid fa-clipboard-list",
    color: "vinotinto",
  },
  {
    titulo: "Pedidos atendidos",
    valor: "—",
    descripcion: "Actividad realizada",
    icono: "fa-solid fa-circle-check",
    color: "oliva",
  },
];

// Nombres de los días de la semana
const diasSemana = [
  "Lun",
  "Mar",
  "Mié",
  "Jue",
  "Vie",
  "Sáb",
  "Dom",
];

// Obtener el lunes de una semana
const obtenerInicioSemana = (fecha) => {

  const inicio = new Date(fecha);
  const dia = inicio.getDay();

  const diferencia = dia === 0 ? -6 : 1 - dia;

  inicio.setDate(inicio.getDate() + diferencia);
  inicio.setHours(0, 0, 0, 0);

  return inicio;
};

// Comparar dos fechas
const esMismoDia = (fecha1, fecha2) => {

  return (
    fecha1.getFullYear() === fecha2.getFullYear() &&
    fecha1.getMonth() === fecha2.getMonth() &&
    fecha1.getDate() === fecha2.getDate()
  );
};

export default function DashboardTrabajador() {

  const { user } = useAuth();

  const hoy = new Date();

  // Estado del calendario
  const [inicioSemana, setInicioSemana] = useState(
    () => obtenerInicioSemana(new Date())
  );

  const [fechaSeleccionada, setFechaSeleccionada] =
    useState(() => new Date());

  // Fecha actual
  const fechaActual = hoy.toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Fecha seleccionada en el calendario
  const fechaJornada =
    fechaSeleccionada.toLocaleDateString("es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

  // Generar los siete días de la semana
  const semana = diasSemana.map((nombre, indice) => {

    const fecha = new Date(inicioSemana);

    fecha.setDate(inicioSemana.getDate() + indice);

    return {
      nombre,
      fecha,
      numero: fecha.getDate(),
      esHoy: esMismoDia(fecha, hoy),
      seleccionado: esMismoDia(
        fecha,
        fechaSeleccionada
      ),
    };
  });

  // Cambiar de semana
  const cambiarSemana = (direccion) => {

    const nuevaSemana = new Date(inicioSemana);

    nuevaSemana.setDate(
      nuevaSemana.getDate() + direccion * 7
    );

    setInicioSemana(nuevaSemana);
    setFechaSeleccionada(new Date(nuevaSemana));
  };

  // Regresar a la semana actual
  const volverAHoy = () => {

    const fecha = new Date();

    setInicioSemana(obtenerInicioSemana(fecha));
    setFechaSeleccionada(fecha);
  };

  // Nombre del mes del calendario
  const mesCalendario =
    inicioSemana.toLocaleDateString("es-CO", {
      month: "long",
      year: "numeric",
    });

  return (
    <div className="gt-dashboard">

      {/* BANNER DE BIENVENIDA */}
      <section className="gt-bienvenida">

        <div className="gt-bienvenida-contenido">

          <span className="gt-bienvenida-etiqueta">
            <i className="fa-solid fa-briefcase"></i>
            TU ESPACIO PERSONAL
          </span>

          <h1>
            ¡Hola, {user?.nombreCompleto || "trabajador"}!
          </h1>

          <p>
            Cada jornada cuenta. Organiza tus actividades,
            consulta tu horario y sigue tu progreso.
          </p>

          <div className="gt-fecha-actual">

            <i className="fa-solid fa-calendar-days"></i>

            <span>{fechaActual}</span>

          </div>

        </div>

        {/* DECORACIÓN DEL BANNER */}
        <div
          className="gt-bienvenida-ilustracion"
          aria-hidden="true"
        >

          <div className="gt-ilustracion-circulo">

            <i className="fa-solid fa-clipboard-check"></i>

          </div>

          <div className="gt-ilustracion-reloj">

            <i className="fa-solid fa-clock"></i>

          </div>

        </div>

      </section>

      {/* INDICADORES DEL TRABAJADOR */}
      <section className="gt-resumen">

        <div className="gt-seccion-titulo">

          <div>
            <h2>Resumen de actividades</h2>
            <p>Consulta tu actividad laboral.</p>
          </div>

        </div>

        <div className="gt-indicadores">

          {indicadores.map((indicador) => (

            <article
              key={indicador.titulo}
              className={`gt-indicador ${indicador.color}`}
            >

              <div className="gt-indicador-superior">

                <div className="gt-indicador-icono">

                  <i className={indicador.icono}></i>

                </div>

                <span className="gt-indicador-etiqueta">
                  Pendiente de conexión
                </span>

              </div>

              <h3>{indicador.valor}</h3>

              <h4>{indicador.titulo}</h4>

              <p>{indicador.descripcion}</p>

            </article>

          ))}

        </div>

      </section>

      {/* HORARIO Y JORNADA LABORAL */}
      <section className="gt-panel gt-panel-horario">

        <div className="gt-panel-encabezado">

          <div className="gt-panel-titulo">

            <div className="gt-panel-icono">

              <i className="fa-solid fa-calendar-days"></i>

            </div>

            <div>
              <h2>Mi horario laboral</h2>
              <p>Organiza y consulta tu semana.</p>
            </div>

          </div>

          <button
            type="button"
            className="gt-btn-hoy"
            onClick={volverAHoy}
          >
            Hoy
          </button>

        </div>

        {/* NAVEGACIÓN DEL CALENDARIO */}
        <div className="gt-calendario-navegacion">

          <button
            type="button"
            onClick={() => cambiarSemana(-1)}
            aria-label="Semana anterior"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>

          <h3>{mesCalendario}</h3>

          <button
            type="button"
            onClick={() => cambiarSemana(1)}
            aria-label="Semana siguiente"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>

        </div>

        {/* CALENDARIO SEMANAL */}
        <div className="gt-calendario-semana">

          {semana.map((dia) => (

            <button
              type="button"
              key={dia.fecha.toISOString()}
              className={`gt-calendario-dia ${
                dia.seleccionado ? "seleccionado" : ""
              } ${dia.esHoy ? "dia-actual" : ""}`}
              onClick={() =>
                setFechaSeleccionada(dia.fecha)
              }
              aria-pressed={dia.seleccionado}
            >

              <span>{dia.nombre}</span>

              <strong>{dia.numero}</strong>

              <small>
                {dia.esHoy ? "Hoy" : "—"}
              </small>

            </button>

          ))}

        </div>

        {/* INFORMACIÓN DE LA JORNADA */}
        <div className="gt-jornada">

          <div className="gt-jornada-titulo">

            <h3>Detalle de la jornada</h3>

            <p>{fechaJornada}</p>

          </div>

          <div className="gt-jornada-grid">

            <div className="gt-jornada-tarjeta entrada">

              <div className="gt-jornada-icono">

                <i className="fa-solid fa-right-to-bracket"></i>

              </div>

              <div>
                <span>Hora de entrada</span>
                <h3>--:--</h3>
                <small>Sin información disponible</small>
              </div>

            </div>

            <div className="gt-jornada-tarjeta salida">

              <div className="gt-jornada-icono">

                <i className="fa-solid fa-right-from-bracket"></i>

              </div>

              <div>
                <span>Hora de salida</span>
                <h3>--:--</h3>
                <small>Sin información disponible</small>
              </div>

            </div>

          </div>

          <div className="gt-horario-aviso">

            <i className="fa-solid fa-circle-info"></i>

            <p>
              La información de horarios estará disponible
              cuando se habilite su gestión en el sistema.
            </p>

          </div>

        </div>

      </section>

      {/* PEDIDOS PENDIENTES */}
      <section className="gt-panel gt-panel-pedidos">

        <div className="gt-panel-encabezado">

          <div className="gt-panel-titulo">

            <div className="gt-panel-icono">

              <i className="fa-solid fa-clipboard-list"></i>

            </div>

            <div>
              <h2>Pedidos por atender</h2>
              <p>Consulta las solicitudes pendientes.</p>
            </div>

          </div>

          <button
            type="button"
            className="gt-btn-ver-pedidos"
            disabled
          >

            Ver pedidos

            <i className="fa-solid fa-arrow-right"></i>

          </button>

        </div>

        <div className="gt-pedidos-vacio">

          <div className="gt-pedidos-icono">

            <i className="fa-solid fa-clipboard-list"></i>

          </div>

          <h3>Mis actividades pendientes</h3>

          <p>
            Aquí podrás consultar los pedidos que
            requieren atención.
          </p>

          <span>Pendiente de conexión</span>

        </div>

      </section>

      {/* MÓDULO DE PRODUCCIÓN */}
      <section className="gt-produccion">

        <div className="gt-produccion-icono">

          <i className="fa-solid fa-industry"></i>

        </div>

        <div className="gt-produccion-contenido">

          <h2>Control de producción</h2>

          <p>
            Consulta y registra tus actividades de
            producción desde tu espacio de trabajo.
          </p>

        </div>

        <span className="gt-produccion-estado">

          <i className="fa-solid fa-lock"></i>

          Próximamente

        </span>

      </section>

    </div>
  );
}
