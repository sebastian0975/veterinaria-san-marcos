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
