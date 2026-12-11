
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { obtenerRutaPorRol } from "../../routes/rutasPorRol";
import Swal from "sweetalert2";
import { loginUsuario } from "../../services/authService";
import { useAuth } from "../../hooks/useAuth";
import "../../styles/login.css";

export default function Login() {
  const [correo, setCorreo] = useState(
    () => localStorage.getItem("correoRecordado") || ""
  );
  const [password, setPassword] = useState("");
  const [recordar, setRecordar] = useState(
    () => Boolean(localStorage.getItem("correoRecordado"))
  );
  const [cargando, setCargando] = useState(false);

  // Contexto de autenticación y navegación
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validar campos
    if (!correo.trim() || !password) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Debes completar todos los campos.",
      });
      return;
    }

    setCargando(true);

    try {
      // Consultar el backend
      const data = await loginUsuario({
        username: correo,
        password: password,
      });

      // Guardar la sesión
      login(data);

      // Recordar únicamente el correo
      if (recordar) {
        localStorage.setItem("correoRecordado", correo.trim());
      } else {
        localStorage.removeItem("correoRecordado");
      }

      // Mensaje de bienvenida
      await Swal.fire({
        icon: "success",
        title: "¡Bienvenido a GestPro!",
        text: "Has iniciado sesión correctamente.",
        timer: 1500,
        showConfirmButton: false,
      });

      // Redirigir según el rol del usuario
      navigate(obtenerRutaPorRol(data.roles), {
        replace: true,
      });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al iniciar sesión",
        text: error.message,
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor">
      <div className="login">

        {/* ENCABEZADO */}
        <div className="login-top">
          <h1>GestPro</h1>
          <p>Sistema de gestión de Producción</p>
        </div>

        {/* FORMULARIO */}
        <div className="login-body">
          <h2>Iniciar Sesión</h2>

          <form onSubmit={handleLogin}>

            {/* CORREO */}
            <label htmlFor="correo">
              Correo Electrónico
            </label>

            <div className="input-box">
              <i className="fa-regular fa-envelope"></i>

              <input
                type="email"
                id="correo"
                placeholder="usuario@gestpro.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                autoComplete="username"
              />
            </div>

            {/* CONTRASEÑA */}
            <label htmlFor="password">
              Contraseña
            </label>

            <div className="input-box">
              <i className="fa-solid fa-lock"></i>

              <input
                type="password"
                id="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            {/* OPCIONES */}
            <div className="opciones">
              <label>
                <input
                  type="checkbox"
                  checked={recordar}
                  onChange={(e) => setRecordar(e.target.checked)}
                />
                Recordar
              </label>

              <Link to="/recuperar_contra">
                ¿Olvidó su contraseña?
              </Link>
            </div>

            {/* BOTÓN */}
            <button
              type="submit"
              className="btn-login"
              disabled={cargando}
            >
              {cargando ? "Ingresando..." : "Ingresar"}
            </button>

            {/* REGISTRO */}
            <div className="registro">
              <p>
                ¿No tienes cuenta?
                <Link to="/registro">
                  Crear cuenta
                </Link>
              </p>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
