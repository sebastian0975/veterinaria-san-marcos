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
