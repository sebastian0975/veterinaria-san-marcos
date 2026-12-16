// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de components/Navbar.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, components/Navbar.jsx
// ============ DÓNDE ESTÁ ============
// it: el visitante ve Tienda, Nosotros, Blog, Contacto e Ingresar, pero no Productos
// it: el vendedor ve Productos y Órdenes, pero no Usuarios
// it: el administrador ve Usuarios y la página activa queda marcada
// it: muestra la cantidad de productos del carrito

import { montar } from "../utilidades-test.jsx";
import Navbar from "./Navbar.jsx";

// [PRUEBAS - MENÚ] Revisa qué enlaces ve cada tipo de usuario
// Busca un enlace (a) por su texto visible
function buscarEnlace(contenedor, texto) {
  return Array.from(contenedor.querySelectorAll("a")).find(function (enlace) {
    return enlace.textContent.trim() === texto;
  });
}

describe("Navbar", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("el visitante ve Tienda, Nosotros, Blog, Contacto e Ingresar, pero no Productos", async function () {
    vista = await montar(
      <Navbar usuario={null} paginaActual="tienda" cerrarSesion={function () {}} />
    );

    expect(buscarEnlace(vista.contenedor, "Tienda").getAttribute("href")).toBe("#tienda");
    expect(buscarEnlace(vista.contenedor, "Nosotros")).toBeDefined();
    expect(buscarEnlace(vista.contenedor, "Blog")).toBeDefined();
    expect(buscarEnlace(vista.contenedor, "Contacto")).toBeDefined();
    expect(buscarEnlace(vista.contenedor, "Ingresar").getAttribute("href")).toBe("#login");
    expect(buscarEnlace(vista.contenedor, "Productos")).toBeUndefined();
  });

  it("el vendedor ve Productos y Órdenes, pero no Usuarios", async function () {
    vista = await montar(
      <Navbar
        usuario={{ nombre: "Vero", rol: "VENDEDOR" }}
        paginaActual="productos"
        cerrarSesion={function () {}}
      />
    );

    expect(buscarEnlace(vista.contenedor, "Productos")).toBeDefined();
    expect(buscarEnlace(vista.contenedor, "Órdenes")).toBeDefined();
    expect(buscarEnlace(vista.contenedor, "Usuarios")).toBeUndefined();
  });

  it("el administrador ve Usuarios y la página activa queda marcada", async function () {
    vista = await montar(
      <Navbar
        usuario={{ nombre: "Admin", rol: "ADMIN" }}
        paginaActual="usuarios"
        cerrarSesion={function () {}}
      />
    );

    expect(buscarEnlace(vista.contenedor, "Usuarios")).toBeDefined();
    expect(buscarEnlace(vista.contenedor, "Usuarios").getAttribute("aria-current")).toBe("page");
  });

  it("muestra la cantidad de productos del carrito", async function () {
    vista = await montar(
      <Navbar usuario={null} paginaActual="tienda" cerrarSesion={function () {}} cantidadCarrito={3} />
    );

    expect(buscarEnlace(vista.contenedor, "Carrito (3)")).toBeDefined();
  });
});
