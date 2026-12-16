// ============ QUÉ ES ============
// Todas las llamadas al backend (fetch). Aquí está el CRUD de cada recurso.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx, pages/DetalleProducto.jsx, pages/Login.jsx, pages/Ordenes.jsx,
//            pages/Productos.jsx, pages/Registro.jsx, pages/Tienda.jsx, pages/Usuarios.jsx
// Llama a:   backend: http://localhost:8080/api/v1, services/sesion.js
// ============ DÓNDE ESTÁ ============
// pedir()        -> función base: arma la petición y agrega el token Bearer
// login / registrar / renovarToken -> sesión
// getProductos, getProducto, crearProducto, actualizarProducto, eliminarProducto
// getCategorias
// getOrdenes, getOrden, crearOrden, actualizarOrden, eliminarOrden
// getUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario

// [SERVICIO - API] Todas las llamadas al backend pasan por este archivo.
// Cada función corresponde a una acción CRUD (crear, leer, actualizar, eliminar).
import { obtenerSesion } from "./sesion.js";

const URL_API = "http://localhost:8080/api/v1";

// [COMUNICACIÓN] Función base: arma la petición, agrega el token y lee la respuesta.
// metodo: GET, POST, PUT o DELETE
// datos:  objeto que se envía en el cuerpo (en JSON)
async function pedir(ruta, metodo = "GET", datos = null) {
  const cabeceras = { "Content-Type": "application/json" };

  // Si hay sesión guardada, se envía el token en la cabecera Authorization
  const sesion = obtenerSesion();
  if (sesion) {
    cabeceras.Authorization = "Bearer " + sesion.token;
  }

  const opciones = { method: metodo, headers: cabeceras };
  if (datos) {
    opciones.body = JSON.stringify(datos);
  }

  const respuesta = await fetch(URL_API + ruta, opciones);

  // Si el backend responde error, mostramos su mensaje
  if (!respuesta.ok) {
    let mensaje = "Error " + respuesta.status;
    try {
      const error = await respuesta.json();
      if (error.message) {
        mensaje = error.message;
      }
    } catch {
      // La respuesta no tenía JSON: se queda el mensaje por defecto
    }
    throw new Error(mensaje);
  }

  // 204 No Content (eliminar) no trae datos
  if (respuesta.status === 204) {
    return null;
  }
  return respuesta.json();
}

// ---------- SESIÓN ----------

// [SESIÓN - iniciar] Envía correo y contraseña; devuelve token, nombre, correo y rol
export function login(email, password) {
  return pedir("/auth/login", "POST", { email, password });
}

// [CREAR - registro] Crea una cuenta de cliente con todos sus datos personales
// datos: { run, nombre, apellidos, email, password, region, comuna, direccion }
export function registrar(datos) {
  return pedir("/auth/registro", "POST", datos);
}

// [SESIÓN - renovar] Pide un token nuevo con el token actual
export function renovarToken() {
  return pedir("/auth/renovar", "POST");
}

// ---------- PRODUCTOS ----------

// [LEER - lista] Trae todos los productos
export function getProductos() {
  return pedir("/productos");
}

// [LEER - uno] Trae un producto por id
export function getProducto(id) {
  return pedir("/productos/" + id);
}

// [CREAR] Crea un producto nuevo (solo administrador)
export function crearProducto(producto) {
  return pedir("/productos", "POST", producto);
}

// [ACTUALIZAR] Cambia los datos de un producto (solo administrador)
export function actualizarProducto(id, producto) {
  return pedir("/productos/" + id, "PUT", producto);
}

// [ELIMINAR] Borra un producto (solo administrador)
export function eliminarProducto(id) {
  return pedir("/productos/" + id, "DELETE");
}

// ---------- CATEGORÍAS ----------

// [LEER - lista] Trae todas las categorías de productos
export function getCategorias() {
  return pedir("/categorias");
}

// ---------- ÓRDENES ----------

// [LEER - lista] Trae todas las órdenes (administrador y vendedor)
export function getOrdenes() {
  return pedir("/ordenes");
}

// [LEER - uno] Trae una orden con sus productos
export function getOrden(id) {
  return pedir("/ordenes/" + id);
}

// [CREAR] Compra: envía los productos del carrito (cliente y administrador)
export function crearOrden(items) {
  return pedir("/ordenes", "POST", { items });
}

// [ACTUALIZAR] Reemplaza los productos de una orden (solo administrador)
export function actualizarOrden(id, items) {
  return pedir("/ordenes/" + id, "PUT", { items });
}

// [ELIMINAR] Borra una orden (solo administrador)
export function eliminarOrden(id) {
  return pedir("/ordenes/" + id, "DELETE");
}

// ---------- USUARIOS ----------

// [LEER - lista] Trae todos los usuarios (solo administrador)
export function getUsuarios() {
  return pedir("/usuarios");
}

// [CREAR] Crea un usuario y elige su tipo (solo administrador)
export function crearUsuario(datos) {
  return pedir("/usuarios", "POST", datos);
}

// [ACTUALIZAR] Cambia los datos personales de un usuario (solo administrador)
export function actualizarUsuario(id, datos) {
  return pedir("/usuarios/" + id, "PUT", datos);
}

// [ELIMINAR] Borra un usuario (solo administrador)
export function eliminarUsuario(id) {
  return pedir("/usuarios/" + id, "DELETE");
}
