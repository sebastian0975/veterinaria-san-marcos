// ============ QUÉ ES ============
// Formulario para crear una cuenta de cliente.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   backend: POST /auth/registro (a través de api.js), components/CampoFormulario.jsx,
//            data/zonas.js, services/api.js, utils/validaciones.js
// ============ DÓNDE ESTÁ ============
// esquema   -> reglas de todos los campos (RUN, correo, contraseña, etc.)
// cambiar()  -> si cambia la región, se borra la comuna
// enviar()   -> llama a registrar() y deja la sesión iniciada

// [PÁGINA - registro] Crea una cuenta de cliente con los datos personales que pide el cliente.
// Región y comuna son listas desplegables: al cambiar la región, la lista de comunas cambia.
import { useState } from "react";
import CampoFormulario from "../components/CampoFormulario";
import { registrar } from "../services/api";
import { regiones, comunasDeRegion } from "../data/zonas";
import {
  requerido,
  maximo,
  rangoLargo,
  correoPermitido,
  runValido,
  validarFormulario,
  fechaNoFutura,
} from "../utils/validaciones";

// [VALIDAR - esquema] Reglas de cada campo del registro
const esquemaRegistro = {
  run: [requerido("El RUN"), runValido()],
  nombre: [requerido("El nombre"), maximo(50, "El nombre")],
  apellidos: [requerido("Los apellidos"), maximo(100, "Los apellidos")],
  email: [correoPermitido(), maximo(100, "El correo")],
  password: [requerido("La contraseña"), rangoLargo(4, 10, "La contraseña")],
  region: [requerido("La región")],
  comuna: [requerido("La comuna")],
  direccion: [requerido("La dirección"), maximo(300, "La dirección")],
  fechaNacimiento: [fechaNoFutura("La fecha de nacimiento")],
};

const valoresIniciales = {
  run: "", nombre: "", apellidos: "", email: "", password: "",
  region: "", comuna: "", direccion: "", fechaNacimiento: "",
};

// Opciones para la lista de regiones (el valor es el nombre, igual que se guarda en la base)
const opcionesRegion = regiones.map((r) => ({ valor: r.nombre, texto: r.nombre }));

function Registro({ onLogin }) {
  const [valores, setValores] = useState(valoresIniciales);
  const [tocados, setTocados] = useState({});
  const [mensaje, setMensaje] = useState("");

  // [VALIDAR - tiempo real]
  const errores = validarFormulario(valores, esquemaRegistro);

  // Lista de comunas según la región elegida
  const opcionesComuna = comunasDeRegion(valores.region).map((c) => ({
    valor: c.nombre,
    texto: c.nombre,
  }));

  function errorDe(campo) {
    return tocados[campo] ? errores[campo] : "";
  }

  // [ACTUALIZAR - campo] Si cambia la región, la comuna se borra porque ya no corresponde
  function cambiar(evento) {
    const { name, value } = evento.target;
    if (name === "region") {
      setValores({ ...valores, region: value, comuna: "" });
    } else {
      setValores({ ...valores, [name]: value });
    }
    setTocados({ ...tocados, [name]: true });
  }

  // [CREAR - registro] Si todo está bien, envía los datos al backend y deja la sesión iniciada
  async function enviar(evento) {
    evento.preventDefault();
    setMensaje("");

    const todos = {};
    Object.keys(esquemaRegistro).forEach(function (campo) {
      todos[campo] = true;
    });
    setTocados(todos);

    if (Object.keys(errores).length > 0) {
      return;
    }

    try {
      const datos = await registrar({
        run: valores.run.trim().toUpperCase(),
        nombre: valores.nombre.trim(),
        apellidos: valores.apellidos.trim(),
        email: valores.email.trim(),
        password: valores.password,
        region: valores.region,
        comuna: valores.comuna,
        direccion: valores.direccion.trim(),
        fechaNacimiento: valores.fechaNacimiento || null,
      });
      onLogin(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <h2 className="mb-3">Crear cuenta</h2>

        <form onSubmit={enviar} noValidate>
          <div className="row">
            <div className="col-12 col-md-6">
              <CampoFormulario id="run" ayuda="Ejemplo: 190110222" etiqueta="RUN (sin puntos ni guion)" name="run"
                value={valores.run} onChange={cambiar} error={errorDe("run")} />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="nombre" etiqueta="Nombre" name="nombre" autoComplete="given-name"
                value={valores.nombre} onChange={cambiar} error={errorDe("nombre")} />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="apellidos" etiqueta="Apellidos" name="apellidos"
                autoComplete="family-name" value={valores.apellidos} onChange={cambiar}
                error={errorDe("apellidos")} />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="email" ayuda="Solo @duoc.cl, @profesor.duoc.cl o @gmail.com" etiqueta="Correo" name="email" type="email"
                autoComplete="email" value={valores.email} onChange={cambiar}
                error={errorDe("email")} />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="password" ayuda="Entre 4 y 10 caracteres" etiqueta="Contraseña (entre 4 y 10 caracteres)"
                name="password" type="password" autoComplete="new-password"
                value={valores.password} onChange={cambiar} error={errorDe("password")} />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="region" etiqueta="Región" name="region"
                opciones={opcionesRegion} marcador="Seleccione una región"
                value={valores.region} onChange={cambiar} error={errorDe("region")} />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="comuna" etiqueta="Comuna" name="comuna"
                opciones={opcionesComuna} marcador="Seleccione una comuna"
                value={valores.comuna} onChange={cambiar} error={errorDe("comuna")} />
            </div>
                        <div className="col-12 col-md-6">
              <CampoFormulario id="fechaNacimiento" etiqueta="Fecha de nacimiento (opcional)" name="fechaNacimiento"
                type="date" value={valores.fechaNacimiento} onChange={cambiar} error={errorDe("fechaNacimiento")} />
            </div>
<div className="col-12">
              <CampoFormulario id="direccion" etiqueta="Dirección" name="direccion"
                autoComplete="street-address" value={valores.direccion} onChange={cambiar}
                error={errorDe("direccion")} />
            </div>
          </div>

          {mensaje && <div className="alert alert-danger">{mensaje}</div>}

          <button type="submit" className="btn btn-success">Registrarme</button>
        </form>

        <p className="mt-3">
          ¿Ya tienes cuenta? <a href="#login">Iniciar sesión</a>
        </p>
      </div>
    </div>
  );
}

export default Registro;
