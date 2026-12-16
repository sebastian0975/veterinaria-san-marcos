// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Login.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Login.jsx
// ============ DÓNDE ESTÁ ============
// it: muestra el error de cada campo vacío y no llama al backend
// it: rechaza un correo de dominio no permitido mientras se escribe
// it: llama al backend con datos válidos y entrega los datos del usuario

import {
  montar,
  buscarBoton,
  hacerClick,
  escribir,
  esperar,
  respuestaFalsa,
} from "../utilidades-test.jsx";
import Login from "./Login.jsx";

// [PRUEBAS - LOGIN] Revisa validaciones visibles y la llamada al backend
describe("Login", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra el error de cada campo vacío y no llama al backend", async function () {
    spyOn(window, "fetch");
    vista = await montar(<Login onLogin={function () {}} />);

    await hacerClick(buscarBoton(vista.contenedor, "Ingresar"));

    expect(vista.contenedor.textContent).toContain("El correo es obligatorio.");
    expect(vista.contenedor.textContent).toContain("La contraseña es obligatorio.");
    expect(window.fetch).not.toHaveBeenCalled();
  });

  it("rechaza un correo de dominio no permitido mientras se escribe", async function () {
    vista = await montar(<Login onLogin={function () {}} />);

    await escribir(vista.contenedor.querySelector("#email"), "ana@hotmail.com");

    expect(vista.contenedor.textContent).toContain("Solo se permiten correos");
  });

  it("llama al backend con datos válidos y entrega los datos del usuario", async function () {
    const datos = { token: "abc", nombre: "Ana", email: "ana@gmail.com", rol: "CLIENTE" };
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(datos));
    const onLogin = jasmine.createSpy("onLogin");

    vista = await montar(<Login onLogin={onLogin} />);

    await escribir(vista.contenedor.querySelector("#email"), "ana@gmail.com");
    await escribir(vista.contenedor.querySelector("#password"), "123456");
    await hacerClick(buscarBoton(vista.contenedor, "Ingresar"));
    await esperar();

    expect(window.fetch).toHaveBeenCalled();
    expect(onLogin).toHaveBeenCalledWith(datos);
  });
});
