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
      <p>{blog.contenido}</p>
      <a href="#blog">Volver al blog</a>
    </article>
  );
}

export default BlogDetalle;
