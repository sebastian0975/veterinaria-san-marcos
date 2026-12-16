// ============ QUÉ ES ============
// Página informativa de la veterinaria, con imágenes y un video.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   nada (es solo contenido)
// ============ DÓNDE ESTÁ ============
// Nosotros() -> texto, imágenes de public/img y video de public/videos

// [PÁGINA - nosotros] Información de la veterinaria, imágenes propias y un video embebido.
function Nosotros() {
  return (
    <article>
      <h2 className="mb-3">Nosotros</h2>

      <div className="row align-items-center g-4 mb-4">
        <div className="col-12 col-md-6">
          <img src="/img/perro.jpg" alt="Perro sano en la veterinaria" className="img-fluid rounded" />
        </div>
        <div className="col-12 col-md-6">
          <p>
            Veterinaria San Marcos vende productos para el cuidado de mascotas en línea: alimento,
            antipulgas, higiene y medicamentos de uso común.
          </p>
          <p>Entregar productos de calidad y una compra simple, rápida y segura.</p>
        </div>
      </div>

      <figure className="mb-4">
        <video controls width="100%" preload="metadata" src="/videos/cuidados-de-mascota.mp4">
          Tu navegador no puede reproducir este video.
        </video>
        <figcaption className="text-muted mt-2">Cuidados básicos de tu mascota</figcaption>
      </figure>

      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6">
          <h3 className="h5">Sobre este proyecto</h3>
          <p>
            Tienda desarrollada para la asignatura Desarrollo Fullstack II, con React en el frontend,
            Spring Boot en el backend, MySQL como base de datos y JWT para el acceso por roles.
          </p>
        </div>
        <div className="col-12 col-md-6">
          <img src="/img/gato.webp" alt="Gato atendido en la veterinaria" className="img-fluid rounded" />
        </div>
      </div>
    </article>
  );
}

export default Nosotros;
