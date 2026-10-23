import React, { act } from "react";
import { createRoot } from "react-dom/client";
import Navbar from "./Navbar.jsx";

describe("Pruebas del menú de navegación", function () {
  let contenedor;
  let raiz;

  beforeEach(async function () {
    contenedor = document.createElement("div");
    document.body.appendChild(contenedor);
    raiz = createRoot(contenedor);

    await act(async function () {
      raiz.render(
        <Navbar
          cambiarPagina={function () {}}
          paginaActual="inicio"
        />
      );
    });
  });

  afterEach(async function () {
    await act(async function () {
      raiz.unmount();
    });

    contenedor.remove();
  });

  it("debe mostrar el nombre de la veterinaria", function () {
    expect(contenedor.textContent).toContain("Veterinaria San Marcos");
  });

  it("debe mostrar las cuatro opciones del menú", function () {
    expect(contenedor.textContent).toContain("Inicio");
    expect(contenedor.textContent).toContain("Servicios");
    expect(contenedor.textContent).toContain("Citas");
    expect(contenedor.textContent).toContain("Contacto");
  });

  it("debe navegar a Servicios al pulsar el botón", async function () {
    let paginaSeleccionada = "";

    await act(async function () {
      raiz.render(
        <Navbar
          cambiarPagina={function (pagina) {
            paginaSeleccionada = pagina;
          }}
          paginaActual="inicio"
        />
      );
    });

    const botones = contenedor.querySelectorAll("button");
    const botonServicios = Array.from(botones).find(
      function (boton) {
        return boton.textContent.trim() === "Servicios";
      }
    );

    expect(botonServicios).toBeDefined();

    await act(async function () {
      botonServicios.click();
    });

    expect(paginaSeleccionada).toBe("servicios");
  });

  it("debe mostrar el botón Inicio", function () {
    const botonInicio = Array.from(
      contenedor.querySelectorAll("button")
    ).find(function (boton) {
      return boton.textContent.trim() === "Inicio";
    });

    expect(botonInicio).toBeDefined();
  });

  it("debe navegar a Contacto al pulsar el botón", async function () {
    let paginaSeleccionada = "";

    await act(async function () {
      raiz.render(
        <Navbar
          cambiarPagina={function (pagina) {
            paginaSeleccionada = pagina;
          }}
          paginaActual="inicio"
        />
      );
    });

    const botonContacto = Array.from(
      contenedor.querySelectorAll("button")
    ).find(function (boton) {
      return boton.textContent.trim() === "Contacto";
    });

    expect(botonContacto).toBeDefined();

    await act(async function () {
      botonContacto.click();
    });

    expect(paginaSeleccionada).toBe("contacto");
  });
});