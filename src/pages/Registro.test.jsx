// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Registro.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Registro.jsx
// ============ DÓNDE ESTÁ ============
// it: muestra errores en todos los campos y no envía el formulario vacío
// it: la lista de comunas cambia según la región elegida
// it: rechaza un RUN con dígito verificador incorrecto

import { montar, buscarBoton, hacerClick, escribir, esperar } from "../utilidades-test.jsx";
import Registro from "./Registro.jsx";

// [PRUEBAS - REGISTRO] Validación y comuna dependiente de la región
// Elige una opción de una lista desplegable (select)
async function elegir(select, valor) {
  select.value = valor;
  select.dispatchEvent(new Event("change", { bubbles: true }));
  await esperar();
}

describe("Registro", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra errores en todos los campos y no envía el formulario vacío", async function () {
    spyOn(window, "fetch");
    vista = await montar(<Registro onLogin={function () {}} />);

    await hacerClick(buscarBoton(vista.contenedor, "Registrarme"));

    expect(vista.contenedor.textContent).toContain("El RUN es obligatorio.");
    expect(vista.contenedor.textContent).toContain("El nombre es obligatorio.");
    expect(vista.contenedor.textContent).toContain("La comuna es obligatorio.");
    expect(window.fetch).not.toHaveBeenCalled();
  });

  it("la lista de comunas cambia según la región elegida", async function () {
    vista = await montar(<Registro onLogin={function () {}} />);

    const comunas = vista.contenedor.querySelector("#comuna");
    expect(comunas.querySelectorAll("option").length).toBe(1); // solo el marcador

    await elegir(vista.contenedor.querySelector("#region"), "Región Metropolitana de Santiago");

    const textos = Array.from(comunas.querySelectorAll("option")).map((o) => o.textContent);
    expect(textos).toContain("Cerrillos");
  });

  it("rechaza un RUN con dígito verificador incorrecto", async function () {
    vista = await montar(<Registro onLogin={function () {}} />);

    await escribir(vista.contenedor.querySelector("#run"), "190110223");

    expect(vista.contenedor.textContent).toContain("El RUN no es válido.");
  });
});
