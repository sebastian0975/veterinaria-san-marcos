// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de services/carrito.js.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   services/carrito.js
// ============ DÓNDE ESTÁ ============
// it: agrega un producto nuevo con cantidad 1
// it: no supera el stock disponible
// it: calcula el total y permite quitar productos

import {
  agregarProducto,
  quitarProducto,
  calcularTotal,
} from "./carrito.js";

// [PRUEBAS - CARRITO] Reglas del carrito sin tocar la pantalla
describe("carrito", function () {
  const collar = { id: 1, nombre: "Collar", precio: 5000, stock: 2 };

  it("agrega un producto nuevo con cantidad 1", function () {
    const resultado = agregarProducto([], collar);
    expect(resultado.error).toBe("");
    expect(resultado.carrito.length).toBe(1);
    expect(resultado.carrito[0].cantidad).toBe(1);
  });

  it("no supera el stock disponible", function () {
    let carrito = [];
    carrito = agregarProducto(carrito, collar).carrito;
    carrito = agregarProducto(carrito, collar).carrito;

    const tercero = agregarProducto(carrito, collar);
    expect(tercero.error).toContain("No hay más stock");
    expect(tercero.carrito[0].cantidad).toBe(2);
  });

  it("calcula el total y permite quitar productos", function () {
    const shampoo = { id: 2, nombre: "Shampoo", precio: 1000, stock: 5 };
    let carrito = agregarProducto([], collar).carrito;
    carrito = agregarProducto(carrito, shampoo).carrito;

    expect(calcularTotal(carrito)).toBe(6000);
    expect(calcularTotal(quitarProducto(carrito, 1))).toBe(1000);
  });
});
