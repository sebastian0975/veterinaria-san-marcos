// ============ QUÉ ES ============
// Un campo de formulario reutilizable: etiqueta + control + ayuda + mensaje de error.
// ============ SE COMUNICA CON ============
// Recibe de: pages/Contacto.jsx, pages/Login.jsx, pages/Ordenes.jsx, pages/Productos.jsx,
//            pages/Registro.jsx, pages/Usuarios.jsx
// Llama a:   nada (solo dibuja)
// ============ DÓNDE ESTÁ ============
// CampoFormulario() -> según las props dibuja select, textarea o input
// aria-invalid / aria-describedby -> accesibilidad (une el campo con su error)

// [FORMULARIO - componente] Un campo completo: etiqueta + control + ayuda + mensaje de error.
// Se usa en TODOS los formularios para que se vean y se comporten igual.
//
// Props:
//   id          -> une la etiqueta con el control (accesibilidad)
//   etiqueta    -> texto visible del campo
//   error       -> mensaje de error ("" si el campo está bien)
//   ayuda       -> sugerencia que orienta antes de escribir (ej: "Ej: 190110222")
//   multilinea  -> true para una caja de texto larga (textarea)
//   opciones    -> si se entrega una lista [{ valor, texto }], el campo es una lista desplegable
//   marcador    -> texto de la primera opción de la lista (ej: "Seleccione...")
//   ...resto    -> otras propiedades (name, value, onChange, type, autoComplete...)
function CampoFormulario({
  id,
  etiqueta,
  error,
  ayuda = "",
  multilinea = false,
  opciones = null,
  marcador = "Seleccione...",
  ...resto
}) {
  const idError = id + "-error";
  const idAyuda = id + "-ayuda";

  // Si hay error, el campo lo describe; si no, describe la sugerencia
  const descritoPor = error ? idError : ayuda ? idAyuda : undefined;
  const accesibilidad = {
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": descritoPor,
  };
  const clases = "form-control" + (error ? " is-invalid" : "");

  let control;
  if (opciones) {
    control = (
      <select id={id} className={"form-select" + (error ? " is-invalid" : "")} {...accesibilidad} {...resto}>
        <option value="">{marcador}</option>
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.texto}
          </option>
        ))}
      </select>
    );
  } else if (multilinea) {
    control = <textarea id={id} className={clases} {...accesibilidad} {...resto} />;
  } else {
    control = <input id={id} className={clases} {...accesibilidad} {...resto} />;
  }

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {etiqueta}
      </label>
      {control}
      {!error && ayuda && (
        <div id={idAyuda} className="form-text">
          {ayuda}
        </div>
      )}
      {error && (
        <div id={idError} className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  );
}

export default CampoFormulario;
