import {
  montar,
  buscarBoton,
  hacerClick,
  esperar,
  respuestaFalsa,
} from "../utilidades-test.jsx";
import Tienda from "./Tienda.jsx";

// [PRUEBAS - TIENDA] Carga de productos y carrito
describe("Tienda", function () {
  let vista;

  beforeEach(function () {
    // Se borra el carrito guardado para que cada prueba empiece limpia
    localStorage.removeItem("carritoVeterinaria");
  });

  afterEach(async function () {
    await vista.desmontar();
  });

  it("carga los productos del backend y suma las cantidades en el carrito", async function () {
    const productos = [
      { id: 1, nombre: "Shampoo", descripcion: "Piel sensible", precio: 5000, stock: 3, imagen: null },
      { id: 2, nombre: "Collar", descripcion: "Antipulgas", precio: 7000, stock: 2, imagen: null },
    ];
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(productos));

    vista = await montar(<Tienda usuario={null} cambiarPagina={function () {}} />);
    await esperar();

    expect(vista.contenedor.textContent).toContain("Shampoo");
    expect(vista.contenedor.textContent).toContain("Collar");

    // Se agrega dos veces el primer producto
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    const filas = vista.contenedor.querySelectorAll("tbody tr");
    expect(filas.length).toBe(1);
    expect(filas[0].querySelectorAll("td")[1].textContent).toBe("2");
  });

  it("guarda el carrito en localStorage", async function () {
    const productos = [
      { id: 1, nombre: "Shampoo", descripcion: "Piel sensible", precio: 5000, stock: 3, imagen: null },
    ];
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(productos));

    vista = await montar(<Tienda usuario={null} cambiarPagina={function () {}} />);
    await esperar();
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    const guardado = JSON.parse(localStorage.getItem("carritoVeterinaria"));
    expect(guardado.length).toBe(1);
    expect(guardado[0].cantidad).toBe(1);
  });
});
