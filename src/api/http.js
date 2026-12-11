
import Swal from "sweetalert2";

// URL base del backend
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:8080";

// Evitar múltiples alertas de sesión
let cerrandoSesion = false;

// Manejar una sesión inválida o expirada
const manejarSesionExpirada = async () => {

  if (cerrandoSesion) return;

  cerrandoSesion = true;

  // Eliminar la sesión guardada
  sessionStorage.removeItem("user");

  await Swal.fire({
    icon: "warning",
    title: "¡Tu sesión ha expirado!",
    text: "Por tu seguridad, inicia sesión nuevamente para continuar.",
    confirmButtonText: "Iniciar sesión",
    confirmButtonColor: "#0c5048",
    allowOutsideClick: false,
    allowEscapeKey: false
  });

  // Regresar al login
  window.location.replace("/login");
};

// Cliente HTTP base
export async function http(
  ruta,
  { method = "GET", body, auth = true } = {}
) {

  const headers = {
    "Content-Type": "application/json"
  };

  let token = null;

  // Agregar el token JWT automáticamente
  if (auth) {
    try {
      token = JSON.parse(
        sessionStorage.getItem("user")
      )?.token;

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

    } catch {
      // Sin sesión válida
    }
  }

  let respuesta;

  try {

    respuesta = await fetch(`${API_URL}${ruta}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });

  } catch {

    throw new Error(
      "No se pudo conectar con el servidor. ¿Está encendido el backend?"
    );

  }

  // Detectar una sesión inválida o expirada
  if (respuesta.status === 401 && auth) {

    manejarSesionExpirada();

    throw new Error(
      "La sesión ha expirado o no es válida."
    );

  }

  const data = await respuesta.json().catch(() => null);

  // Manejar otros errores del backend
  if (!respuesta.ok) {

    const detalle = data?.errores
      ? Object.values(data.errores).join(". ")
      : null;

    throw new Error(
      detalle ||
      data?.message ||
      "Ocurrió un error inesperado"
    );

  }

  return data;
}
