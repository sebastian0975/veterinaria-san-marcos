// ============ QUÉ ES ============
// Página con un producto completo y botón para agregarlo al carrito.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   services/api.js, services/carrito.js
// ============ DÓNDE ESTÁ ============
// useEffect -> getProducto(id) trae el producto desde el backend
// agregar()  -> agregarProducto respeta el stock y actualiza el carrito

// [PÁGINA - detalle de producto] Muestra un producto completo y permite agregarlo al carrito.
// Se abre desde el enlace del nombre en la tienda: #producto/{id}
import { useState, useEffect } from "react";
import { getProducto } from "../services/api";
import { agregarProducto } from "../services/carrito";

function DetalleProducto({ id, carrito, cambiarCarrito }) {
  const [producto, setProducto] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // [LEER - uno] Trae el producto según el id de la dirección.
  // Si el id cambia, App crea el componente de nuevo (key), así empieza sin datos.
  useEffect(() => {
    getProducto(id)
      .then(setProducto)
      .catch((error) => setMensaje(error.message));
  }, [id]);

  // [CARRITO - agregar] Igual que en la tienda: respeta el stock y guarda en localStorage
  function agregar() {
    const resultado = agregarProducto(carrito, producto);
    if (resultado.error) {
      setMensaje(resultado.error);
      return;
    }
    cambiarCarrito(resultado.carrito);
    setMensaje("Producto agregado al carrito.");
  }

  if (!producto) {
    return mensaje ? (
      <div className="alert alert-danger">{mensaje}</div>
    ) : (
      <p>Cargando producto...</p>
    );
  }

  const sinStock = producto.stock === 0;

  return (
    <article className="row g-4">
      <div className="col-12 col-md-6">
        <img
          src={producto.imagen || "/producto-sin-imagen.svg"}
          alt={"Imagen de " + producto.nombre}
          className="img-fluid rounded"
        />
      </div>
      <div className="col-12 col-md-6">
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <p className="fw-bold fs-4">${producto.precio.toLocaleString("es-CL")}</p>
        <p className="text-muted">Stock: {producto.stock}</p>

        {mensaje && <div className="alert alert-info">{mensaje}</div>}

        <button type="button" className="btn btn-success" disabled={sinStock} onClick={agregar}>
          {sinStock ? "Sin stock" : "Agregar al carrito"}
        </button>
        <p className="mt-3">
          <a href="#tienda">Volver a la tienda</a>
        </p>
      </div>
    </article>
  );
}

export default DetalleProducto;
