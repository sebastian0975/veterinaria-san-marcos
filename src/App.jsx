// [APLICACIÓN] Componente principal.
// Lee la página desde la dirección (#pagina), revisa el rol y muestra la página correspondiente.
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Tienda from "./pages/Tienda";
import DetalleProducto from "./pages/DetalleProducto";
import Blog from "./pages/Blog";
import BlogDetalle from "./pages/BlogDetalle";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Productos from "./pages/Productos";
import Ordenes from "./pages/Ordenes";
import Usuarios from "./pages/Usuarios";
import { obtenerSesion, guardarSesion, cerrarSesion } from "./services/sesion";
import { renovarToken } from "./services/api";
import { tokenVencido } from "./services/tokens";
import { puedeVer, paginaInicial } from "./services/permisos";
import { leerRuta, PAGINAS_PUBLICAS, PAGINAS_CONOCIDAS } from "./services/rutas";

function App() {
  // [SESIÓN - cargar] Al abrir o recargar la página se lee la sesión guardada
  // Si el token ya venció, la sesión guardada se borra y el usuario queda sin sesión
  const [usuario, setUsuario] = useState(function () {
    const guardada = obtenerSesion();
    if (guardada && tokenVencido(guardada.token)) {
      cerrarSesion();
      return null;
    }
    return guardada;
  });

  // [RUTA - leer] La página actual sale de la dirección (#...)
  const [ruta, setRuta] = useState(leerRuta);

  // [RUTA - escuchar] Cada vez que cambia la dirección, se actualiza la página
  useEffect(() => {
    function alCambiarDireccion() {
      setRuta(leerRuta());
    }
    window.addEventListener("hashchange", alCambiarDireccion);
    return function () {
      window.removeEventListener("hashchange", alCambiarDireccion);
    };
  }, []);

  // [RUTA - cambiar] Cambiar la dirección hace que la página cambie
  function cambiarPagina(pagina) {
    window.location.hash = pagina;
  }

  // [SESIÓN - renovar] Al recargar se pide un token nuevo. Si el backend lo rechaza, se cierra la sesión.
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
          cambiarPagina("tienda");
        });
    }
    // Solo se ejecuta al abrir la aplicación
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // [SESIÓN - iniciar] Guarda la sesión y lleva al usuario a su página inicial
  function iniciarSesion(datos) {
    guardarSesion(datos);
    setUsuario(datos);
    cambiarPagina(paginaInicial(datos.rol));
  }

  // [SESIÓN - cerrar] Borra la sesión y vuelve a la tienda
  function salir() {
    cerrarSesion();
    setUsuario(null);
    cambiarPagina("tienda");
  }

  // [ROL - restricción] Muestra la página solo si es pública o el rol tiene permiso
  function mostrarPagina() {
    const rol = usuario ? usuario.rol : null;
    const { pagina, id } = ruta;

    if (!PAGINAS_CONOCIDAS.includes(pagina)) {
      return (
        <div className="alert alert-warning">
          Página no encontrada. <a href="#tienda">Volver a la tienda</a>
        </div>
      );
    }

    if (pagina === "login") {
      return <Login onLogin={iniciarSesion} />;
    }

    if (pagina === "registro") {
      return <Registro onLogin={iniciarSesion} />;
    }

    const esPublica = PAGINAS_PUBLICAS.includes(pagina);
    if (!esPublica && !puedeVer(rol, pagina)) {
      return <div className="alert alert-danger">No tienes permiso para ver esta página.</div>;
    }

    switch (pagina) {
      case "producto":
        return <DetalleProducto id={id} />;
      case "blog":
        return id ? <BlogDetalle id={id} /> : <Blog />;
      case "nosotros":
        return <Nosotros />;
      case "contacto":
        return <Contacto />;
      case "productos":
        return <Productos usuario={usuario} />;
      case "ordenes":
        return <Ordenes usuario={usuario} />;
      case "usuarios":
        return <Usuarios />;
      default:
        return <Tienda usuario={usuario} cambiarPagina={cambiarPagina} />;
    }
  }

  // Estructura de la página: encabezado (menú), contenido principal y pie de página
  return (
    <>
      <header>
        <Navbar usuario={usuario} paginaActual={ruta.pagina} cerrarSesion={salir} />
      </header>
      <main className="container py-4">{mostrarPagina()}</main>
      <Footer />
    </>
  );
}

export default App;
