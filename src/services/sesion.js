// ============ QUÉ ES ============
// Guarda, lee y borra la sesión del usuario (así sobrevive al recargar).
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx, services/api.js
// Llama a:   sessionStorage del navegador
// ============ DÓNDE ESTÁ ============
// guardarSesion() / obtenerSesion() / cerrarSesion()

// La sesión se guarda en sessionStorage para que no se pierda al recargar la página
const CLAVE = "sesionVeterinaria";

export function guardarSesion(datos) {
  sessionStorage.setItem(CLAVE, JSON.stringify(datos));
}

export function obtenerSesion() {
  const guardada = sessionStorage.getItem(CLAVE);
  if (guardada === null) {
    return null;
  }
  return JSON.parse(guardada);
}

export function cerrarSesion() {
  sessionStorage.removeItem(CLAVE);
}
