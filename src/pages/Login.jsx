// ============ QUÉ ES ============
// Formulario para iniciar sesión.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   backend: POST /auth/login (a través de api.js), components/CampoFormulario.jsx,
//            services/api.js, utils/validaciones.js
// ============ DÓNDE ESTÁ ============
// esquema   -> reglas de correo y contraseña
// errorDe() y cambiar() -> validación en tiempo real
// enviar()   -> llama a login() y, si sale bien, avisa a App.jsx con onLogin

// [PÁGINA - ingreso] Formulario para iniciar sesión.
// Las validaciones se hacen en el navegador (en tiempo real) y el backend vuelve a revisar.
// Para crear cuenta, el enlace lleva a la página de registro (#registro).
import { useState } from "react";
import CampoFormulario from "../components/CampoFormulario";
import { login } from "../services/api";
import { requerido, rangoLargo, correoPermitido, validarFormulario } from "../utils/validaciones";

// [VALIDAR - esquema] Reglas de cada campo para iniciar sesión
const esquemaLogin = {
  email: [correoPermitido()],
  password: [requerido("La contraseña"), rangoLargo(4, 10, "La contraseña")],
};

function Login({ onLogin }) {
  const [valores, setValores] = useState({ email: "", password: "" });
  const [tocados, setTocados] = useState({});
  const [mensaje, setMensaje] = useState("");

  // [VALIDAR - tiempo real] Los errores se calculan en cada cambio
  const errores = validarFormulario(valores, esquemaLogin);

  function errorDe(campo) {
    return tocados[campo] ? errores[campo] : "";
  }

  // [ACTUALIZAR - campo] Guarda lo que escribe el usuario
  function cambiar(evento) {
    const { name, value } = evento.target;
    setValores({ ...valores, [name]: value });
    setTocados({ ...tocados, [name]: true });
  }

  // [SESIÓN - iniciar] Envía el formulario. Si hay errores, no llama al backend.
  async function enviar(evento) {
    evento.preventDefault();
    setMensaje("");
    setTocados({ email: true, password: true });

    if (Object.keys(errores).length > 0) {
      return;
    }

    try {
      const datos = await login(valores.email.trim(), valores.password);
      onLogin(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-4">
        <h2 className="mb-3">Iniciar sesión</h2>

        <form onSubmit={enviar} noValidate>
          <CampoFormulario id="email" ayuda="Solo @duoc.cl, @profesor.duoc.cl o @gmail.com" etiqueta="Correo" name="email" type="email"
            autoComplete="email" value={valores.email} onChange={cambiar} error={errorDe("email")} />

          <CampoFormulario id="password" etiqueta="Contraseña (entre 4 y 10 caracteres)" name="password"
            type="password" autoComplete="current-password" value={valores.password}
            onChange={cambiar} error={errorDe("password")} />

          {mensaje && <div className="alert alert-danger">{mensaje}</div>}

          <button type="submit" className="btn btn-success w-100">Ingresar</button>
        </form>

        <p className="mt-3 text-center">
          ¿No tienes cuenta? <a href="#registro">Crear una cuenta</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
