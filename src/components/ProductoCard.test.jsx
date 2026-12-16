// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de components/ProductoCard.jsx.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utilidades-test.jsx, components/ProductoCard.jsx
// ============ DÓNDE ESTÁ ============
// it: muestra los datos del producto y llama a onAgregar al hacer click
// it: deshabilita el botón cuando no hay stock

import { montar, buscarBoton, hacerClick } from "../utilidades-test.jsx";
import ProductoCard from "./ProductoCard.jsx";

describe("ProductoCard", function () {
  let vista;

  afterEach(async function () {
    await vista.desmontar();
  });

  it("muestra los datos del producto y llama a onAgregar al hacer click", async function () {
    const producto = {
      id: 1,
      nombre: "Shampoo medicado",
      descripcion: "Para piel sensible",
      precio: 6990,
      stock: 5,
    };
    const onAgregar = jasmine.createSpy("onAgregar");

    vista = await montar(<ProductoCard producto={producto} onAgregar={onAgregar} />);

    expect(vista.contenedor.textContent).toContain("Shampoo medicado");
    expect(vista.contenedor.textContent).toContain("Stock: 5");

    await hacerClick(buscarBoton(vista.contenedor, "Agregar al carrito"));

    expect(onAgregar).toHaveBeenCalledWith(producto);
  });

  it("deshabilita el botón cuando no hay stock", async function () {
    const producto = {
      id: 2,
      nombre: "Pastilla antipulgas",
      descripcion: "Mensual",
      precio: 8990,
      stock: 0,
    };

    vista = await montar(
      <ProductoCard producto={producto} onAgregar={function () {}} />
    );

    expect(buscarBoton(vista.contenedor, "Sin stock").disabled).toBe(true);
  });
});
