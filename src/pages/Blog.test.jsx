// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de pages/Blog.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, pages/Blog.jsx, data/blogs.js
// ============ DÓNDE ESTÁ ============
// it: muestra un artículo por cada blog, con su imagen
// it: cada artículo enlaza a su detalle

import { montar } from "../utilidades-test.jsx";
import Blog from "./Blog.jsx";
import { blogs } from "../data/blogs.js";

// [PRUEBAS - BLOG] Se muestran todos los artículos, cada uno con su imagen y su enlace
describe("Blog", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra un artículo por cada blog, con su imagen", async function () {
    vista = await montar(<Blog />);

    expect(vista.contenedor.querySelectorAll("article").length).toBe(blogs.length);
    expect(vista.contenedor.querySelectorAll("img").length).toBe(blogs.length);
    expect(vista.contenedor.textContent).toContain(blogs[0].titulo);
  });

  it("cada artículo enlaza a su detalle", async function () {
    vista = await montar(<Blog />);

    const enlace = vista.contenedor.querySelector("a[href='#blog/" + blogs[0].id + "']");
    expect(enlace).not.toBeNull();
  });
});
