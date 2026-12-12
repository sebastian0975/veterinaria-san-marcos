import {
  montar,
  buscarBoton,
  hacerClick,
  esperar,
  respuestaFalsa,
} from "../utilidades-test.jsx";
import Productos from "./Productos.jsx";

// [PRUEBAS - PRODUCTOS] Validación del formulario de administración
describe("Productos", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra errores en los campos vacíos y no llama a crear", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa([]));

    vista = await montar(<Productos usuario={{ nombre: "Admin", rol: "ADMIN" }} />);
    await esperar();

    await hacerClick(buscarBoton(vista.contenedor, "Crear producto"));

    expect(vista.contenedor.textContent).toContain("El nombre es obligatorio.");
    expect(vista.contenedor.textContent).toContain("El precio es obligatorio.");
    // Solo la llamada de carga inicial; no se intentó crear
    expect(window.fetch.calls.count()).toBe(1);
  });

  it("el vendedor no ve el formulario de creación", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa([]));

    vista = await montar(<Productos usuario={{ nombre: "Vero", rol: "VENDEDOR" }} />);
    await esperar();

    expect(buscarBoton(vista.contenedor, "Crear producto")).toBeUndefined();
  });
});
