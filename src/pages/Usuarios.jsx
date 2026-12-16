// ============ QUÉ ES ============
// Administración de usuarios (solo administrador): listar, crear, editar y eliminar.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   backend: /usuarios (a través de api.js), components/CampoFormulario.jsx, data/zonas.js,
//            services/api.js, utils/validaciones.js
// ============ DÓNDE ESTÁ ============
// cargarUsuarios() -> lee la lista
// abrirNuevo()     -> formulario vacío para crear
// editar()         -> copia el usuario al formulario
// cambiarCampo()   -> si cambia la región, se borra la comuna
// guardar()        -> crea o actualiza
// borrar()         -> elimina (si tiene órdenes, el backend responde 409)

// [PÁGINA - usuarios] Administración de usuarios (solo administrador).
// Permite: listar, crear (botón Nuevo usuario), editar y eliminar.
// El RUN y la contraseña no se cambian al editar.
import { useState, useEffect } from "react";
import CampoFormulario from "../components/CampoFormulario";
import {
  getUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../services/api";
import { regiones, comunasDeRegion } from "../data/zonas";
import {
  requerido,
  maximo,
  rangoLargo,
  correoPermitido,
  runValido,
  fechaNoFutura,
  validarFormulario,
} from "../utils/validaciones";

// [VALIDAR - esquema al editar] Solo los datos que se pueden cambiar
const esquemaEditar = {
  nombre: [requerido("El nombre"), maximo(50, "El nombre")],
  apellidos: [requerido("Los apellidos"), maximo(100, "Los apellidos")],
  email: [correoPermitido(), maximo(100, "El correo")],
  region: [requerido("La región")],
  comuna: [requerido("La comuna")],
  direccion: [requerido("La dirección"), maximo(300, "La dirección")],
  fechaNacimiento: [fechaNoFutura("La fecha de nacimiento")],
};

// [VALIDAR - esquema al crear] Lo mismo, más RUN, contraseña y tipo de usuario
const esquemaCrear = {
  run: [requerido("El RUN"), runValido()],
  ...esquemaEditar,
  password: [requerido("La contraseña"), rangoLargo(4, 10, "La contraseña")],
  rol: [requerido("El tipo de usuario")],
};

const valoresVacios = {
  run: "", nombre: "", apellidos: "", email: "", password: "",
  region: "", comuna: "", direccion: "", rol: "", fechaNacimiento: "",
};

// Opciones de las listas desplegables
const opcionesRegion = regiones.map((r) => ({ valor: r.nombre, texto: r.nombre }));
const opcionesRol = [
  { valor: "ADMIN", texto: "Administrador" },
  { valor: "VENDEDOR", texto: "Vendedor" },
  { valor: "CLIENTE", texto: "Cliente" },
];

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [editandoId, setEditandoId] = useState(null); // null = creando, número = editando
  const [valores, setValores] = useState(valoresVacios);
  const [tocados, setTocados] = useState({});
  const [mensaje, setMensaje] = useState("");

  const esEdicion = editandoId !== null;
  const esquema = esEdicion ? esquemaEditar : esquemaCrear;

  // [VALIDAR - tiempo real]
  const errores = validarFormulario(valores, esquema);

  // Comunas de la región elegida
  const opcionesComuna = comunasDeRegion(valores.region).map((c) => ({
    valor: c.nombre,
    texto: c.nombre,
  }));

  function errorDe(campo) {
    return tocados[campo] ? errores[campo] : "";
  }

  // [LEER - lista] Carga todos los usuarios
  function cargarUsuarios() {
    getUsuarios()
      .then(setUsuarios)
      .catch((error) => setMensaje(error.message));
  }

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // [CREAR - abrir] Muestra el formulario vacío
  function abrirNuevo() {
    setEditandoId(null);
    setValores(valoresVacios);
    setTocados({});
    setMensaje("");
    setFormularioAbierto(true);
  }

  // [ACTUALIZAR - abrir] Copia los datos del usuario al formulario
  function editar(usuario) {
    setEditandoId(usuario.id);
    setValores({
      ...valoresVacios,
      nombre: usuario.nombre,
      apellidos: usuario.apellidos,
      email: usuario.email,
      region: usuario.region,
      comuna: usuario.comuna,
      direccion: usuario.direccion,
      fechaNacimiento: usuario.fechaNacimiento || "",
    });
    setTocados({});
    setMensaje("");
    setFormularioAbierto(true);
  }

  // Cierra el formulario sin guardar
  function cerrarFormulario() {
    setFormularioAbierto(false);
    setEditandoId(null);
    setValores(valoresVacios);
    setTocados({});
  }

  // [ACTUALIZAR - campo] Si cambia la región, la comuna se borra porque ya no corresponde
  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    if (name === "region") {
      setValores({ ...valores, region: value, comuna: "" });
    } else {
      setValores({ ...valores, [name]: value });
    }
    setTocados({ ...tocados, [name]: true });
  }

  // [CREAR / ACTUALIZAR] Guarda: crea si no hay usuario en edición, actualiza si lo hay
  async function guardar(evento) {
    evento.preventDefault();
    setMensaje("");

    const todos = {};
    Object.keys(esquema).forEach(function (campo) {
      todos[campo] = true;
    });
    setTocados(todos);

    if (Object.keys(errores).length > 0) {
      return;
    }

    try {
      if (esEdicion) {
        await actualizarUsuario(editandoId, {
          nombre: valores.nombre.trim(),
          apellidos: valores.apellidos.trim(),
          email: valores.email.trim(),
          region: valores.region,
          comuna: valores.comuna,
          direccion: valores.direccion.trim(),
          fechaNacimiento: valores.fechaNacimiento || null,
        });
        setMensaje("Usuario actualizado.");
      } else {
        await crearUsuario({
          run: valores.run.trim().toUpperCase(),
          nombre: valores.nombre.trim(),
          apellidos: valores.apellidos.trim(),
          email: valores.email.trim(),
          password: valores.password,
          region: valores.region,
          comuna: valores.comuna,
          direccion: valores.direccion.trim(),
          fechaNacimiento: valores.fechaNacimiento || null,
          rol: valores.rol,
        });
        setMensaje("Usuario creado.");
      }
      cerrarFormulario();
      cargarUsuarios();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // [ELIMINAR] Pide confirmación y borra el usuario. Si tiene órdenes, el backend responde 409.
  async function borrar(id) {
    if (!window.confirm("¿Seguro que quieres eliminar este usuario?")) {
      return;
    }
    try {
      await eliminarUsuario(id);
      setMensaje("Usuario eliminado.");
      cargarUsuarios();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div>
      <h2 className="mb-3">Usuarios</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      {!formularioAbierto && (
        <button type="button" className="btn btn-success mb-3" onClick={abrirNuevo}>
          Nuevo usuario
        </button>
      )}

      {formularioAbierto && (
        <section aria-labelledby="titulo-formulario" className="card card-body mb-4">
          <h3 id="titulo-formulario" className="h5">
            {esEdicion ? "Editar usuario" : "Nuevo usuario"}
          </h3>

          <form onSubmit={guardar} noValidate>
            <div className="row">
              {!esEdicion && (
                <div className="col-12 col-md-6">
                  <CampoFormulario id="run" ayuda="Ejemplo: 190110222" etiqueta="RUN (sin puntos ni guion)" name="run"
                    value={valores.run} onChange={cambiarCampo} error={errorDe("run")} />
                </div>
              )}
              <div className="col-12 col-md-6">
                <CampoFormulario id="nombre" etiqueta="Nombre" name="nombre"
                  value={valores.nombre} onChange={cambiarCampo} error={errorDe("nombre")} />
              </div>
              <div className="col-12 col-md-6">
                <CampoFormulario id="apellidos" etiqueta="Apellidos" name="apellidos"
                  value={valores.apellidos} onChange={cambiarCampo} error={errorDe("apellidos")} />
              </div>
              <div className="col-12 col-md-6">
                <CampoFormulario id="email" etiqueta="Correo" name="email" type="email"
                  value={valores.email} onChange={cambiarCampo} error={errorDe("email")} />
              </div>
              {!esEdicion && (
                <div className="col-12 col-md-6">
                  <CampoFormulario id="password" ayuda="Entre 4 y 10 caracteres" etiqueta="Contraseña (entre 4 y 10 caracteres)"
                    name="password" type="password" value={valores.password}
                    onChange={cambiarCampo} error={errorDe("password")} />
                </div>
              )}
              {!esEdicion && (
                <div className="col-12 col-md-6">
                  <CampoFormulario id="rol" etiqueta="Tipo de usuario" name="rol"
                    opciones={opcionesRol} marcador="Seleccione un tipo"
                    value={valores.rol} onChange={cambiarCampo} error={errorDe("rol")} />
                </div>
              )}
              <div className="col-12 col-md-6">
                <CampoFormulario id="region" etiqueta="Región" name="region"
                  opciones={opcionesRegion} marcador="Seleccione una región"
                  value={valores.region} onChange={cambiarCampo} error={errorDe("region")} />
              </div>
              <div className="col-12 col-md-6">
                <CampoFormulario id="comuna" etiqueta="Comuna" name="comuna"
                  opciones={opcionesComuna} marcador="Seleccione una comuna"
                  value={valores.comuna} onChange={cambiarCampo} error={errorDe("comuna")} />
              </div>
                            <div className="col-12 col-md-6">
                <CampoFormulario id="fechaNacimiento" etiqueta="Fecha de nacimiento (opcional)" name="fechaNacimiento"
                  type="date" value={valores.fechaNacimiento} onChange={cambiarCampo} error={errorDe("fechaNacimiento")} />
              </div>
<div className="col-12">
                <CampoFormulario id="direccion" etiqueta="Dirección" name="direccion"
                  value={valores.direccion} onChange={cambiarCampo} error={errorDe("direccion")} />
              </div>
            </div>

            <button type="submit" className="btn btn-success">Guardar</button>
            <button type="button" className="btn btn-secondary ms-2" onClick={cerrarFormulario}>
              Cancelar
            </button>
          </form>
        </section>
      )}

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>RUN</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Región y comuna</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.run}</td>
                <td>{usuario.nombre} {usuario.apellidos}</td>
                <td>{usuario.email}</td>
                <td>{usuario.comuna}, {usuario.region}</td>
                <td>{usuario.rol.nombre}</td>
                <td className="d-flex flex-wrap gap-1">
                  <button type="button" className="btn btn-warning btn-sm"
                    onClick={() => editar(usuario)}>
                    Editar
                  </button>
                  <button type="button" className="btn btn-danger btn-sm"
                    onClick={() => borrar(usuario.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Usuarios;
