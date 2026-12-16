// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Tienda.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Tienda.jsx
// ============ DÓNDE ESTÁ ============
// it: carga los productos del backend y suma las cantidades en el carrito
// it: al agregar un producto le entrega a App el carrito nuevo
// it: si no hay stock no agrega el producto y muestra un aviso

import { useState } from "react";
import {
  montar,
  buscarBoton,
  hacerClick,
  esperar,
  respuestaFalsa,
} from "../utilidades-test.jsx";
import Tienda from "./Tienda.jsx";

// Hace el papel de App: guarda el carrito en un estado y se lo entrega a la tienda
function TiendaConCarrito() {
  const [carrito, setCarrito] = useState([]);
  return (
    <Tienda
      usuario={null}
      cambiarPagina={function () {}}
      carrito={carrito}
      cambiarCarrito={setCarrito}
    />
  );
}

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

    vista = await montar(<TiendaConCarrito />);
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

  it("al agregar un producto le entrega a App el carrito nuevo", async function () {
    const productos = [
      { id: 1, nombre: "Shampoo", descripcion: "Piel sensible", precio: 5000, stock: 3, imagen: null },
    ];
    const cambiarCarrito = jasmine.createSpy("cambiarCarrito");
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(productos));

    vista = await montar(
      <Tienda usuario={null} cambiarPagina={function () {}} carrito={[]} cambiarCarrito={cambiarCarrito} />
    );
    await esperar();
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    const carritoNuevo = cambiarCarrito.calls.mostRecent().args[0];
    expect(carritoNuevo.length).toBe(1);
    expect(carritoNuevo[0].cantidad).toBe(1);
  });

  it("si no hay stock no agrega el producto y muestra un aviso", async function () {
    const productos = [
      { id: 1, nombre: "Shampoo", descripcion: "Piel sensible", precio: 5000, stock: 1, imagen: null },
    ];
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(productos));

    vista = await montar(<TiendaConCarrito />);
    await esperar();
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));
    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    expect(vista.contenedor.textContent).toContain("No hay más stock de Shampoo.");
    expect(vista.contenedor.querySelectorAll("tbody tr")[0].querySelectorAll("td")[1].textContent).toBe("1");
  });
});
