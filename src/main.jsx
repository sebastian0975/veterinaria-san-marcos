// ============ QUÉ ES ============
// Arranque de React: monta la App en la página.
// ============ SE COMUNICA CON ============
// Recibe de: index.html (div con id root)
// Llama a:   App.jsx, styles/app.css
// ============ DÓNDE ESTÁ ============
// createRoot(...).render -> muestra <App /> dentro de #root
// import de Bootstrap y de styles/app.css -> estilos de toda la app

// [ARRANQUE] Punto de entrada de la aplicación React.
// Carga Bootstrap (base de diseño), la hoja de estilos propia y monta la App en la página.
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./styles/app.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
