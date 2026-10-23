const CLAVE_CITAS = "citasVeterinariaSanMarcos";

const citasIniciales = [];

function obtenerCitas() {
  const datos = localStorage.getItem(CLAVE_CITAS);

  if (datos === null) {
    return citasIniciales;
  }

  return JSON.parse(datos);
}

function guardarCitas(citas) {
  localStorage.setItem(CLAVE_CITAS, JSON.stringify(citas));
}

// CREATE: registrar una cita
export function crearCita(cita) {
  const citas = obtenerCitas();

  const nuevaCita = {
    ...cita,
    id: Date.now(),
    estado: "Pendiente",
  };

  citas.push(nuevaCita);
  guardarCitas(citas);

  return nuevaCita;
}

// READ: consultar todas las citas
export function listarCitas() {
  return obtenerCitas();
}

// UPDATE: modificar una cita
export function actualizarCita(id, datosActualizados) {
  const citas = obtenerCitas();

  const citasActualizadas = citas.map((cita) =>
    cita.id === id
      ? { ...cita, ...datosActualizados }
      : cita
  );

  guardarCitas(citasActualizadas);
}

// DELETE: eliminar una cita
export function eliminarCita(id) {
  const citas = obtenerCitas();

  const citasActualizadas = citas.filter(
    (cita) => cita.id !== id
  );

  guardarCitas(citasActualizadas);
}