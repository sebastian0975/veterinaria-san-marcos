// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Productos.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Productos.jsx
// ============ DÓNDE ESTÁ ============
// it: muestra errores en los campos vacíos y no llama a crear
// it: el vendedor no ve el formulario de creación
// it: con los datos correctos crea el producto con un POST
// it: avisa Stock crítico solo en el producto que llegó al límite

import {
  montar,
  buscarBoton,
  hacerClick,
  escribir,
  elegir,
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
    // Solo las llamadas de carga inicial (productos y categorías); no se intentó crear
    expect(window.fetch.calls.count()).toBe(2);
  });

  it("el vendedor no ve el formulario de creación", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa([]));

    vista = await montar(<Productos usuario={{ nombre: "Vero", rol: "VENDEDOR" }} />);
    await esperar();

    expect(buscarBoton(vista.contenedor, "Crear producto")).toBeUndefined();
  });

  it("con los datos correctos crea el producto con un POST", async function () {
    spyOn(window, "fetch").and.callFake(function (url) {
      if (url.endsWith("/categorias")) {
        return respuestaFalsa([{ id: 1, nombre: "Alimentos" }]);
      }
      return respuestaFalsa([]);
    });

    vista = await montar(<Productos usuario={{ nombre: "Admin", rol: "ADMIN" }} />);
    await esperar();

    await escribir(vista.contenedor.querySelector("#codigo"), "ALI100");
    await escribir(vista.contenedor.querySelector("#nombre"), "Alimento cachorro");
    await escribir(vista.contenedor.querySelector("#precio"), "9990");
    await escribir(vista.contenedor.querySelector("#stock"), "12");
    await elegir(vista.contenedor.querySelector("#categoria"), "1");
    await hacerClick(buscarBoton(vista.contenedor, "Crear producto"));

    const llamadaPost = window.fetch.calls.allArgs().find(function (argumentos) {
      return argumentos[1].method === "POST";
    });
    expect(llamadaPost).toBeDefined();
    expect(JSON.parse(llamadaPost[1].body).codigo).toBe("ALI100");
    expect(JSON.parse(llamadaPost[1].body).categoria.id).toBe(1);
  });

  it("avisa Stock crítico solo en el producto que llegó al límite", async function () {
    const productos = [
      { id: 1, codigo: "ALI001", nombre: "Alimento", precio: 1000, stock: 2, stockCritico: 5, categoria: { id: 1, nombre: "Alimentos" } },
      { id: 2, codigo: "ALI002", nombre: "Collar", precio: 2000, stock: 20, stockCritico: 5, categoria: { id: 1, nombre: "Alimentos" } },
    ];
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(productos));

    vista = await montar(<Productos usuario={{ nombre: "Vero", rol: "VENDEDOR" }} />);
    await esperar();

    expect(vista.contenedor.querySelectorAll(".badge").length).toBe(1);
    expect(vista.contenedor.textContent).toContain("Stock crítico");
  });
});
