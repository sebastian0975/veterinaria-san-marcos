import {
  crearCita,
  listarCitas,
  actualizarCita,
  eliminarCita
} from "./veterinariaDB.js";

describe("Pruebas del registro de citas", function () {
  let almacenamientoOriginal;

  beforeEach(function () {
    almacenamientoOriginal = localStorage.getItem(
      "citasVeterinariaSanMarcos"
    );

    localStorage.setItem("citasVeterinariaSanMarcos", "[]");
  });

  afterEach(function () {
    if (almacenamientoOriginal === null) {
      localStorage.removeItem("citasVeterinariaSanMarcos");
    } else {
      localStorage.setItem(
        "citasVeterinariaSanMarcos",
        almacenamientoOriginal
      );
    }
  });

  it("debe registrar una cita nueva", function () {
    const resultado = crearCita({
      nombre: "Juan Pérez",
      mascota: "Max",
      servicio: "Consulta veterinaria"
    });

    expect(resultado.nombre).toBe("Juan Pérez");
    expect(resultado.mascota).toBe("Max");
    expect(resultado.estado).toBe("Pendiente");
    expect(resultado.id).toBeDefined();
  });

  it("debe mostrar las citas registradas", function () {
    crearCita({
      nombre: "Ana López",
      mascota: "Luna"
    });

    const citas = listarCitas();

    expect(citas.length).toBe(1);
    expect(citas[0].nombre).toBe("Ana López");
  });

  it("debe modificar los datos de una cita", function () {
    const cita = crearCita({
      nombre: "Pedro Soto",
      mascota: "Rocky"
    });

    actualizarCita(cita.id, {
      mascota: "Rocky actualizado"
    });

    const citas = listarCitas();

    expect(citas.length).toBe(1);
    expect(citas[0].mascota).toBe("Rocky actualizado");
    expect(citas[0].nombre).toBe("Pedro Soto");
  });

  it("debe eliminar una cita registrada", function () {
    const cita = crearCita({
      nombre: "Carla Díaz",
      mascota: "Milo"
    });

    eliminarCita(cita.id);

    expect(listarCitas().length).toBe(0);
  });

  it("debe guardar las citas en localStorage", function () {
    crearCita({
      nombre: "Diego Torres",
      mascota: "Toby"
    });

    const datosGuardados = JSON.parse(
      localStorage.getItem("citasVeterinariaSanMarcos")
    );

    expect(datosGuardados.length).toBe(1);
    expect(datosGuardados[0].mascota).toBe("Toby");
  });
});