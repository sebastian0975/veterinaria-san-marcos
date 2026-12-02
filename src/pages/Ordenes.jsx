import { useState, useEffect } from "react";
import { getOrdenes, getOrden } from "../services/api";

function Ordenes() {
  const [ordenes, setOrdenes] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    getOrdenes()
      .then(setOrdenes)
      .catch((error) => setMensaje(error.message));
  }, []);

  async function verDetalle(id) {
    try {
      setSeleccionada(await getOrden(id));
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div>
      <h2 className="mb-3">Órdenes</h2>

      {mensaje && <div className="alert alert-danger">{mensaje}</div>}

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>N°</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {ordenes.map((orden) => (
              <tr key={orden.id}>
                <td>{orden.id}</td>
                <td>{orden.fecha.substring(0, 10)}</td>
                <td>{orden.usuario.nombre}</td>
                <td>${orden.total.toLocaleString("es-CL")}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => verDetalle(orden.id)}
                  >
                    Detalle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {seleccionada && (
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
            <p className="fw-bold">
              Total: ${seleccionada.total.toLocaleString("es-CL")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ordenes;
