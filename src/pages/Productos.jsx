import { useState, useEffect } from "react";
import {
  getProductos,
  getProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../services/api";

const formularioVacio = { nombre: "", descripcion: "", precio: "", stock: "" };

function Productos({ usuario }) {
  const [productos, setProductos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // Solo el administrador puede crear, editar y eliminar
  const esAdmin = usuario && usuario.rol === "ADMIN";

  function cargarProductos() {
    getProductos()
      .then(setProductos)
      .catch((error) => setMensaje(error.message));
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  function cambiarCampo(evento) {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
  }

  async function verDetalle(id) {
    try {
      setSeleccionado(await getProducto(id));
    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function guardar(evento) {
    evento.preventDefault();

    if (!formulario.nombre.trim() || formulario.precio === "" || formulario.stock === "") {
      setMensaje("Completa nombre, precio y stock.");
      return;
    }

    const datos = {
      nombre: formulario.nombre.trim(),
      descripcion: formulario.descripcion.trim(),
      precio: Number(formulario.precio),
      stock: Number(formulario.stock),
    };

    try {
      if (editandoId) {
        await actualizarProducto(editandoId, datos);
        setMensaje("Producto actualizado.");
      } else {
        await crearProducto(datos);
        setMensaje("Producto creado.");
      }
      setFormulario(formularioVacio);
      setEditandoId(null);
      cargarProductos();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  function editar(producto) {
    setEditandoId(producto.id);
    setFormulario({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
    });
  }

  async function borrar(id) {
    if (!window.confirm("¿Seguro que quieres eliminar este producto?")) {
      return;
    }
    try {
      await eliminarProducto(id);
      setMensaje("Producto eliminado.");
      setSeleccionado(null);
      cargarProductos();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div>
      <h2 className="mb-3">Productos</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      {esAdmin && (
        <form className="row g-2 mb-4" onSubmit={guardar} noValidate>
          <div className="col-12 col-md-3">
            <input
              name="nombre"
              className="form-control"
              placeholder="Nombre"
              value={formulario.nombre}
              onChange={cambiarCampo}
            />
          </div>
          <div className="col-12 col-md-3">
            <input
              name="descripcion"
              className="form-control"
              placeholder="Descripción"
              value={formulario.descripcion}
              onChange={cambiarCampo}
            />
          </div>
          <div className="col-6 col-md-2">
            <input
              name="precio"
              type="number"
              className="form-control"
              placeholder="Precio"
              value={formulario.precio}
              onChange={cambiarCampo}
            />
          </div>
          <div className="col-6 col-md-2">
            <input
              name="stock"
              type="number"
              className="form-control"
              placeholder="Stock"
              value={formulario.stock}
              onChange={cambiarCampo}
            />
          </div>
          <div className="col-12 col-md-2">
            <button type="submit" className="btn btn-success w-100">
              {editandoId ? "Guardar cambios" : "Crear producto"}
            </button>
          </div>
        </form>
      )}

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>${producto.precio.toLocaleString("es-CL")}</td>
                <td>{producto.stock}</td>
                <td className="d-flex flex-wrap gap-1">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => verDetalle(producto.id)}
                  >
                    Detalle
                  </button>
                  {esAdmin && (
                    <>
                      <button
                        type="button"
                        className="btn btn-warning btn-sm"
                        onClick={() => editar(producto)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => borrar(producto.id)}
                      >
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

      {seleccionado && (
        <div className="card mt-3">
          <div className="card-body">
            <h5 className="card-title">{seleccionado.nombre}</h5>
            <p className="card-text">{seleccionado.descripcion}</p>
            <p>Precio: ${seleccionado.precio.toLocaleString("es-CL")}</p>
            <p>Stock: {seleccionado.stock}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Productos;
