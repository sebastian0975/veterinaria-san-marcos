import { useState } from "react";
import {
  crearCita,
  listarCitas,
  actualizarCita,
  eliminarCita,
} from "../data/veterinariaDB";

function Citas() {
  const [citas, setCitas] = useState(() => listarCitas());

  const [nombre, setNombre] = useState("");
  const [mascota, setMascota] = useState("");
  const [email, setEmail] = useState("");
  const [fecha, setFecha] = useState("");
  const [servicio, setServicio] = useState("");
  const [motivo, setMotivo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [citaEditando, setCitaEditando] = useState(null);

  function limpiarFormulario() {
    setNombre("");
    setMascota("");
    setEmail("");
    setFecha("");
    setServicio("");
    setMotivo("");
    setCitaEditando(null);
  }

  function enviarFormulario(evento) {
    evento.preventDefault();

    if (!nombre.trim() || !mascota.trim() || !email.trim() ||
        !fecha || !servicio || !motivo.trim()) {
      setMensaje("Completa todos los campos antes de continuar.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMensaje("Ingresa un correo electrónico válido.");
      return;
    }

    if (fecha < new Date().toLocaleDateString("en-CA")) {
      setMensaje("La fecha debe ser hoy o una fecha futura.");
      return;
    }

    const datosCita = {
      nombre: nombre.trim(),
      mascota: mascota.trim(),
      email: email.trim(),
      fecha,
      servicio,
      motivo: motivo.trim(),
    };

    if (citaEditando !== null) {
      actualizarCita(citaEditando, datosCita);
      setMensaje("La cita se actualizó correctamente.");
    } else {
      crearCita(datosCita);
      setMensaje("La cita se registró correctamente.");
    }

    setCitas(listarCitas());
    limpiarFormulario();
  }

  function editarCita(cita) {
    setCitaEditando(cita.id);
    setNombre(cita.nombre);
    setMascota(cita.mascota);
    setEmail(cita.email);
    setFecha(cita.fecha);
    setServicio(cita.servicio);
    setMotivo(cita.motivo);
    setMensaje("Modifica los datos y presiona Guardar cambios.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function borrarCita(id) {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar esta cita?"
    );

    if (confirmar) {
      eliminarCita(id);
      setCitas(listarCitas());
      setMensaje("La cita se eliminó correctamente.");
    }
  }

  return (
    <div className="container py-4">
      <h1 className="titulo-verde text-center mb-4">
        Solicitud de citas
      </h1>

      <form className="formulario-cita" onSubmit={enviarFormulario}>
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">
            Nombre del dueño
          </label>
          <input
            id="nombre"
            className="form-control"
            type="text"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            placeholder="Ejemplo: Juan Pérez"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="mascota" className="form-label">
            Nombre de la mascota
          </label>
          <input
            id="mascota"
            className="form-control"
            type="text"
            value={mascota}
            onChange={(evento) => setMascota(evento.target.value)}
            placeholder="Ejemplo: Firulais"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Correo electrónico
          </label>
          <input
            id="email"
            className="form-control"
            type="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            placeholder="nombre@correo.cl"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="fecha" className="form-label">
            Fecha de la cita
          </label>
          <input
            id="fecha"
            className="form-control"
            type="date"
            min={new Date().toLocaleDateString("en-CA")}
            value={fecha}
            onChange={(evento) => setFecha(evento.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="servicio" className="form-label">
            Servicio
          </label>
          <select
            id="servicio"
            className="form-select"
            value={servicio}
            onChange={(evento) => setServicio(evento.target.value)}
            required
          >
            <option value="">Selecciona un servicio</option>
            <option value="Consulta general">Consulta general</option>
            <option value="Vacunación">Vacunación</option>
            <option value="Cirugía menor">Cirugía menor</option>
            <option value="Desparasitación">Desparasitación</option>
            <option value="Control de peso">Control de peso</option>
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="motivo" className="form-label">
            Motivo de la consulta
          </label>
          <textarea
            id="motivo"
            className="form-control"
            rows="4"
            value={motivo}
            onChange={(evento) => setMotivo(evento.target.value)}
            placeholder="Describe brevemente el motivo de la cita"
            required
          />
        </div>

        <div className="d-flex flex-wrap gap-2">
          <button type="submit" className="btn boton-verde">
            {citaEditando !== null ? "Guardar cambios" : "Solicitar cita"}
          </button>

          {citaEditando !== null && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                limpiarFormulario();
                setMensaje("");
              }}
            >
              Cancelar edición
            </button>
          )}
        </div>

        {mensaje && (
          <p className="mensaje-formulario text-success" role="status">
            {mensaje}
          </p>
        )}
      </form>

      <section className="mt-5">
        <h2 className="titulo-verde mb-3">
          Citas registradas: {citas.length}
        </h2>

        {citas.length === 0 ? (
          <p>Todavía no hay citas registradas.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered align-middle">
              <thead className="table-success">
                <tr>
                  <th>Dueño</th>
                  <th>Mascota</th>
                  <th>Fecha</th>
                  <th>Servicio</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {citas.map((cita) => (
                  <tr key={cita.id}>
                    <td>{cita.nombre}</td>
                    <td>{cita.mascota}</td>
                    <td>{cita.fecha}</td>
                    <td>{cita.servicio}</td>
                    <td>{cita.estado}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          className="btn btn-warning btn-sm"
                          type="button"
                          onClick={() => editarCita(cita)}
                        >
                          Editar
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          type="button"
                          onClick={() => borrarCita(cita.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Citas;