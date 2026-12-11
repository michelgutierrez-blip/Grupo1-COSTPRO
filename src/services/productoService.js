
import {
  listarProductos,
  listarProductosActivos
} from "../api/productos";

// Obtener todos los productos
export const obtenerProductos = async () => {
  return await listarProductos();
};

// Obtener productos activos
export const obtenerProductosActivos = async () => {

  const productos = await listarProductosActivos();

  if (!Array.isArray(productos)) {
    throw new Error("Respuesta de productos no válida");
  }

  return productos;

};

// Contar productos activos
export const contarProductosActivos = async () => {

  const productos = await obtenerProductosActivos();

  return productos.length;

};
