// ============ QUÉ ES ============
// Reglas de validación reutilizables para todos los formularios.
// ============ SE COMUNICA CON ============
// Recibe de: pages/Contacto.jsx, pages/Login.jsx, pages/Productos.jsx, pages/Registro.jsx,
//            pages/Usuarios.jsx
// Llama a:   nadie (no usa otros archivos)
// ============ DÓNDE ESTÁ ============
// requerido, maximo, rangoLargo -> reglas de texto
// numeroNoNegativo, enteroNoNegativo -> reglas de números
// correoPermitido -> correo con dominio permitido
// runValido + calcularDigitoVerificador -> RUN chileno
// validarCampo() y validarFormulario() -> aplican las reglas

// [VALIDAR] Reglas de formulario reutilizables.
//
// Cómo se usa:
//   1. Cada campo tiene una lista de reglas. Ej: [requerido("El nombre"), maximo(50, "El nombre")]
//   2. Cada regla es una función: recibe el valor y devuelve un mensaje de error, o "" si está bien.
//   3. validarFormulario() revisa todos los campos y devuelve { campo: "mensaje" } solo con los errores.
//
// Así cualquier formulario valida igual y los mensajes salen siempre del mismo lugar.

const DOMINIOS_PERMITIDOS = ["@duoc.cl", "@profesor.duoc.cl", "@gmail.com"];

// [VALIDAR - regla] El campo no puede estar vacío
export function requerido(nombreCampo) {
  return function (valor) {
    if (String(valor ?? "").trim() === "") {
      return nombreCampo + " es obligatorio.";
    }
    return "";
  };
}

// [VALIDAR - regla] El texto no puede tener más de "max" caracteres
export function maximo(max, nombreCampo) {
  return function (valor) {
    if (String(valor ?? "").length > max) {
      return nombreCampo + " no puede tener más de " + max + " caracteres.";
    }
    return "";
  };
}

// [VALIDAR - regla] El texto debe tener entre "min" y "max" caracteres
export function rangoLargo(min, max, nombreCampo) {
  return function (valor) {
    const largo = String(valor ?? "").length;
    if (largo < min || largo > max) {
      return nombreCampo + " debe tener entre " + min + " y " + max + " caracteres.";
    }
    return "";
  };
}

// [VALIDAR - regla] Debe ser un número y no puede ser negativo
export function numeroNoNegativo(nombreCampo) {
  return function (valor) {
    if (String(valor ?? "").trim() === "") {
      return ""; // si está vacío, lo revisa la regla "requerido"
    }
    const numero = Number(valor);
    if (Number.isNaN(numero) || numero < 0) {
      return nombreCampo + " debe ser un número mayor o igual a 0.";
    }
    return "";
  };
}

// [VALIDAR - regla] Debe ser un número entero y no negativo (ej. stock)
export function enteroNoNegativo(nombreCampo) {
  return function (valor) {
    if (String(valor ?? "").trim() === "") {
      return "";
    }
    const numero = Number(valor);
    if (!Number.isInteger(numero) || numero < 0) {
      return nombreCampo + " debe ser un número entero mayor o igual a 0.";
    }
    return "";
  };
}

// [VALIDAR - regla] El correo tiene formato válido y un dominio permitido
export function correoPermitido() {
  return function (valor) {
    const correo = String(valor ?? "").trim().toLowerCase();
    if (correo === "") {
      return "El correo es obligatorio.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(correo)) {
      return "El correo no tiene un formato válido.";
    }
    const dominioValido = DOMINIOS_PERMITIDOS.some(function (dominio) {
      return correo.endsWith(dominio);
    });
    if (!dominioValido) {
      return "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.";
    }
    return "";
  };
}

// [VALIDAR - regla] El RUN se escribe sin puntos ni guion y su dígito verificador debe ser correcto
export function runValido() {
  return function (valor) {
    const run = String(valor ?? "").trim().toUpperCase();
    if (run === "") {
      return ""; // si está vacío, lo revisa la regla "requerido"
    }
    if (!/^[0-9]{7,8}[0-9K]$/.test(run)) {
      return "El RUN debe escribirse sin puntos ni guion, por ejemplo 190110222.";
    }
    const dvEsperado = calcularDigitoVerificador(run.slice(0, -1));
    if (dvEsperado !== run.slice(-1)) {
      return "El RUN no es válido.";
    }
    return "";
  };
}

// [VALIDAR - algoritmo] Multiplica cada dígito por 2,3,4,5,6,7 (desde la derecha), suma,
// y calcula 11 - (suma módulo 11). 11 se vuelve 0 y 10 se vuelve K.
function calcularDigitoVerificador(cuerpo) {
  let suma = 0;
  let factor = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * factor;
    factor = factor < 7 ? factor + 1 : 2;
  }
  const resto = 11 - (suma % 11);
  if (resto === 11) return "0";
  if (resto === 10) return "K";
  return String(resto);
}

// [VALIDAR - regla] Una fecha no puede ser futura. Si está vacía, no se revisa (es opcional).
export function fechaNoFutura(nombreCampo) {
  return function (valor) {
    if (String(valor ?? "").trim() === "") {
      return "";
    }
    const hoy = new Date();
    const hoyTexto =
      hoy.getFullYear() + "-" +
      String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
      String(hoy.getDate()).padStart(2, "0");
    if (String(valor) > hoyTexto) {
      return nombreCampo + " no puede ser una fecha futura.";
    }
    return "";
  };
}

// [VALIDAR - un campo] Aplica las reglas en orden y devuelve el primer error (o "")
export function validarCampo(valor, reglas) {
  for (const regla of reglas) {
    const mensaje = regla(valor);
    if (mensaje) {
      return mensaje;
    }
  }
  return "";
}

// [VALIDAR - formulario] Revisa todos los campos del esquema.
// Devuelve un objeto solo con los campos que tienen error. Si está vacío, el formulario es válido.
export function validarFormulario(valores, esquema) {
  const errores = {};
  for (const campo of Object.keys(esquema)) {
    const mensaje = validarCampo(valores[campo], esquema[campo]);
    if (mensaje) {
      errores[campo] = mensaje;
    }
  }
  return errores;
}
