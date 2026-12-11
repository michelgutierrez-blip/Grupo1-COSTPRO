
import { Routes, Route, Navigate } from "react-router-dom";

// Páginas de autenticación
import Login from "./paginas/auth/Login";
import Registro from "./paginas/auth/Registro";
import SinPermiso from "./paginas/auth/SinPermiso";

// Dashboards
import DashboardAdmin from "./paginas/admin/DashboardAdmin";
import DashboardCliente from "./paginas/cliente/DashboardCliente";
import DashboardTrabajador from "./paginas/trabajador/DashboardTrabajador";

// Protección de rutas
import ProtectedRoute from "./routes/ProtectedRoute";

// Layouts
import LayoutAdmin from "./componentes/LayoutAdmin";
import LayoutCliente from "./componentes/LayoutCliente";
import LayoutTrabajador from "./componentes/LayoutTrabajador";

function App() {

  return (
    <Routes>

      {/* RUTA PRINCIPAL */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* RUTAS PÚBLICAS */}
      <Route path="/login" element={<Login />} />

      <Route path="/registro" element={<Registro />} />

      <Route
        path="/sin-permiso"
        element={<SinPermiso />}
      />

      {/* RUTAS DEL ADMINISTRADOR */}
      <Route
        element={
          <ProtectedRoute roles={["ROLE_ADMIN"]} />
        }
      >

        <Route
          path="/admin"
          element={<LayoutAdmin />}
        >

          <Route
            index
            element={<DashboardAdmin />}
          />

        </Route>

      </Route>

      {/* RUTAS DEL CLIENTE */}
      <Route
        element={
          <ProtectedRoute roles={["ROLE_CLIENTE"]} />
        }
      >

        <Route
          path="/cliente"
          element={<LayoutCliente />}
        >

          <Route
            index
            element={<DashboardCliente />}
          />

          <Route
            path="productos"
            element={<Navigate to="/cliente" replace />}
          />

          <Route
            path="pedidos"
            element={<Navigate to="/cliente" replace />}
          />

          <Route
            path="carrito"
            element={<Navigate to="/cliente" replace />}
          />

          <Route
            path="perfil"
            element={<Navigate to="/cliente" replace />}
          />

        </Route>

      </Route>

      {/* RUTAS DEL TRABAJADOR */}
      <Route
        element={
          <ProtectedRoute roles={["ROLE_TRABAJADOR"]} />
        }
      >

        <Route
          path="/trabajador"
          element={<LayoutTrabajador />}
        >

          <Route
            index
            element={<DashboardTrabajador />}
          />

          <Route
            path="jornada"
            element={<Navigate to="/trabajador" replace />}
          />

          <Route
            path="horas"
            element={<Navigate to="/trabajador" replace />}
          />

          <Route
            path="pedidos"
            element={<Navigate to="/trabajador" replace />}
          />

          <Route
            path="produccion"
            element={<Navigate to="/trabajador" replace />}
          />

          <Route
            path="perfil"
            element={<Navigate to="/trabajador" replace />}
          />

        </Route>

      </Route>

      {/* RUTAS NO ENCONTRADAS */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;
