// ============ QUÉ ES ============
// Pie de página fijo en todas las páginas.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   nada (solo enlaces # a las páginas)
// ============ DÓNDE ESTÁ ============
// tres columnas: descripción, navegación y horario de atención

// [VISTA - pie de página] Información fija que aparece en todas las páginas.
function Footer() {
  return (
    <footer className="app-footer">
      <div className="container py-4">
        <div className="row">
          <div className="col-12 col-md-4 mb-3">
            <h2 className="h6">Veterinaria San Marcos</h2>
            <p className="mb-0">Tienda online de productos para mascotas.</p>
            <small>Tu mascota, siempre cuidada.</small>
          </div>
          <div className="col-12 col-md-4 mb-3">
            <h2 className="h6">Navegación</h2>
            <ul className="list-unstyled mb-0">
              <li><a className="text-white" href="#tienda">Tienda</a></li>
              <li><a className="text-white" href="#nosotros">Nosotros</a></li>
              <li><a className="text-white" href="#blog">Blog</a></li>
              <li><a className="text-white" href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div className="col-12 col-md-4 mb-3">
            <h2 className="h6">Atención</h2>
            <p className="mb-0">Lunes a sábado de 9:00 a 19:00 hrs.</p>
            <small>Escríbenos desde la página de Contacto.</small>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
