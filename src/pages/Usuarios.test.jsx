// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Usuarios.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Usuarios.jsx
// ============ DÓNDE ESTÁ ============
// it: al crear un usuario vacío muestra los errores y no llama al backend
// it: muestra la lista de usuarios con su RUN

import { montar, buscarBoton, hacerClick, esperar, respuestaFalsa } from "../utilidades-test.jsx";
import Usuarios from "./Usuarios.jsx";

// [PRUEBAS - USUARIOS] Alta de usuarios y validaciones del formulario
describe("Usuarios", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("al crear un usuario vacío muestra los errores y no llama al backend", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa([]));
    vista = await montar(<Usuarios />);
    await esperar();

    await hacerClick(buscarBoton(vista.contenedor, "Nuevo usuario"));
    await hacerClick(buscarBoton(vista.contenedor, "Guardar"));

    expect(vista.contenedor.textContent).toContain("El RUN es obligatorio.");
    expect(vista.contenedor.textContent).toContain("El tipo de usuario es obligatorio.");
    // Solo la carga inicial de la lista
    expect(window.fetch.calls.count()).toBe(1);
  });

  it("muestra la lista de usuarios con su RUN", async function () {
    const usuarios = [
      { id: 1, run: "190110222", nombre: "Admin", apellidos: "Tienda", email: "admin@duoc.cl",
        region: "Región Metropolitana de Santiago", comuna: "Cerrillos", direccion: "Av 1",
        rol: { nombre: "ADMIN" } },
    ];
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(usuarios));

    vista = await montar(<Usuarios />);
    await esperar();

    expect(vista.contenedor.textContent).toContain("190110222");
    expect(vista.contenedor.textContent).toContain("ADMIN");
  });
});
