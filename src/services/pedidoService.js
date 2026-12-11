
import { listarMisPedidos } from "../api/pedidos";

// Obtener los pedidos del cliente autenticado
export const obtenerMisPedidos = async () => {

  const pedidos = await listarMisPedidos();

  if (!Array.isArray(pedidos)) {
    throw new Error("Respuesta de pedidos no válida");
  }

  return pedidos;
};

// Obtener los pedidos más recientes del cliente
export const obtenerPedidosRecientes = async (limite = 3) => {

  const pedidos = await obtenerMisPedidos();

  return pedidos.slice(0, limite);
};
