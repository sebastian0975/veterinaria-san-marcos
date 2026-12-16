// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/DetalleProducto.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/DetalleProducto.jsx
// ============ DÓNDE ESTÁ ============
// it: muestra el nombre, la descripción y el precio del producto
// it: al presionar Agregar al carrito le entrega a App el carrito nuevo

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

    vista = await montar(<DetalleProducto id="3" carrito={[]} cambiarCarrito={function () {}} />);
    await esperar();

    expect(vista.contenedor.textContent).toContain("Pastilla antipulgas");
    expect(vista.contenedor.textContent).toContain("Protección mensual");
  });

  it("al presionar Agregar al carrito le entrega a App el carrito nuevo", async function () {
    const cambiarCarrito = jasmine.createSpy("cambiarCarrito");
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(producto));

    vista = await montar(<DetalleProducto id="3" carrito={[]} cambiarCarrito={cambiarCarrito} />);
    await esperar();
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    const carritoNuevo = cambiarCarrito.calls.mostRecent().args[0];
    expect(carritoNuevo.length).toBe(1);
    expect(carritoNuevo[0].cantidad).toBe(1);
  });
});
