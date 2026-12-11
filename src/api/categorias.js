
import { http } from "./http";

// Listar todas las categorías
export const listarCategorias = () =>
  http("/api/categorias", {
    method: "GET",
  });

// Listar únicamente las categorías activas
export const listarCategoriasActivas = () =>
  http("/api/categorias/activas", {
    method: "GET",
  });