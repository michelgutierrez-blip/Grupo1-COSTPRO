
import { http } from "./http";

// Consultar los pedidos del cliente autenticado
export const listarMisPedidos = () =>
  http("/api/pedidos/mis-pedidos", {
    method: "GET",
  });
