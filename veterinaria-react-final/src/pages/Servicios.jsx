const servicios = [
{
nombre: "Consulta general",
descripcion:
"Evaluación general de la salud de perros, gatos y otras mascotas.",
icono: "🩺",
},
{
nombre: "Vacunación",
descripcion:
"Aplicación y control de vacunas para prevenir enfermedades.",
icono: "💉",
},
{
nombre: "Cirugía menor",
descripcion:
"Procedimientos veterinarios menores según evaluación profesional.",
icono: "🏥",
},
{
nombre: "Desparasitación",
descripcion:
"Tratamientos para prevenir y controlar parásitos.",
icono: "🐾",
},
{
nombre: "Control de peso",
descripcion:
"Seguimiento del peso y recomendaciones para el cuidado de tu mascota.",
icono: "⚖️",
},
];

function Servicios({ cambiarPagina }) {
return ( <div className="container py-4"> <section className="text-center mb-5"> <h1 className="titulo-verde mb-3">Nuestros servicios</h1>

```
    <p className="lead">
      Conoce los servicios disponibles en Veterinaria San Marcos.
    </p>

    <p>
      Selecciona el servicio que necesita tu mascota y solicita una cita.
    </p>
  </section>

  <div className="row g-4">
    {servicios.map((servicio) => (
      <div
        className="col-12 col-md-6 col-lg-4"
        key={servicio.nombre}
      >
        <div className="card tarjeta-servicio shadow-sm h-100">
          <div className="card-body d-flex flex-column text-center">
            <div className="display-3 mb-3">{servicio.icono}</div>

            <h5 className="card-title">{servicio.nombre}</h5>

            <p className="card-text flex-grow-1">
              {servicio.descripcion}
            </p>

            <button
              type="button"
              className="btn boton-verde mt-3"
              onClick={() => cambiarPagina("citas")}
            >
              Solicitar cita
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>

  <section className="text-center mt-5 p-4 bg-white rounded shadow-sm">
    <h2 className="titulo-verde">¿Necesitas atención para tu mascota?</h2>

    <p className="mt-3">
      Agenda una cita con Veterinaria San Marcos.
    </p>

    <button
      type="button"
      className="btn boton-verde btn-lg"
      onClick={() => cambiarPagina("citas")}
    >
      Agendar una cita
    </button>
  </section>
</div>


);
}

export default Servicios;
