// ============ QUÉ ES ============
// Página principal: lista de productos y carrito de compras.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   backend: GET /productos y POST /ordenes (a través de api.js),
//            components/ProductoCard.jsx, services/api.js, services/carrito.js
// ============ DÓNDE ESTÁ ============
// useEffect -> getProductos() carga los productos
// agregar()  -> suma un producto al carrito (respeta el stock)
// quitar()   -> saca un producto del carrito
// comprar()  -> crearOrden() envía el carrito al backend

// [PÁGINA - tienda] Muestra los productos y el carrito de compras.
// La lógica del carrito está en services/carrito.js; aquí solo se dibuja y se llama a esas funciones.
import { useState, useEffect } from "react";
import ProductoCard from "../components/ProductoCard";
import { getProductos, crearOrden } from "../services/api";
import {
  agregarProducto,
  quitarProducto,
  calcularTotal,
} from "../services/carrito";

function Tienda({ usuario, cambiarPagina, carrito, cambiarCarrito }) {
  const [productos, setProductos] = useState([]);
  const [mensaje, setMensaje] = useState("");

  // [LEER - lista] Al abrir la tienda se cargan los productos desde el backend
  useEffect(() => {
    getProductos()
      .then(setProductos)
      .catch((error) => setMensaje(error.message));
  }, []);

  // [CARRITO - agregar] Suma una unidad, respetando el stock
  function agregar(producto) {
    const resultado = agregarProducto(carrito, producto);
    if (resultado.error) {
      setMensaje(resultado.error);
      return;
    }
    cambiarCarrito(resultado.carrito);
    setMensaje("");
  }

  // [CARRITO - quitar] Saca un producto del carrito
  function quitar(id) {
    cambiarCarrito(quitarProducto(carrito, id));
  }

  // [CREAR - compra] Envía el carrito al backend. El backend calcula el total y descuenta el stock.
  async function comprar() {
    if (!usuario) {
      cambiarPagina("login"); // para comprar hay que iniciar sesión
      return;
    }

    const items = carrito.map((item) => ({
      productoId: item.producto.id,
      cantidad: item.cantidad,
    }));

    try {
      await crearOrden(items);
      cambiarCarrito([]);
      setMensaje("Compra realizada con éxito.");
      setProductos(await getProductos()); // refresca el stock
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div>
      <h2 className="mb-3">Tienda</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      <section aria-labelledby="titulo-productos">
        <h3 id="titulo-productos" className="h4 mb-3">Productos</h3>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
          {productos.map((producto) => (
            <div className="col" key={producto.id}>
              <ProductoCard producto={producto} onAgregar={agregar} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="titulo-carrito" className="mt-4">
        <h3 id="titulo-carrito" className="h4">Carrito</h3>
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
                    <td>${(item.producto.precio * item.cantidad).toLocaleString("es-CL")}</td>
                    <td>
                      <button type="button" className="btn btn-danger btn-sm"
                        onClick={() => quitar(item.producto.id)}>
                        Quitar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fw-bold">Total: ${calcularTotal(carrito).toLocaleString("es-CL")}</p>
            <button type="button" className="btn btn-success" onClick={comprar}>
              Comprar
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Tienda;
