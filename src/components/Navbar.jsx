// ============ QUÉ ES ============
// Menú de navegación. Las opciones cambian según la sesión y el rol.
// ============ SE COMUNICA CON ============
// Recibe de: App.jsx
// Llama a:   services/permisos.js
// ============ DÓNDE ESTÁ ============
// paginasPublicas  -> enlaces que ve cualquiera
// paginasPrivadas  -> enlaces según el rol (paginasPermitidas)
// Carrito (n)      -> cantidad de productos que llega de App.jsx
// botón Salir / Ingresar -> cierra sesión o va al login

// [VISTA - menú] Barra de navegación. Cada opción es un enlace (#pagina).
// Las opciones que se ven dependen de si hay sesión y del rol del usuario.
import { paginasPermitidas } from "../services/permisos";

// Nombre visible de cada página
const nombres = {
  tienda: "Tienda",
  nosotros: "Nosotros",
  blog: "Blog",
  contacto: "Contacto",
  productos: "Productos",
  ordenes: "Órdenes",
  usuarios: "Usuarios",
};

// [ROL] Páginas que ve cualquier visitante
const paginasPublicas = ["tienda", "nosotros", "blog", "contacto"];

function Navbar({ usuario, paginaActual, cerrarSesion, cantidadCarrito = 0 }) {
  const rol = usuario ? usuario.rol : null;

  // [ROL] Páginas privadas según el rol. "tienda" ya está en las públicas.
  const paginasPrivadas = paginasPermitidas(rol).filter((pagina) => pagina !== "tienda");
  const paginas = [...paginasPublicas, ...paginasPrivadas];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">
        <span className="navbar-brand">Veterinaria San Marcos</span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto">
            {paginas.map((pagina) => (
              <li className="nav-item" key={pagina}>
                <a
                  className={"nav-link" + (paginaActual === pagina ? " active fw-bold" : "")}
                  href={"#" + pagina}
                  aria-current={paginaActual === pagina ? "page" : undefined}
                >
                  {nombres[pagina]}
                </a>
              </li>
            ))}
          </ul>

          {/* [CARRITO] Enlace al carrito con la cantidad de productos */}
          <a className="btn btn-light btn-sm me-2" href="#tienda">
            Carrito ({cantidadCarrito})
          </a>

          {usuario ? (
            <div className="d-flex align-items-center gap-2 text-white">
              <span>
                {usuario.nombre} ({usuario.rol})
              </span>
              <button type="button" className="btn btn-outline-light btn-sm" onClick={cerrarSesion}>
                Salir
              </button>
            </div>
          ) : (
            <a className="btn btn-outline-light btn-sm" href="#login">
              Ingresar
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
