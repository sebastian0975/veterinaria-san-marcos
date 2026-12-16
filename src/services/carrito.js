// ============ QUÉ ES ============
// Funciones del carrito de compras. Se guarda en localStorage.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx, pages/DetalleProducto.jsx, pages/Tienda.jsx
// Llama a:   localStorage del navegador
// ============ DÓNDE ESTÁ ============
// leerCarrito() / guardarCarrito() -> leer y guardar en localStorage
// agregarProducto() -> suma una unidad (respeta el stock)
// quitarProducto()  -> saca un producto
// calcularTotal()   -> precio x cantidad de cada producto

// [CARRITO] Funciones del carrito de compras.
// El carrito se guarda en localStorage para que no se pierda al recargar la página.
// Estas funciones NO cambian el carrito original: devuelven uno nuevo (más fácil de probar).

// Nombre con el que se guarda el carrito en el navegador
const CLAVE_CARRITO = "carritoVeterinaria";

// [CARRITO - leer] Lee el carrito guardado. Si no hay nada o está dañado, devuelve []
export function leerCarrito() {
  try {
    const guardado = localStorage.getItem(CLAVE_CARRITO);
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

// [CARRITO - guardar] Guarda el carrito en localStorage
export function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

// [CARRITO - agregar] Suma una unidad del producto.
// Devuelve { carrito, error }. Si no hay stock suficiente, el carrito queda igual y error trae el mensaje.
export function agregarProducto(carrito, producto) {
  const existente = carrito.find((item) => item.producto.id === producto.id);
  const cantidadActual = existente ? existente.cantidad : 0;

  if (cantidadActual >= producto.stock) {
    return { carrito: carrito, error: "No hay más stock de " + producto.nombre + "." };
  }

  const nuevo = existente
    ? carrito.map((item) =>
        item.producto.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    : [...carrito, { producto: producto, cantidad: 1 }];

  return { carrito: nuevo, error: "" };
}

// [CARRITO - quitar] Saca un producto del carrito según su id
export function quitarProducto(carrito, id) {
  return carrito.filter((item) => item.producto.id !== id);
}

// [CARRITO - total] Suma precio x cantidad de cada producto
export function calcularTotal(carrito) {
  return carrito.reduce((suma, item) => suma + item.producto.precio * item.cantidad, 0);
}
