
import { http } from "./http";

// Obtener todas las ventas
export const listarVentas = () =>
  http("/api/ventas", {
    method: "GET"
  });

// Consultar una venta por ID
export const consultarVenta = (id) =>
  http(`/api/ventas/${id}`, {
    method: "GET"
  });

// Registrar una nueva venta
export const registrarVenta = (payload) =>
  http("/api/ventas", {
    method: "POST",
    body: payload
  });

// Anular una venta
export const anularVenta = (id) =>
  http(`/api/ventas/${id}/anular`, {
    method: "PUT"
  });
