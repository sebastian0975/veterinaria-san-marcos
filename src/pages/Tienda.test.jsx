import {
  montar,
  buscarBoton,
  hacerClick,
  esperar,
  respuestaFalsa,
} from "../utilidades-test.jsx";
import Tienda from "./Tienda.jsx";

describe("Tienda", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("carga los productos del backend y suma las cantidades en el carrito", async function () {
    const productos = [
      { id: 1, nombre: "Shampoo", descripcion: "Piel sensible", precio: 5000, stock: 3 },
      { id: 2, nombre: "Collar", descripcion: "Antipulgas", precio: 7000, stock: 2 },
    ];
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(productos));

    vista = await montar(<Tienda usuario={null} cambiarPagina={function () {}} />);
    await esperar();

    expect(window.fetch).toHaveBeenCalled();
    expect(vista.contenedor.textContent).toContain("Shampoo");
    expect(vista.contenedor.textContent).toContain("Collar");

    // se agrega dos veces el primer producto
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    const filas = vista.contenedor.querySelectorAll("tbody tr");
    expect(filas.length).toBe(1);
    expect(filas[0].querySelectorAll("td")[1].textContent).toBe("2");
  });
});
