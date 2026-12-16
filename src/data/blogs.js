// ============ QUÉ ES ============
// Datos de los artículos del blog (lista fija en JavaScript).
// ============ SE COMUNICA CON ============
// Recibe de: pages/Blog.jsx, pages/BlogDetalle.jsx
// Llama a:   nadie (no usa otros archivos)
// ============ DÓNDE ESTÁ ============
// export const blogs -> arreglo con id, imagen, título, resumen y contenido

// [DATOS - blog] Artículos de la sección Blog.
// Para agregar un artículo, copia un bloque y cambia el id (debe ser único).
export const blogs = [
  {
    id: "1",
    imagen: "/img/perro.jpg",
    titulo: "Cómo elegir el alimento para tu perro",
    resumen: "Consejos simples para escoger una comida adecuada según la edad y el tamaño.",
    contenido:
      "El alimento ideal depende de la edad, el peso y la actividad de tu perro. " +
      "Revisa que la etiqueta indique la etapa de vida (cachorro, adulto o senior) " +
      "y cambia de alimento de forma gradual, mezclando ambos durante una semana.",
  },
  {
    id: "2",
    imagen: "/img/gato.webp",
    titulo: "Cuidados básicos para tu gato",
    resumen: "Higiene, vacunas y control de peso para mantener a tu gato sano.",
    contenido:
      "Los gatos necesitan agua fresca todos los días, un espacio limpio para su arenero " +
      "y controles veterinarios periódicos. Además, el cepillado semanal ayuda a reducir " +
      "el pelo que se traga al asearse.",
  },
];
