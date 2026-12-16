// ============ QUÉ ES ============
// Define qué páginas puede ver cada rol (ADMIN, VENDEDOR, CLIENTE).
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx, components/Navbar.jsx
// Llama a:   nadie (no usa otros archivos)
// ============ DÓNDE ESTÁ ============
// paginasPorRol     -> tabla de rol y páginas
// paginasPermitidas() -> páginas de un rol
// puedeVer()        -> true si el rol puede ver esa página
// paginaInicial()   -> primera página de un rol

// Páginas que puede ver cada rol
const paginasPorRol = {
  ADMIN: ["tienda", "productos", "ordenes", "usuarios"],
  VENDEDOR: ["productos", "ordenes"],
  CLIENTE: ["tienda"],
};

// Si no hay rol (visitante) solo se ve la tienda
export function paginasPermitidas(rol) {
  if (!rol) {
    return ["tienda"];
  }
  return paginasPorRol[rol] || ["tienda"];
}

export function puedeVer(rol, pagina) {
  return paginasPermitidas(rol).includes(pagina);
}

export function paginaInicial(rol) {
  return paginasPermitidas(rol)[0];
}
