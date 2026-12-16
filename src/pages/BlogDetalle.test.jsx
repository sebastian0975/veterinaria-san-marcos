// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/BlogDetalle.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/BlogDetalle.jsx, data/blogs.js
// ============ DÓNDE ESTÁ ============
// it: muestra el título del artículo pedido
// it: si el artículo no existe, muestra un aviso

import { montar } from "../utilidades-test.jsx";
import BlogDetalle from "./BlogDetalle.jsx";
import { blogs } from "../data/blogs.js";

// [PRUEBAS - BLOG] El artículo correcto se muestra y un id inexistente avisa
describe("BlogDetalle", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra el título del artículo pedido", async function () {
    vista = await montar(<BlogDetalle id={blogs[0].id} />);

    expect(vista.contenedor.textContent).toContain(blogs[0].titulo);
  });

  it("si el artículo no existe, muestra un aviso", async function () {
    vista = await montar(<BlogDetalle id="999" />);

    expect(vista.contenedor.textContent).toContain("Artículo no encontrado");
  });
});
