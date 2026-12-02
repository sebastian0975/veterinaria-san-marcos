import { useState } from "react";
import { login, registrar } from "../services/api";

function Login({ onLogin }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function enviar(evento) {
    evento.preventDefault();

    if (!email.trim() || !password.trim() || (modoRegistro && !nombre.trim())) {
      setMensaje("Completa todos los campos.");
      return;
    }

    if (modoRegistro && password.length < 6) {
      setMensaje("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    try {
      const datos = modoRegistro
        ? await registrar(nombre.trim(), email.trim(), password)
        : await login(email.trim(), password);
      onLogin(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-4">
        <h2 className="mb-3">{modoRegistro ? "Crear cuenta" : "Iniciar sesión"}</h2>

        <form onSubmit={enviar} noValidate>
          {modoRegistro && (
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label">Nombre</label>
              <input
                id="nombre"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Correo</label>
            <input
              id="email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {mensaje && <div className="alert alert-danger">{mensaje}</div>}

          <button type="submit" className="btn btn-success w-100">
            {modoRegistro ? "Registrarme" : "Ingresar"}
          </button>
        </form>

        <button
          type="button"
          className="btn btn-link mt-2"
          onClick={() => {
            setModoRegistro(!modoRegistro);
            setMensaje("");
          }}
        >
          {modoRegistro ? "Ya tengo cuenta" : "Crear una cuenta"}
        </button>
      </div>
    </div>
  );
}

export default Login;
