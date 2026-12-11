
import { listarVentas } from "../api/ventas";

// Obtener todas las ventas
export const obtenerVentas = async () => {
  const ventas = await listarVentas();

  if (!Array.isArray(ventas)) {
    throw new Error("Respuesta de ventas no válida");
  }

  return ventas;
};

// Obtener las ventas completadas del mes actual
export const obtenerVentasDelMes = async () => {

  const ventas = await obtenerVentas();

  const hoy = new Date();

  const anio = hoy.getFullYear();

  const mes = String(hoy.getMonth() + 1).padStart(2, "0");

  const periodoActual = `${anio}-${mes}`;

  return ventas.filter((venta) =>
    venta.estado === "COMPLETADA" &&
    venta.fecha?.startsWith(`${periodoActual}-`)
  );
};

// Calcular el total de ventas del mes
export const calcularVentasDelMes = async () => {

  const ventas = await obtenerVentasDelMes();

  return ventas.reduce(
    (total, venta) => total + Number(venta.totalVenta),
    0
  );
};
