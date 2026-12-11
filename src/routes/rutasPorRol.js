
export const obtenerRutaPorRol = (roles = []) => {

  if (roles.includes("ROLE_ADMIN")) {
    return "/admin";
  }

  if (roles.includes("ROLE_TRABAJADOR")) {
    return "/trabajador";
  }

  if (roles.includes("ROLE_CLIENTE")) {
    return "/cliente";
  }

  return "/sin-permiso";
};
