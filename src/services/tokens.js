// ============ QUÉ ES ============
// Revisa si el token JWT ya venció, sin llamar al backend.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   nadie (no usa otros archivos)
// ============ DÓNDE ESTÁ ============
// leerPayload() -> abre la parte del medio del token
// tokenVencido() -> true si la fecha exp ya pasó

// [SESIÓN - token] Revisa si el token JWT ya venció, sin llamar al backend.
// Un JWT tiene 3 partes separadas por puntos. La parte del medio (payload) trae la fecha "exp".

// [SESIÓN - leer payload] Convierte la parte del medio del token en un objeto
function leerPayload(token) {
  const partes = token.split(".");
  const base64 = partes[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(base64));
}

// [SESIÓN - vencido] Devuelve true si la fecha "exp" ya pasó (o si el token no se puede leer)
export function tokenVencido(token) {
  try {
    const payload = leerPayload(token);
    if (!payload.exp) {
      return true;
    }
    // exp viene en segundos y Date.now() en milisegundos
    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}
