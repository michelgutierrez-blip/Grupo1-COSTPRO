
import {
  listarCategorias,
  listarCategoriasActivas,
} from "../api/categorias";

// Obtener todas las categorías
export const obtenerCategorias = async () => {
  return await listarCategorias();
};

// Obtener únicamente las categorías activas
export const obtenerCategoriasActivas = async () => {
  const categorias = await listarCategoriasActivas();

  if (!Array.isArray(categorias)) {
    throw new Error("Respuesta de categorías no válida");
  }

  return categorias;
};