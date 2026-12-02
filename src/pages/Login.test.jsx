import {
  montar,
  buscarBoton,
  hacerClick,
  escribir,
  esperar,
  respuestaFalsa,
} from "../utilidades-test.jsx";
import Login from "./Login.jsx";

describe("Login", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra un mensaje si los campos están vacíos", async function () {
    vista = await montar(<Login onLogin={function () {}} />);

    await hacerClick(buscarBoton(vista.contenedor, "Ingresar"));

    expect(vista.contenedor.textContent).toContain("Completa todos los campos");
  });

  it("llama al backend (fetch simulado) y entrega los datos del usuario", async function () {
    const datos = { token: "abc", nombre: "Ana", email: "ana@vet.cl", rol: "CLIENTE" };
    spyOn(window, "fetch").and.returnValue(respuestaFalsa(datos));
    const onLogin = jasmine.createSpy("onLogin");

    vista = await montar(<Login onLogin={onLogin} />);

    await escribir(vista.contenedor.querySelector("#email"), "ana@vet.cl");
    await escribir(vista.contenedor.querySelector("#password"), "123456");
    await hacerClick(buscarBoton(vista.contenedor, "Ingresar"));
    await esperar();

    expect(window.fetch).toHaveBeenCalled();
    expect(onLogin).toHaveBeenCalledWith(datos);
  });
});
