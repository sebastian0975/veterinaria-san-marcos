// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Contacto.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Contacto.jsx
// ============ DÓNDE ESTÁ ============
// it: muestra errores si el formulario está vacío
// it: confirma el envío cuando todos los campos son válidos

import {
  montar,
  buscarBoton,
  hacerClick,
  escribir,
  esperar,
} from "../utilidades-test.jsx";
import Contacto from "./Contacto.jsx";

// [PRUEBAS - CONTACTO] Validación y envío del formulario
// Escribe en un textarea (escribir() de utilidades solo sirve para inputs)
async function escribirArea(area, valor) {
  const asignar = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
  asignar.call(area, valor);
  area.dispatchEvent(new Event("input", { bubbles: true }));
  await esperar();
}

describe("Contacto", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra errores si el formulario está vacío", async function () {
    vista = await montar(<Contacto />);

    await hacerClick(buscarBoton(vista.contenedor, "Enviar mensaje"));

    expect(vista.contenedor.textContent).toContain("El nombre es obligatorio.");
    expect(vista.contenedor.textContent).toContain("El comentario es obligatorio.");
    expect(vista.contenedor.textContent).not.toContain("Gracias");
  });

  it("confirma el envío cuando todos los campos son válidos", async function () {
    vista = await montar(<Contacto />);

    await escribir(vista.contenedor.querySelector("#nombre"), "Ana");
    await escribir(vista.contenedor.querySelector("#correo"), "ana@gmail.com");
    await escribirArea(vista.contenedor.querySelector("#comentario"), "Hola, tengo una consulta.");
    await hacerClick(buscarBoton(vista.contenedor, "Enviar mensaje"));

    expect(vista.contenedor.textContent).toContain("Gracias, tu mensaje fue recibido.");
  });
});
