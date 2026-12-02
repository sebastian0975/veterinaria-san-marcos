import { act } from "react";
import { createRoot } from "react-dom/client";

// Muestra un componente en la página y devuelve el contenedor para revisarlo
export async function montar(elemento) {
  const contenedor = document.createElement("div");
  document.body.appendChild(contenedor);
  const raiz = createRoot(contenedor);

  await act(async function () {
    raiz.render(elemento);
  });

  async function desmontar() {
    await act(async function () {
      raiz.unmount();
    });
    contenedor.remove();
  }

  return { contenedor, desmontar };
}

export function buscarBoton(contenedor, texto) {
  return Array.from(contenedor.querySelectorAll("button")).find(function (boton) {
    return boton.textContent.trim() === texto;
  });
}

export async function hacerClick(elemento) {
  await act(async function () {
    elemento.click();
  });
}

// Escribe en un input controlado por React
export async function escribir(input, valor) {
  const asignar = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value"
  ).set;

  await act(async function () {
    asignar.call(input, valor);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

// Espera a que terminen las promesas pendientes (por ejemplo un fetch)
export async function esperar() {
  await act(async function () {
    await new Promise(function (resolver) {
      setTimeout(resolver, 0);
    });
  });
}

// Respuesta falsa que simula lo que devuelve fetch
export function respuestaFalsa(datos, ok = true, status = 200) {
  return Promise.resolve({
    ok: ok,
    status: status,
    json: function () {
      return Promise.resolve(datos);
    },
  });
}
