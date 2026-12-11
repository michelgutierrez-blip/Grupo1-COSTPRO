import { login } from "../api/auth";

// Arma el cuerpo según LoginRequestDto del backend (username y password).
export const loginUsuario = (credenciales) =>
  login({
    username: credenciales.username.trim(),
    password: credenciales.password,
  });