import { useState, useEffect } from "react";
import ProductoCard from "../components/ProductoCard";
import { getProductos, crearOrden } from "../services/api";

function Tienda({ usuario, cambiarPagina }) {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    getProductos()
      .then(setProductos)
      .catch((error) => setMensaje(error.message));
  }, []);

  function agregarAlCarrito(producto) {
    const existente = carrito.find((item) => item.producto.id === producto.id);

    if (existente) {
      if (existente.cantidad >= producto.stock) {
        setMensaje("No hay más stock de " + producto.nombre);
        return;
      }
      setCarrito(
        carrito.map((item) =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito([...carrito, { producto: producto, cantidad: 1 }]);
    }
    setMensaje("");
  }

  function quitarDelCarrito(id) {
    setCarrito(carrito.filter((item) => item.producto.id !== id));
  }

  const total = carrito.reduce(
    (suma, item) => suma + item.producto.precio * item.cantidad,
    0
  );

  async function comprar() {
    // Para comprar hay que haber iniciado sesión
    if (!usuario) {
      cambiarPagina("login");
      return;
    }

    const items = carrito.map((item) => ({
      productoId: item.producto.id,
      cantidad: item.cantidad,
    }));

    try {
      await crearOrden(items);
      setCarrito([]);
      setMensaje("Compra realizada con éxito.");
      setProductos(await getProductos());
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div>
      <h2 className="mb-3">Tienda</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
        {productos.map((producto) => (
          <div className="col" key={producto.id}>
            <ProductoCard producto={producto} onAgregar={agregarAlCarrito} />
          </div>
        ))}
      </div>

      <h3 className="mt-4">Carrito</h3>
      {carrito.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.producto.id}>
                  <td>{item.producto.nombre}</td>
                  <td>{item.cantidad}</td>
                  <td>
                    ${(item.producto.precio * item.cantidad).toLocaleString("es-CL")}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => quitarDelCarrito(item.producto.id)}
                    >
                      Quitar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fw-bold">Total: ${total.toLocaleString("es-CL")}</p>
          <button type="button" className="btn btn-success" onClick={comprar}>
            Comprar
          </button>
        </div>
      )}
    </div>
  );
}

export default Tienda;
