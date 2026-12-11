import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { registrarNuevoCliente } from "../../services/clienteService";
import "../../styles/registro.css";

export default function Registro() {

  const [datos, setDatos] = useState({
    nomb: "",
    apell: "",
    tipoDoc: "",
    numeDoc: "",
    fechNaci: "",
    direc: "",
    tele: "",
    user: "",
    password: "",
    confirmarPassword: "",
  });

  const [terminos, setTerminos] = useState(false);
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  // Actualizar los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;

    setDatos((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Registrar cliente
  const handleRegistro = async (e) => {
    e.preventDefault();

    // Validar contraseñas
    if (datos.password !== datos.confirmarPassword) {
      Swal.fire({
        icon: "warning",
        title: "Contraseñas diferentes",
        text: "Las contraseñas deben coincidir.",
      });
      return;
    }

    // Validar términos y condiciones
    if (!terminos) {
      Swal.fire({
        icon: "warning",
        title: "Términos y condiciones",
        text: "Debes aceptar los términos y condiciones.",
      });
      return;
    }

    setCargando(true);

    try {
      // Registrar en el backend
      await registrarNuevoCliente(datos);

      // Mensaje de éxito
      await Swal.fire({
        icon: "success",
        title: "¡Cuenta creada!",
        text: "Tu cuenta se ha creado correctamente.",
        timer: 1800,
        showConfirmButton: false,
      });

      navigate("/login", { replace: true });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al registrarse",
        text: error.message,
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="registro-contenedor">

      <div className="formulario-registro">

        {/* ENCABEZADO */}
        <div className="registro-top">
          <h1>GestPro</h1>
          <p>Sistema de gestión de Producción</p>
        </div>

        <div className="registro-body">

          <h2>Crear cuenta</h2>

          <form onSubmit={handleRegistro}>

            <div className="registro-grid">

              {/* NOMBRES */}
              <div className="campo-registro">
                <label>Nombres</label>
                <input
                  type="text"
                  name="nomb"
                  placeholder="Nombres"
                  value={datos.nomb}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={60}
                  required
                />
              </div>

              {/* APELLIDOS */}
              <div className="campo-registro">
                <label>Apellidos</label>
                <input
                  type="text"
                  name="apell"
                  placeholder="Apellidos"
                  value={datos.apell}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={60}
                  required
                />
              </div>

              {/* TIPO DE DOCUMENTO */}
              <div className="campo-registro">
                <label>Tipo de documento</label>

                <select
                  name="tipoDoc"
                  value={datos.tipoDoc}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccionar</option>
                  <option value="1">CC</option>
                  <option value="2">TI</option>
                  <option value="3">CE</option>
                  <option value="4">NIT</option>
                  <option value="5">Pasaporte</option>
                </select>
              </div>

              {/* NÚMERO DE DOCUMENTO */}
              <div className="campo-registro">
                <label>Número de documento</label>
                <input
                  type="text"
                  name="numeDoc"
                  placeholder="Número de documento"
                  value={datos.numeDoc}
                  onChange={handleChange}
                  pattern="[0-9]+"
                  required
                />
              </div>

              {/* FECHA DE NACIMIENTO */}
              <div className="campo-registro">
                <label>Fecha de nacimiento</label>
                <input
                  type="date"
                  name="fechNaci"
                  value={datos.fechNaci}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* TELÉFONO */}
              <div className="campo-registro">
                <label>Teléfono</label>
                <input
                  type="tel"
                  name="tele"
                  placeholder="Número de teléfono"
                  value={datos.tele}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* DIRECCIÓN */}
              <div className="campo-registro campo-completo">
                <label>Dirección</label>
                <input
                  type="text"
                  name="direc"
                  placeholder="Dirección de residencia"
                  value={datos.direc}
                  onChange={handleChange}
                  maxLength={120}
                  required
                />
              </div>

              {/* CORREO */}
              <div className="campo-registro campo-completo">
                <label>Correo electrónico</label>
                <input
                  type="email"
                  name="user"
                  placeholder="usuario@correo.com"
                  value={datos.user}
                  onChange={handleChange}
                  maxLength={80}
                  autoComplete="email"
                  required
                />
              </div>

              {/* CONTRASEÑA */}
              <div className="campo-registro">
                <label>Contraseña</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Mínimo 8 caracteres"
                  value={datos.password}
                  onChange={handleChange}
                  minLength={8}
                  maxLength={20}
                  autoComplete="new-password"
                  required
                />
              </div>

              {/* CONFIRMAR CONTRASEÑA */}
              <div className="campo-registro">
                <label>Confirmar contraseña</label>
                <input
                  type="password"
                  name="confirmarPassword"
                  placeholder="Repite tu contraseña"
                  value={datos.confirmarPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>

            </div>

            {/* TÉRMINOS Y CONDICIONES */}
            <div className="registro-check">
              <input
                type="checkbox"
                id="terminos"
                checked={terminos}
                onChange={(e) =>
                  setTerminos(e.target.checked)
                }
              />

              <label htmlFor="terminos">
                Acepto términos y condiciones
              </label>
            </div>

            {/* BOTÓN */}
            <button
              type="submit"
              className="btn-registrarse"
              disabled={cargando}
            >
              {cargando ? "Registrando..." : "Registrarse"}
            </button>

            {/* VOLVER AL LOGIN */}
            <div className="registro-links">
              <Link to="/login">
                ¿Ya tienes cuenta? Inicia sesión
              </Link>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}
