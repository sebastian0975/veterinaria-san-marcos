// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de services/permisos.js.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   services/permisos.js
// ============ DÓNDE ESTÁ ============
// it: cada rol solo puede ver las páginas que le corresponden

import { puedeVer, paginaInicial } from "./permisos.js";

describe("permisos", function () {
  it("cada rol solo puede ver las páginas que le corresponden", function () {
    expect(puedeVer("ADMIN", "usuarios")).toBe(true);
    expect(puedeVer("VENDEDOR", "productos")).toBe(true);
    expect(puedeVer("VENDEDOR", "usuarios")).toBe(false);
    expect(puedeVer("CLIENTE", "ordenes")).toBe(false);
    expect(puedeVer(null, "tienda")).toBe(true);
    expect(paginaInicial("VENDEDOR")).toBe("productos");
  });
});
