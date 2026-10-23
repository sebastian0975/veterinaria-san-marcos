function Inicio({ cambiarPagina }) {
const servicios = [
{
icono: "🩺",
nombre: "Consulta general",
descripcion: "Atención y evaluación de la salud de tu mascota.",
},
{
icono: "💉",
nombre: "Vacunación",
descripcion: "Prevención de enfermedades mediante vacunas.",
},
{
icono: "🐾",
nombre: "Desparasitación",
descripcion: "Cuidados para ayudar a mantener sana a tu mascota.",
},
];

return ( <div className="container py-4"> <section className="seccion-inicio text-center"> <div className="display-1 mb-3">🐶 🐱</div>

```
    <h1 className="titulo-verde titulo-principal">
      Bienvenidos a Veterinaria San Marcos
    </h1>

    <p className="lead mt-3">
      Cuidamos la salud y el bienestar de tus mascotas.
    </p>

    <p className="mt-3">
      Ofrecemos atención veterinaria para perros, gatos y otras mascotas,
      con servicios orientados a su cuidado y prevención de enfermedades.
    </p>

    <button
      type="button"
      className="btn boton-verde btn-lg mt-3"
      onClick={() => cambiarPagina("citas")}
    >
      Solicitar una cita
    </button>
  </section>

  <h2 className="titulo-verde text-center mb-4">
    Nuestros principales servicios
  </h2>

  <div className="row g-4">
    {servicios.map((servicio) => (
      <div className="col-12 col-md-4" key={servicio.nombre}>
        <button
          type="button"
          className="card tarjeta-servicio shadow-sm w-100 text-center"
          style={{ cursor: "pointer" }}
          onClick={() => cambiarPagina("servicios")}
        >
          <div className="card-body">
            <div className="display-4">{servicio.icono}</div>

            <h5 className="card-title mt-3">{servicio.nombre}</h5>

            <p className="card-text">{servicio.descripcion}</p>

            <span className="btn boton-verde mt-2">
              Ver servicios
            </span>
          </div>
        </button>
      </div>
    ))}
  </div>
</div>


);
}

export default Inicio;
