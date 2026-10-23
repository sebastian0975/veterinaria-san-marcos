function Contacto({ cambiarPagina }) {
  return (
    <div className="container py-4">
      <div className="seccion-inicio">
        <h1 className="titulo-verde text-center mb-4">
          Contáctanos
        </h1>

        <p className="text-center mb-4">
          Estamos aquí para ayudarte a cuidar de tus mascotas.
        </p>

        <div className="row g-4">
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h4 className="titulo-verde">📍 Ubicación</h4>
                <p>Rancagua, Chile.</p>

                <h4 className="titulo-verde mt-4">📞 Teléfono</h4>
                <p>+56 9 1234 5678</p>

                <h4 className="titulo-verde mt-4">✉️ Correo</h4>
                <p>contacto@veterinariasanmarcos.cl</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h4 className="titulo-verde">
                  Atención veterinaria
                </h4>

                <p>
                  Atendemos perros, gatos, conejos y aves.
                  Consulta por nuestros servicios disponibles.
                </p>

                <button
                  className="btn boton-verde mt-3"
                  onClick={() => cambiarPagina("citas")}
                >
                  Solicitar una cita
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacto;