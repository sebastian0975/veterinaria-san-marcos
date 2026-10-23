import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import Servicios from "./pages/Servicios";
import Citas from "./pages/Citas";
import Contacto from "./pages/Contacto";
import "./App.css";

function App() {
  const [paginaActual, setPaginaActual] = useState("inicio");

  function cambiarPagina(pagina) {
    setPaginaActual(pagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function mostrarPagina() {
    switch (paginaActual) {
      case "servicios":
        return <Servicios cambiarPagina={cambiarPagina} />;

      case "citas":
        return <Citas />;

      case "contacto":
        return <Contacto cambiarPagina={cambiarPagina} />;

      default:
        return <Inicio cambiarPagina={cambiarPagina} />;
    }
  }

  return (
    <>
      <Navbar
        cambiarPagina={cambiarPagina}
        paginaActual={paginaActual}
      />

      <main className="contenido-principal">
        {mostrarPagina()}
      </main>

      <Footer />
    </>
  );
}

export default App;