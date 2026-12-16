// ============ QUÉ ES ============
// Tarjeta que muestra UN producto en la tienda.
// ============ SE COMUNICA CON ============
// Recibe de: pages/Tienda.jsx
// Llama a:   nada (el botón avisa a Tienda.jsx con onAgregar)
// ============ DÓNDE ESTÁ ============
// sinStock -> desactiva el botón cuando el stock es 0
// enlace #producto/id -> abre el detalle del producto

// [VISTA - tarjeta de producto] Muestra UN producto dentro de la tienda.
// Props:
//   producto   -> objeto con id, nombre, descripcion, precio, stock e imagen
//   onAgregar  -> función que se llama al presionar "Agregar al carrito"
function ProductoCard({ producto, onAgregar }) {
  const sinStock = producto.stock === 0;

  return (
    <article className="card h-100 tarjeta-producto">
      <img
        src={producto.imagen || "/producto-sin-imagen.svg"}
        alt={"Imagen de " + producto.nombre}
        className="card-img-top producto-imagen"
      />
      <div className="card-body d-flex flex-column">
        <h3 className="h5 card-title">
          {/* Enlace a la página de detalle del producto */}
          <a href={"#producto/" + producto.id}>{producto.nombre}</a>
        </h3>
        <p className="card-text">{producto.descripcion}</p>
        <p className="fw-bold">${producto.precio.toLocaleString("es-CL")}</p>
        <p className="text-muted">Stock: {producto.stock}</p>

        <button
          type="button"
          className="btn btn-success mt-auto"
          disabled={sinStock}
          onClick={() => onAgregar(producto)}
        >
          {sinStock ? "Sin stock" : "Agregar al carrito"}
        </button>
      </div>
    </article>
  );
}

export default ProductoCard;
