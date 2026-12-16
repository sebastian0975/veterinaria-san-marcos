// ============ QUÉ ES ============
// Pruebas unitarias (Jasmine + Karma) de utils/validaciones.js.
// ============ SE COMUNICA CON ============
// Recibe de: Karma (se ejecuta con npm test)
// Llama a:   utils/validaciones.js
// ============ DÓNDE ESTÁ ============
// it: requerido rechaza textos vacíos o solo con espacios
// it: maximo y rangoLargo controlan el largo del texto
// it: numeroNoNegativo y enteroNoNegativo rechazan negativos y decimales cuando corresponde
// it: correoPermitido acepta solo los dominios del curso
// it: runValido acepta solo RUN con dígito verificador correcto
// it: validarCampo devuelve el primer error de la lista
// it: validarFormulario devuelve solo los campos con error

import {
  requerido,
  maximo,
  rangoLargo,
  numeroNoNegativo,
  enteroNoNegativo,
  correoPermitido,
  runValido,
  validarCampo,
  validarFormulario,
} from "./validaciones.js";

// [PRUEBAS] Pruebas de las reglas de validación del frontend
describe("validaciones", function () {
  it("requerido rechaza textos vacíos o solo con espacios", function () {
    expect(requerido("El nombre")("   ")).toBe("El nombre es obligatorio.");
    expect(requerido("El nombre")("Ana")).toBe("");
  });

  it("maximo y rangoLargo controlan el largo del texto", function () {
    expect(maximo(3, "El código")("abcd")).toContain("no puede tener más de 3");
    expect(rangoLargo(4, 10, "La contraseña")("abc")).toContain("entre 4 y 10");
    expect(rangoLargo(4, 10, "La contraseña")("abcd")).toBe("");
  });

  it("numeroNoNegativo y enteroNoNegativo rechazan negativos y decimales cuando corresponde", function () {
    expect(numeroNoNegativo("El precio")("-5")).toContain("mayor o igual a 0");
    expect(numeroNoNegativo("El precio")("0")).toBe("");
    expect(enteroNoNegativo("El stock")("2.5")).toContain("entero");
    expect(enteroNoNegativo("El stock")("3")).toBe("");
  });

  it("correoPermitido acepta solo los dominios del curso", function () {
    expect(correoPermitido()("ana@duoc.cl")).toBe("");
    expect(correoPermitido()("ana@gmail.com")).toBe("");
    expect(correoPermitido()("ana@hotmail.com")).toContain("Solo se permiten");
    expect(correoPermitido()("ana.correo")).toContain("formato");
    expect(correoPermitido()("")).toContain("obligatorio");
  });

  it("runValido acepta solo RUN con dígito verificador correcto", function () {
    expect(runValido()("190110222")).toBe("");
    expect(runValido()("190110223")).toContain("no es válido");
    expect(runValido()("19.011.022-2")).toContain("sin puntos ni guion");
    expect(runValido()("")).toBe("");
  });

  it("validarCampo devuelve el primer error de la lista", function () {
    const reglas = [requerido("El nombre"), maximo(5, "El nombre")];
    expect(validarCampo("", reglas)).toBe("El nombre es obligatorio.");
    expect(validarCampo("demasiado largo", reglas)).toContain("no puede tener más de 5");
  });

  it("validarFormulario devuelve solo los campos con error", function () {
    const esquema = {
      nombre: [requerido("El nombre")],
      email: [correoPermitido()],
    };
    const errores = validarFormulario({ nombre: "Ana", email: "ana@duoc.cl" }, esquema);
    expect(errores).toEqual({});

    const conErrores = validarFormulario({ nombre: "", email: "x" }, esquema);
    expect(Object.keys(conErrores)).toEqual(["nombre", "email"]);
  });
});
