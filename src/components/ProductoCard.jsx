function ProductoCard({ producto, onAgregar }) {
  const sinStock = producto.stock === 0;

  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>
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
    </div>
  );
}

export default ProductoCard;
