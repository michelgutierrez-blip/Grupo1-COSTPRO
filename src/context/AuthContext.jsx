
import { createContext, useState } from "react";

// Contexto global de autenticación
export const AuthContext = createContext(null);

// Proveedor de autenticación
export const AuthProvider = ({ children }) => {

  // Recuperar la sesión guardada
  const [user, setUser] = useState(() => {
    try {
      const usuarioGuardado = sessionStorage.getItem("user");

      return usuarioGuardado
        ? JSON.parse(usuarioGuardado)
        : null;

    } catch {
      return null;
    }
  });

  // Iniciar sesión
  const login = (data) => {

    const usuario = {
      id: data.id,
      user: data.user,
      nombreCompleto: data.nombreCompleto,
      roles: data.roles ?? [],
      token: data.token,
    };

    // Guardar sesión
    sessionStorage.setItem(
      "user",
      JSON.stringify(usuario)
    );

    setUser(usuario);
  };

  // Cerrar sesión
  const logout = () => {
    sessionStorage.removeItem("user");
    setUser(null);
  };

  // Verificar roles
  const tieneRol = (rol) => {
    return user?.roles?.includes(rol) ?? false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        tieneRol,
        token: user?.token ?? null,
        isAuthenticated: Boolean(user?.token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
