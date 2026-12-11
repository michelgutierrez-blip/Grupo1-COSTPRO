
import { http } from "./http";

// Obtener todos los insumos
export const listarInsumos = () =>
  http("/api/insumos", {
    method: "GET"
  });

// Obtener los insumos activos
export const listarInsumosActivos = () =>
  http("/api/insumos/activos", {
    method: "GET"
  });

// Obtener los insumos con stock bajo
export const listarInsumosStockBajo = () =>
  http("/api/insumos/stock-bajo", {
    method: "GET"
  });
