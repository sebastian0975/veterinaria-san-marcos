// ============ QUÉ ES ============
// Navegación sin librerías: la página se guarda en la dirección (#pagina).
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   window.location.hash
// ============ DÓNDE ESTÁ ============
// PAGINAS_PUBLICAS / PAGINAS_PRIVADAS / PAGINAS_CONOCIDAS -> listas de páginas
// leerRuta() -> separa la dirección en página e id

// [RUTAS] Navegación sin librerías externas: la página se guarda en la dirección (hash).
// Ejemplos:  #tienda   #producto/3   #blog/1   #contacto   #productos

// Páginas que cualquier visitante puede ver (sin iniciar sesión)
export const PAGINAS_PUBLICAS = ["tienda", "producto", "nosotros", "blog", "contacto", "login", "registro"];

// Páginas que solo ven ciertos roles (ver services/permisos.js)
export const PAGINAS_PRIVADAS = ["productos", "ordenes", "usuarios"];

// Todas las páginas que existen en la aplicación
export const PAGINAS_CONOCIDAS = [...PAGINAS_PUBLICAS, ...PAGINAS_PRIVADAS];

// [RUTA - leer] Separa la dirección en página e id.
// "#producto/3" -> { pagina: "producto", id: "3" }
// "" (sin dirección) -> { pagina: "tienda", id: null }
export function leerRuta() {
  const texto = window.location.hash.replace("#", "");
  const partes = texto.split("/");
  return {
    pagina: partes[0] || "tienda",
    id: partes[1] || null,
  };
}
