// ============ QUÉ ES ============
// Página con la lista de artículos del blog.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   data/blogs.js
// ============ DÓNDE ESTÁ ============
// blogs.map -> una tarjeta por artículo con enlace #blog/id

// [PÁGINA - blog] Lista de artículos. Cada artículo enlaza a su detalle: #blog/{id}
import { blogs } from "../data/blogs";

function Blog() {
  return (
    <section>
      <h2 className="mb-3">Blog</h2>
      <div className="row row-cols-1 row-cols-md-2 g-4">
        {blogs.map((blog) => (
          <article className="col" key={blog.id}>
            <div className="card h-100">
              <img
                src={blog.imagen}
                alt={"Imagen de " + blog.titulo}
                className="card-img-top producto-imagen"
              />
              <div className="card-body d-flex flex-column">
                <h3 className="h5 card-title">{blog.titulo}</h3>
                <p className="card-text">{blog.resumen}</p>
                <a className="btn btn-outline-success mt-auto" href={"#blog/" + blog.id}>
                  Leer más
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
