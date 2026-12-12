import { montar, buscarBoton, esperar, respuestaFalsa } from "../utilidades-test.jsx";
import Ordenes from "./Ordenes.jsx";

// [PRUEBAS - ÓRDENES] Lista de órdenes y botones según el rol
describe("Ordenes", function () {
  let vista;
  const ordenes = [
    { id: 7, fecha: "2026-12-01T10:00:00", usuario: { nombre: "Ana" }, total: 8990, detalles: [] },
  ];

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra las órdenes que llegan del backend", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(ordenes));

    vista = await montar(<Ordenes usuario={{ nombre: "Vero", rol: "VENDEDOR" }} />);
    await esperar();

    expect(vista.contenedor.textContent).toContain("Ana");
    expect(vista.contenedor.textContent).toContain("2026-12-01");
  });

  it("el vendedor no ve los botones de editar ni eliminar", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(ordenes));

    vista = await montar(<Ordenes usuario={{ nombre: "Vero", rol: "VENDEDOR" }} />);
    await esperar();

    expect(buscarBoton(vista.contenedor, "Detalle")).toBeDefined();
    expect(buscarBoton(vista.contenedor, "Eliminar")).toBeUndefined();
  });
});
