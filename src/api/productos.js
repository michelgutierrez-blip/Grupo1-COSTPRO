
import { http } from "./http";

// Listar todos los productos
export const listarProductos = () =>
  http("/api/productos", {
    method: "GET"
  });

// Listar únicamente productos activos
export const listarProductosActivos = () =>
  http("/api/productos/activos", {
    method: "GET"
  });
