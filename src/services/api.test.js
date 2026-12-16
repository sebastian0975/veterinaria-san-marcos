// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de services/api.js.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   services/api.js, services/sesion.js, utilidades-test.jsx
// ============ DÓNDE ESTÁ ============
// it: login envía el correo y la contraseña con un POST
// it: si hay sesión, envía el token en la cabecera Authorization
// it: getCategorias pide la lista a /categorias
// it: si el backend responde error, lanza el mensaje que envió
// it: una respuesta 204 (eliminar) devuelve null

import { login, getProductos, getCategorias, crearOrden, eliminarProducto } from "./api.js";
import { guardarSesion, cerrarSesion } from "./sesion.js";
import { respuestaFalsa } from "../utilidades-test.jsx";

// [PRUEBAS - API] Las llamadas al backend se arman bien (fetch es falso, no se necesita el backend)
describe("api", function () {
  afterEach(function () {
    cerrarSesion();
  });

  it("login envía el correo y la contraseña con un POST", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa({ token: "abc" }));

    await login("admin@duoc.cl", "admin123");

    const argumentos = window.fetch.calls.mostRecent().args;
    expect(argumentos[0]).toBe("http://localhost:8080/api/v1/auth/login");
    expect(argumentos[1].method).toBe("POST");
    expect(JSON.parse(argumentos[1].body).email).toBe("admin@duoc.cl");
  });

  it("si hay sesión, envía el token en la cabecera Authorization", async function () {
    guardarSesion({ token: "abc123", rol: "ADMIN" });
    spyOn(window, "fetch").and.returnValue(respuestaFalsa([]));

    await getProductos();

    const cabeceras = window.fetch.calls.mostRecent().args[1].headers;
    expect(cabeceras.Authorization).toBe("Bearer abc123");
  });

  it("getCategorias pide la lista a /categorias", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa([{ id: 1, nombre: "Alimentos" }]));

    const categorias = await getCategorias();

    expect(window.fetch.calls.mostRecent().args[0]).toBe("http://localhost:8080/api/v1/categorias");
    expect(categorias.length).toBe(1);
  });

  it("si el backend responde error, lanza el mensaje que envió", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa({ message: "Stock insuficiente" }, false, 400));

    await expectAsync(crearOrden([])).toBeRejectedWithError("Stock insuficiente");
  });

  it("una respuesta 204 (eliminar) devuelve null", async function () {
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(null, true, 204));

    const resultado = await eliminarProducto(1);

    expect(resultado).toBeNull();
  });
});
