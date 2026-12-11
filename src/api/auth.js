import { http } from "./http";

// POST /auth/login → { id, user, nombreCompleto, roles, token }
// auth: false porque aún no hay token y no tiene sentido enviarlo.
export const login = (payload) =>
  http("/auth/login", { method: "POST", body: payload, auth: false });