import { leerRuta } from "./rutas.js";

// [PRUEBAS - RUTAS] Revisa que la dirección se convierta en página e id
describe("leerRuta", function () {
  afterEach(function () {
    window.location.hash = "";
  });

  it("sin dirección abre la tienda", function () {
    window.location.hash = "";
    expect(leerRuta()).toEqual({ pagina: "tienda", id: null });
  });

  it("separa la página del id", function () {
    window.location.hash = "#producto/3";
    expect(leerRuta()).toEqual({ pagina: "producto", id: "3" });
  });

  it("reconoce una página sin id", function () {
    window.location.hash = "#contacto";
    expect(leerRuta()).toEqual({ pagina: "contacto", id: null });
  });
});
