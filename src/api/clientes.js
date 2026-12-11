
import { http } from "./http";

// Registrar un nuevo cliente
export const registrarCliente = (payload) =>
  http("/api/clientes/crear", {
    method: "POST",
    body: payload,
    auth: false,
  });
