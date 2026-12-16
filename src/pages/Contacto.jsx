// ============ QUÉ ES ============
// Formulario de contacto con validación en tiempo real.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   nada del backend (el mensaje solo se confirma en pantalla),
//            components/CampoFormulario.jsx, utils/validaciones.js
// ============ DÓNDE ESTÁ ============
// esquema   -> reglas de cada campo
// errorDe()  -> mensaje de error de un campo
// cambiar()  -> guarda lo que escribe la persona
// enviar()   -> si no hay errores, confirma el envío

// [PÁGINA - contacto] Formulario para enviar un mensaje. Valida los campos antes de mostrar el envío.
// Nota: por ahora el mensaje no se guarda en el backend; solo se confirma en pantalla.
import { useState } from "react";
import CampoFormulario from "../components/CampoFormulario";
import {
  requerido,
  maximo,
  correoPermitido,
  validarFormulario,
} from "../utils/validaciones";

// [VALIDAR - esquema] Reglas de cada campo del formulario de contacto
const esquemaContacto = {
  nombre: [requerido("El nombre"), maximo(100, "El nombre")],
  correo: [correoPermitido()],
  comentario: [requerido("El comentario"), maximo(500, "El comentario")],
};

const valoresIniciales = { nombre: "", correo: "", comentario: "" };

function Contacto() {
  const [valores, setValores] = useState(valoresIniciales);
  const [tocados, setTocados] = useState({});
  const [enviado, setEnviado] = useState(false);

  // [VALIDAR - tiempo real] Los errores se calculan en cada cambio
  const errores = validarFormulario(valores, esquemaContacto);

  function errorDe(campo) {
    return tocados[campo] ? errores[campo] : "";
  }

  // [ACTUALIZAR - campo] Guarda lo que escribe la persona
  function cambiar(evento) {
    const { name, value } = evento.target;
    setValores({ ...valores, [name]: value });
    setTocados({ ...tocados, [name]: true });
    setEnviado(false);
  }

  // [CREAR - enviar] Si todo está bien, confirma el envío y limpia el formulario
  function enviar(evento) {
    evento.preventDefault();
    setTocados({ nombre: true, correo: true, comentario: true });

    if (Object.keys(errores).length > 0) {
      return;
    }

    setEnviado(true);
    setValores(valoresIniciales);
    setTocados({});
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-6">
        <h2 className="mb-3">Contacto</h2>

        {enviado && (
          <div className="alert alert-success">Gracias, tu mensaje fue recibido.</div>
        )}

        <form onSubmit={enviar} noValidate>
          <CampoFormulario
            id="nombre"
            etiqueta="Nombre"
            name="nombre"
            autoComplete="name"
            value={valores.nombre}
            onChange={cambiar}
            error={errorDe("nombre")}
          />
          <CampoFormulario
            id="correo"
            etiqueta="Correo"
            name="correo"
            type="email"
            autoComplete="email"
            value={valores.correo}
            onChange={cambiar}
            error={errorDe("correo")}
          />
          <CampoFormulario
            id="comentario"
            etiqueta="Comentario"
            name="comentario"
            multilinea
            rows="4"
            value={valores.comentario}
            onChange={cambiar}
            error={errorDe("comentario")}
          />
          <button type="submit" className="btn btn-success">Enviar mensaje</button>
        </form>
      </div>
    </div>
  );
}

export default Contacto;
