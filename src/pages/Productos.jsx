// ============ QUÉ ES ============
// Administración de productos: listar, ver detalle, crear, editar y eliminar.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   backend: /productos y /categorias (a través de api.js), components/CampoFormulario.jsx,
//            services/api.js, utils/validaciones.js
// ============ DÓNDE ESTÁ ============
// esAdmin         -> solo el administrador ve los botones de cambio
// cargarProductos() -> lee la lista
// verDetalle()    -> lee un producto
// guardar()       -> crea o actualiza según el formulario
// editar()        -> copia el producto al formulario
// borrar()        -> elimina el producto
// stock crítico   -> etiqueta cuando el stock llega al límite

// [PÁGINA - productos] Administración de productos.
// Administrador: crea, edita, elimina y ve el detalle.
// Vendedor: solo ve la lista y el detalle.
import { useState, useEffect } from "react";
import CampoFormulario from "../components/CampoFormulario";
import {
  getProductos,
  getProducto,
  getCategorias,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../services/api";
import {
  requerido,
  maximo,
  rangoLargo,
  enteroNoNegativo,
  validarFormulario,
} from "../utils/validaciones";

// [VALIDAR - esquema] Reglas de cada campo del producto
const esquemaProducto = {
  codigo: [requerido("El código"), rangoLargo(3, 50, "El código")],
  nombre: [requerido("El nombre"), maximo(100, "El nombre")],
  descripcion: [maximo(500, "La descripción")],
  precio: [requerido("El precio"), enteroNoNegativo("El precio")],
  stock: [requerido("El stock"), enteroNoNegativo("El stock")],
  stockCritico: [enteroNoNegativo("El stock crítico")],
  categoria: [requerido("La categoría")],
  imagen: [],
};

const formularioVacio = {
  codigo: "", nombre: "", descripcion: "", precio: "", stock: "",
  stockCritico: "", categoria: "", imagen: "",
};

function Productos({ usuario }) {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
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
    // [LEER - lista] Las categorías se usan en la lista desplegable del formulario
    getCategorias()
      .then(setCategorias)
      .catch((error) => setMensaje(error.message));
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
      codigo: valores.codigo.trim(),
      nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim(),
      precio: Number(valores.precio),
      stock: Number(valores.stock),
      stockCritico: Number(valores.stockCritico || 0),
      categoria: { id: Number(valores.categoria) },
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
      codigo: producto.codigo || "",
      nombre: producto.nombre,
      descripcion: producto.descripcion || "",
      precio: String(producto.precio),
      stock: String(producto.stock),
      stockCritico: String(producto.stockCritico),
      categoria: producto.categoria ? String(producto.categoria.id) : "",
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
              <div className="col-12 col-md-4">
                <CampoFormulario id="codigo" ayuda="Mínimo 3 caracteres, por ejemplo ALI001" etiqueta="Código" name="codigo"
                  value={valores.codigo} onChange={cambiarCampo} error={errorDe("codigo")} />
              </div>
              <div className="col-12 col-md-4">
                <CampoFormulario id="nombre" etiqueta="Nombre" name="nombre"
                  value={valores.nombre} onChange={cambiarCampo} error={errorDe("nombre")} />
              </div>
              <div className="col-12 col-md-4">
                <CampoFormulario id="categoria" etiqueta="Categoría" name="categoria"
                  opciones={categorias.map((c) => ({ valor: String(c.id), texto: c.nombre }))}
                  marcador="Seleccione una categoría"
                  value={valores.categoria} onChange={cambiarCampo} error={errorDe("categoria")} />
              </div>
              <div className="col-12">
                <CampoFormulario id="descripcion" etiqueta="Descripción" name="descripcion"
                  value={valores.descripcion} onChange={cambiarCampo} error={errorDe("descripcion")} />
              </div>
              <div className="col-6 col-md-3">
                <CampoFormulario id="precio" ayuda="Número sin puntos, por ejemplo 5990" etiqueta="Precio" name="precio" type="number" step="any"
                  value={valores.precio} onChange={cambiarCampo} error={errorDe("precio")} />
              </div>
              <div className="col-6 col-md-3">
                <CampoFormulario id="stock" ayuda="Cantidad entera, por ejemplo 10" etiqueta="Stock" name="stock" type="number"
                  value={valores.stock} onChange={cambiarCampo} error={errorDe("stock")} />
              </div>
              <div className="col-6 col-md-3">
                <CampoFormulario id="stockCritico" ayuda="Opcional. Avisa cuando el stock llegue a este número" etiqueta="Stock crítico" name="stockCritico" type="number"
                  value={valores.stockCritico} onChange={cambiarCampo} error={errorDe("stockCritico")} />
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
              <th>Código</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.codigo}</td>
                <td>{producto.nombre}</td>
                <td>{producto.categoria ? producto.categoria.nombre : ""}</td>
                <td>${producto.precio.toLocaleString("es-CL")}</td>
                <td>
                  {producto.stock}
                  {/* [STOCK CRÍTICO] Alerta cuando el stock es igual o menor al stock crítico */}
                  {producto.stockCritico > 0 && producto.stock <= producto.stockCritico && (
                    <span className="badge bg-danger ms-2">Stock crítico</span>
                  )}
                </td>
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
            <p>Código: {seleccionado.codigo}</p>
            <p>Categoría: {seleccionado.categoria ? seleccionado.categoria.nombre : ""}</p>
            <p>Stock: {seleccionado.stock}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Productos;
