import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Tienda from "./pages/Tienda";
import Login from "./pages/Login";
import Productos from "./pages/Productos";
import Ordenes from "./pages/Ordenes";
import Usuarios from "./pages/Usuarios";
import { obtenerSesion, guardarSesion, cerrarSesion } from "./services/sesion";
import { renovarToken } from "./services/api";
import { puedeVer, paginaInicial } from "./services/permisos";

function App() {
  // Al cargar la página se recupera la sesión guardada (si existe)
  const [usuario, setUsuario] = useState(() => obtenerSesion());
  const [paginaActual, setPaginaActual] = useState(() =>
    paginaInicial(usuario ? usuario.rol : null)
  );

  // Al recargar se renueva el token; si el backend lo rechaza se cierra la sesión
  useEffect(() => {
    if (usuario) {
      renovarToken()
        .then((datos) => {
          guardarSesion(datos);
          setUsuario(datos);
        })
        .catch(() => {
          cerrarSesion();
          setUsuario(null);
          setPaginaActual("tienda");
        });
    }
    // solo se ejecuta una vez al abrir la aplicación
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function iniciarSesion(datos) {
    guardarSesion(datos);
    setUsuario(datos);
    setPaginaActual(paginaInicial(datos.rol));
  }

  function salir() {
    cerrarSesion();
    setUsuario(null);
    setPaginaActual("tienda");
  }

  function mostrarPagina() {
    const rol = usuario ? usuario.rol : null;

    if (paginaActual === "login") {
      return <Login onLogin={iniciarSesion} />;
    }

    // Restricción de acceso: si el rol no tiene permiso no se muestra la página
    if (!puedeVer(rol, paginaActual)) {
      return (
        <div className="alert alert-danger">
          No tienes permiso para ver esta página.
        </div>
      );
    }

    switch (paginaActual) {
      case "productos":
        return <Productos usuario={usuario} />;
      case "ordenes":
        return <Ordenes />;
      case "usuarios":
        return <Usuarios />;
      default:
        return <Tienda usuario={usuario} cambiarPagina={setPaginaActual} />;
    }
  }

  return (
    <>
      <Navbar
        usuario={usuario}
        paginaActual={paginaActual}
        cambiarPagina={setPaginaActual}
        cerrarSesion={salir}
      />
      <main className="container py-4">{mostrarPagina()}</main>
    </>
  );
}

export default App;
