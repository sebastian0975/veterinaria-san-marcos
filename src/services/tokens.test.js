// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de services/tokens.js.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   services/tokens.js
// ============ DÓNDE ESTÁ ============
// it: un token con fecha futura no está vencido
// it: un token con fecha pasada está vencido
// it: un token sin fecha o dañado se considera vencido

import { tokenVencido } from "./tokens.js";

// [PRUEBAS - TOKEN] Revisa que la fecha de vencimiento del token se entienda bien
// Crea un token falso con solo la parte del medio (payload); la firma no se revisa aquí.
function tokenCon(datos) {
  return "encabezado." + btoa(JSON.stringify(datos)) + ".firma";
}

describe("tokenVencido", function () {
  it("un token con fecha futura no está vencido", function () {
    const futuro = Math.floor(Date.now() / 1000) + 3600;
    expect(tokenVencido(tokenCon({ exp: futuro }))).toBe(false);
  });

  it("un token con fecha pasada está vencido", function () {
    const pasado = Math.floor(Date.now() / 1000) - 60;
    expect(tokenVencido(tokenCon({ exp: pasado }))).toBe(true);
  });

  it("un token sin fecha o dañado se considera vencido", function () {
    expect(tokenVencido(tokenCon({ sub: "ana@duoc.cl" }))).toBe(true);
    expect(tokenVencido("token-dañado")).toBe(true);
  });
});
