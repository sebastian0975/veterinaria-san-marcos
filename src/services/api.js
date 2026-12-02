import { obtenerSesion } from "./sesion.js";

const URL_API = "http://localhost:8080/api/v1";

// Hace todas las llamadas al backend con fetch
async function pedir(ruta, metodo = "GET", datos = null) {
  const cabeceras = { "Content-Type": "application/json" };

  // Si hay sesión, se envía el token
  const sesion = obtenerSesion();
  if (sesion) {
    cabeceras.Authorization = "Bearer " + sesion.token;
  }

  const opciones = { method: metodo, headers: cabeceras };
  if (datos) {
    opciones.body = JSON.stringify(datos);
  }

  const respuesta = await fetch(URL_API + ruta, opciones);

  if (!respuesta.ok) {
    let mensaje = "Error " + respuesta.status;
    try {
      const error = await respuesta.json();
      if (error.message) {
        mensaje = error.message;
      }
    } catch {
      // La respuesta no tenía JSON, se queda el mensaje por defecto
    }
    throw new Error(mensaje);
  }

  if (respuesta.status === 204) {
    return null;
  }
  return respuesta.json();
}

// Autenticación
export function login(email, password) {
  return pedir("/auth/login", "POST", { email, password });
}

export function registrar(nombre, email, password) {
  return pedir("/auth/registro", "POST", { nombre, email, password });
}

export function renovarToken() {
  return pedir("/auth/renovar", "POST");
}

// Productos
export function getProductos() {
  return pedir("/productos");
}

export function getProducto(id) {
  return pedir("/productos/" + id);
}

export function crearProducto(producto) {
  return pedir("/productos", "POST", producto);
}

export function actualizarProducto(id, producto) {
  return pedir("/productos/" + id, "PUT", producto);
}

export function eliminarProducto(id) {
  return pedir("/productos/" + id, "DELETE");
}

// Órdenes
export function getOrdenes() {
  return pedir("/ordenes");
}

export function getOrden(id) {
  return pedir("/ordenes/" + id);
}

export function crearOrden(items) {
  return pedir("/ordenes", "POST", { items });
}

// Usuarios
export function getUsuarios() {
  return pedir("/usuarios");
}