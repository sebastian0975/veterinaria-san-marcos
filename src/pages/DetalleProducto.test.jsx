import { montar, buscarBoton, hacerClick, esperar, respuestaFalsa } from "../utilidades-test.jsx";
import DetalleProducto from "./DetalleProducto.jsx";

// [PRUEBAS - DETALLE] Muestra el producto y lo agrega al carrito
describe("DetalleProducto", function () {
  let vista;
  const producto = {
    id: 3, nombre: "Pastilla antipulgas", descripcion: "Protección mensual",
    precio: 8990, stock: 5, imagen: null,
  };

  beforeEach(function () {
    localStorage.removeItem("carritoVeterinaria");
  });

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra el nombre, la descripción y el precio del producto", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(producto));

    vista = await montar(<DetalleProducto id="3" />);
    await esperar();

    expect(vista.contenedor.textContent).toContain("Pastilla antipulgas");
    expect(vista.contenedor.textContent).toContain("Protección mensual");
  });

  it("al presionar Agregar al carrito guarda el producto en localStorage", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(producto));

    vista = await montar(<DetalleProducto id="3" />);
    await esperar();
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    const carrito = JSON.parse(localStorage.getItem("carritoVeterinaria"));
    expect(carrito.length).toBe(1);
    expect(carrito[0].cantidad).toBe(1);
  });
});
