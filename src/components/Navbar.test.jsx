import { montar, buscarBoton, hacerClick } from "../utilidades-test.jsx";
import Navbar from "./Navbar.jsx";

describe("Navbar", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("el visitante ve Tienda e Ingresar, pero no Productos", async function () {
    vista = await montar(
      <Navbar
        usuario={null}
        paginaActual="tienda"
        cambiarPagina={function () {}}
        cerrarSesion={function () {}}
      />
    );

    expect(buscarBoton(vista.contenedor, "Tienda")).toBeDefined();
    expect(buscarBoton(vista.contenedor, "Ingresar")).toBeDefined();
    expect(buscarBoton(vista.contenedor, "Productos")).toBeUndefined();
  });

  it("el vendedor solo ve Productos y Órdenes", async function () {
    const vendedor = { nombre: "Vero", rol: "VENDEDOR" };

    vista = await montar(
      <Navbar
        usuario={vendedor}
        paginaActual="productos"
        cambiarPagina={function () {}}
        cerrarSesion={function () {}}
      />
    );

    expect(buscarBoton(vista.contenedor, "Productos")).toBeDefined();
    expect(buscarBoton(vista.contenedor, "Órdenes")).toBeDefined();
    expect(buscarBoton(vista.contenedor, "Usuarios")).toBeUndefined();
    expect(buscarBoton(vista.contenedor, "Tienda")).toBeUndefined();
  });

  it("al hacer click en un botón llama a cambiarPagina", async function () {
    const admin = { nombre: "Admin", rol: "ADMIN" };
    const cambiarPagina = jasmine.createSpy("cambiarPagina");

    vista = await montar(
      <Navbar
        usuario={admin}
        paginaActual="tienda"
        cambiarPagina={cambiarPagina}
        cerrarSesion={function () {}}
      />
    );

    await hacerClick(buscarBoton(vista.contenedor, "Productos"));

    expect(cambiarPagina).toHaveBeenCalledWith("productos");
  });
});
