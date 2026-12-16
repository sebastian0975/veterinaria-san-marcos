// ============ QUÉ ES ============
// Página con un artículo del blog completo.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   data/blogs.js
// ============ DÓNDE ESTÁ ============
// blogs.find -> busca el artículo por el id que llega en la dirección

// [PÁGINA - detalle de artículo] Muestra un artículo completo según su id: #blog/{id}
import { blogs } from "../data/blogs";

function BlogDetalle({ id }) {
  const blog = blogs.find((articulo) => articulo.id === id);

  if (!blog) {
    return (
      <div className="alert alert-warning">
        Artículo no encontrado. <a href="#blog">Volver al blog</a>
      </div>
    );
  }

  return (
    <article>
      <h2>{blog.titulo}</h2>
      <img src={blog.imagen} alt={"Imagen de " + blog.titulo} className="img-fluid rounded mb-3" />
      <p>{blog.contenido}</p>
      <a href="#blog">Volver al blog</a>
    </article>
  );
}

export default BlogDetalle;
