// ============ QUÉ ES ============
// Lista de órdenes con su detalle; el administrador también edita y elimina.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   backend: /ordenes (a través de api.js), components/CampoFormulario.jsx, services/api.js
// ============ DÓNDE ESTÁ ============
// cargarOrdenes()  -> lee la lista
// verDetalle()     -> lee una orden con sus productos
// iniciarEdicion() / cambiarCantidad() -> preparan el formulario de cantidades
// guardarEdicion() -> valida y actualiza la orden
// borrar()         -> elimina la orden (el stock vuelve)

// [PÁGINA - órdenes] Lista de órdenes y su detalle.
// Vendedor y administrador: ven la lista y el detalle.
// Administrador: además puede editar las cantidades de una orden y eliminarla.
import { useState, useEffect } from "react";
import CampoFormulario from "../components/CampoFormulario";
import { getOrdenes, getOrden, actualizarOrden, eliminarOrden } from "../services/api";

function Ordenes({ usuario }) {
  const [ordenes, setOrdenes] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [editando, setEditando] = useState(null); // { id, lineas: [{ productoId, nombre, cantidad }] }
  const [mensaje, setMensaje] = useState("");

  // [ROL] Solo el administrador puede editar o eliminar
  const esAdmin = usuario && usuario.rol === "ADMIN";

  // [LEER - lista] Carga todas las órdenes
  function cargarOrdenes() {
    getOrdenes()
      .then(setOrdenes)
      .catch((error) => setMensaje(error.message));
  }

  useEffect(() => {
    cargarOrdenes();
  }, []);

  // [LEER - uno] Muestra el detalle de una orden
  async function verDetalle(id) {
    try {
      setSeleccionada(await getOrden(id));
      setEditando(null);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // [ACTUALIZAR - preparar] Copia los productos de la orden a un formulario de cantidades
  async function iniciarEdicion(id) {
    try {
      const orden = await getOrden(id);
      setSeleccionada(orden);
      setEditando({
        id: orden.id,
        lineas: orden.detalles.map((detalle) => ({
          productoId: detalle.producto.id,
          nombre: detalle.producto.nombre,
          cantidad: String(detalle.cantidad),
        })),
      });
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // [ACTUALIZAR - campo] Cambia la cantidad de una línea del formulario
  function cambiarCantidad(indice, valor) {
    const nuevas = editando.lineas.map((linea, i) =>
      i === indice ? { ...linea, cantidad: valor } : linea
    );
    setEditando({ ...editando, lineas: nuevas });
  }

  // [ACTUALIZAR - guardar] Valida las cantidades y envía la orden actualizada.
  // Una cantidad 0 saca el producto de la orden.
  async function guardarEdicion(evento) {
    evento.preventDefault();
    setMensaje("");

    // [VALIDAR] Cada cantidad debe ser un entero mayor o igual a 0
    const cantidadInvalida = editando.lineas.some(function (linea) {
      const numero = Number(linea.cantidad);
      return !Number.isInteger(numero) || numero < 0;
    });
    if (cantidadInvalida) {
      setMensaje("Las cantidades deben ser números enteros mayores o iguales a 0.");
      return;
    }

    const items = editando.lineas
      .filter((linea) => Number(linea.cantidad) > 0)
      .map((linea) => ({ productoId: linea.productoId, cantidad: Number(linea.cantidad) }));

    if (items.length === 0) {
      setMensaje("La orden debe tener al menos un producto.");
      return;
    }

    try {
      const actualizada = await actualizarOrden(editando.id, items);
      setSeleccionada(actualizada);
      setEditando(null);
      setMensaje("Orden actualizada.");
      cargarOrdenes();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // [ELIMINAR] Pide confirmación y borra la orden (el stock vuelve a los productos)
  async function borrar(id) {
    if (!window.confirm("¿Seguro que quieres eliminar esta orden?")) {
      return;
    }
    try {
      await eliminarOrden(id);
      setMensaje("Orden eliminada.");
      setSeleccionada(null);
      setEditando(null);
      cargarOrdenes();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div>
      <h2 className="mb-3">Órdenes</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>N°</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ordenes.map((orden) => (
              <tr key={orden.id}>
                <td>{orden.id}</td>
                <td>{orden.fecha.substring(0, 10)}</td>
                <td>{orden.usuario.nombre}</td>
                <td>${orden.total.toLocaleString("es-CL")}</td>
                <td className="d-flex flex-wrap gap-1">
                  <button type="button" className="btn btn-primary btn-sm"
                    onClick={() => verDetalle(orden.id)}>
                    Detalle
                  </button>
                  {esAdmin && (
                    <>
                      <button type="button" className="btn btn-warning btn-sm"
                        onClick={() => iniciarEdicion(orden.id)}>
                        Editar
                      </button>
                      <button type="button" className="btn btn-danger btn-sm"
                        onClick={() => borrar(orden.id)}>
                        Eliminar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editando && (
        <section aria-labelledby="titulo-editar-orden" className="card card-body mt-3">
          <h3 id="titulo-editar-orden" className="h5">Editar orden N° {editando.id}</h3>
          <p className="text-muted">Pon 0 en la cantidad para quitar un producto.</p>
          <form onSubmit={guardarEdicion} noValidate>
            {editando.lineas.map((linea, indice) => (
              <CampoFormulario
                key={linea.productoId}
                id={"cantidad-" + linea.productoId}
                etiqueta={linea.nombre}
                type="number"
                min="0"
                value={linea.cantidad}
                onChange={(evento) => cambiarCantidad(indice, evento.target.value)}
              />
            ))}
            <button type="submit" className="btn btn-success">Guardar cambios</button>
            <button type="button" className="btn btn-secondary ms-2"
              onClick={() => setEditando(null)}>
              Cancelar
            </button>
          </form>
        </section>
      )}

      {seleccionada && !editando && (
        <div className="card mt-3">
          <div className="card-body">
            <h5 className="card-title">Orden N° {seleccionada.id}</h5>
            <ul>
              {seleccionada.detalles.map((detalle) => (
                <li key={detalle.id}>
                  {detalle.producto.nombre} - {detalle.cantidad} x $
                  {detalle.precioUnitario.toLocaleString("es-CL")}
                </li>
              ))}
            </ul>
            <p className="fw-bold">Total: ${seleccionada.total.toLocaleString("es-CL")}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ordenes;
