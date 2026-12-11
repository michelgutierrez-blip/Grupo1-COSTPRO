
import { registrarCliente } from "../api/clientes";

// Preparar los datos para registrar un cliente
export const registrarNuevoCliente = (datos) => {
  return registrarCliente({
    fechNaci: datos.fechNaci,
    tipoDoc: Number(datos.tipoDoc),
    numeDoc: datos.numeDoc.trim(),
    nomb: datos.nomb.trim(),
    apell: datos.apell.trim(),
    direc: datos.direc.trim(),
    tele: datos.tele.trim(),
    user: datos.user.trim(),
    password: datos.password,
  });
};
