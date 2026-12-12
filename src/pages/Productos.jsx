// [PÁGINA - productos] Administración de productos.
// Administrador: crea, edita, elimina y ve el detalle.
// Vendedor: solo ve la lista y el detalle.
import { useState, useEffect } from "react";
import CampoFormulario from "../components/CampoFormulario";
import {
  getProductos,
  getProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../services/api";
import {
  requerido,
  maximo,
  numeroNoNegativo,
  enteroNoNegativo,
  validarFormulario,
} from "../utils/validaciones";

// [VALIDAR - esquema] Reglas de cada campo del producto
const esquemaProducto = {
  nombre: [requerido("El nombre"), maximo(100, "El nombre")],
  descripcion: [maximo(500, "La descripción")],
  precio: [requerido("El precio"), numeroNoNegativo("El precio")],
  stock: [requerido("El stock"), enteroNoNegativo("El stock")],
  imagen: [],
};

const formularioVacio = { nombre: "", descripcion: "", precio: "", stock: "", imagen: "" };

function Productos({ usuario }) {
  const [productos, setProductos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [valores, setValores] = useState(formularioVacio);
  const [tocados, setTocados] = useState({});
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // [ROL] Solo el administrador ve los formularios y botones de cambio
  const esAdmin = usuario && usuario.rol === "ADMIN";

  // [VALIDAR - tiempo real] Errores calculados en cada cambio
  const errores = validarFormulario(valores, esquemaProducto);

  function errorDe(campo) {
    return tocados[campo] ? errores[campo] : "";
  }

  // [LEER - lista] Carga todos los productos
  function cargarProductos() {
    getProductos()
      .then(setProductos)
      .catch((error) => setMensaje(error.message));
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  // [ACTUALIZAR - campo] Guarda lo que escribe el usuario
  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setValores({ ...valores, [name]: value });
    setTocados({ ...tocados, [name]: true });
  }

  // [LEER - uno] Muestra el detalle de un producto
  async function verDetalle(id) {
    try {
      setSeleccionado(await getProducto(id));
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // [CREAR / ACTUALIZAR] Guarda el formulario: crea si no hay producto en edición, actualiza si lo hay
  async function guardar(evento) {
    evento.preventDefault();
    setMensaje("");

    const todos = {};
    Object.keys(esquemaProducto).forEach(function (campo) {
      todos[campo] = true;
    });
    setTocados(todos);

    if (Object.keys(errores).length > 0) {
      return;
    }

    const datos = {
      nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim(),
      precio: Number(valores.precio),
      stock: Number(valores.stock),
      imagen: valores.imagen.trim() || null,
    };

    try {
      if (editandoId) {
        await actualizarProducto(editandoId, datos);
        setMensaje("Producto actualizado.");
      } else {
        await crearProducto(datos);
        setMensaje("Producto creado.");
      }
      limpiarFormulario();
      cargarProductos();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // [ACTUALIZAR - preparar] Copia los datos del producto al formulario para editarlo
  function editar(producto) {
    setEditandoId(producto.id);
    setValores({
      nombre: producto.nombre,
      descripcion: producto.descripcion || "",
      precio: String(producto.precio),
      stock: String(producto.stock),
      imagen: producto.imagen || "",
    });
    setTocados({});
  }

  // Deja el formulario vacío y sale del modo edición
  function limpiarFormulario() {
    setValores(formularioVacio);
    setTocados({});
    setEditandoId(null);
  }

  // [ELIMINAR] Pide confirmación y borra el producto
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
        <section aria-labelledby="titulo-formulario" className="card card-body mb-4">
          <h3 id="titulo-formulario" className="h5">
            {editandoId ? "Editar producto" : "Crear producto"}
          </h3>

          <form onSubmit={guardar} noValidate>
            <div className="row">
              <div className="col-12 col-md-6">
                <CampoFormulario id="nombre" etiqueta="Nombre" name="nombre"
                  value={valores.nombre} onChange={cambiarCampo} error={errorDe("nombre")} />
              </div>
              <div className="col-12 col-md-6">
                <CampoFormulario id="descripcion" etiqueta="Descripción" name="descripcion"
                  value={valores.descripcion} onChange={cambiarCampo} error={errorDe("descripcion")} />
              </div>
              <div className="col-6 col-md-3">
                <CampoFormulario id="precio" ayuda="Número sin puntos, por ejemplo 5990" etiqueta="Precio" name="precio" type="number"
                  value={valores.precio} onChange={cambiarCampo} error={errorDe("precio")} />
              </div>
              <div className="col-6 col-md-3">
                <CampoFormulario id="stock" ayuda="Cantidad entera, por ejemplo 10" etiqueta="Stock" name="stock" type="number"
                  value={valores.stock} onChange={cambiarCampo} error={errorDe("stock")} />
              </div>
              <div className="col-12 col-md-6">
                <CampoFormulario id="imagen" ayuda="Ejemplo: https://sitio.cl/foto.jpg" etiqueta="Imagen (dirección web, opcional)" name="imagen"
                  value={valores.imagen} onChange={cambiarCampo} error={errorDe("imagen")} />
              </div>
            </div>

            <button type="submit" className="btn btn-success">
              {editandoId ? "Guardar cambios" : "Crear producto"}
            </button>
            {editandoId && (
              <button type="button" className="btn btn-secondary ms-2" onClick={limpiarFormulario}>
                Cancelar
              </button>
            )}
          </form>
        </section>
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
                  <button type="button" className="btn btn-primary btn-sm"
                    onClick={() => verDetalle(producto.id)}>
                    Detalle
                  </button>
                  {esAdmin && (
                    <>
                      <button type="button" className="btn btn-warning btn-sm"
                        onClick={() => editar(producto)}>
                        Editar
                      </button>
                      <button type="button" className="btn btn-danger btn-sm"
                        onClick={() => borrar(producto.id)}>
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
