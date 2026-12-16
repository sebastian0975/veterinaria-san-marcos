// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de services/sesion.js.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   services/sesion.js
// ============ DÓNDE ESTÁ ============
// it: guarda la sesión, la recupera y la elimina al cerrar sesión

import { guardarSesion, obtenerSesion, cerrarSesion } from "./sesion.js";

describe("sesion", function () {
  afterEach(function () {
    cerrarSesion();
  });

  it("guarda la sesión, la recupera y la elimina al cerrar sesión", function () {
    const datos = { token: "abc", nombre: "Ana", rol: "CLIENTE" };

    expect(obtenerSesion()).toBeNull();

    guardarSesion(datos);
    expect(obtenerSesion()).toEqual(datos);

    cerrarSesion();
    expect(obtenerSesion()).toBeNull();
  });
});
