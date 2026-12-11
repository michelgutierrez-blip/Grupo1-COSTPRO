
import {
  listarInsumos,
  listarInsumosActivos,
  listarInsumosStockBajo
} from "../api/insumos";

// Obtener todos los insumos
export const obtenerInsumos = async () => {
  return await listarInsumos();
};

// Obtener los insumos activos
export const obtenerInsumosActivos = async () => {
  return await listarInsumosActivos();
};

// Contar los insumos activos
export const contarInsumosActivos = async () => {
  const insumos = await obtenerInsumosActivos();

  return insumos.length;
};

// Obtener los insumos con stock bajo
export const obtenerInsumosStockBajo = async () => {
  return await listarInsumosStockBajo();
};
