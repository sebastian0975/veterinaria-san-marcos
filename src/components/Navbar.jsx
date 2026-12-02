import { paginasPermitidas } from "../services/permisos";

const nombresPaginas = {
  tienda: "Tienda",
  productos: "Productos",
  ordenes: "Órdenes",
  usuarios: "Usuarios",
};

function Navbar({ usuario, paginaActual, cambiarPagina, cerrarSesion }) {
  const rol = usuario ? usuario.rol : null;
  const paginas = paginasPermitidas(rol);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">
        <span className="navbar-brand">Veterinaria San Marcos</span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto">
            {paginas.map((pagina) => (
              <li className="nav-item" key={pagina}>
                <button
                  type="button"
                  className={
                    "nav-link btn btn-link " +
                    (paginaActual === pagina ? "active fw-bold" : "")
                  }
                  onClick={() => cambiarPagina(pagina)}
                >
                  {nombresPaginas[pagina]}
                </button>
              </li>
            ))}
          </ul>

          {usuario ? (
            <div className="d-flex align-items-center gap-2 text-white">
              <span>
                {usuario.nombre} ({usuario.rol})
              </span>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={cerrarSesion}
              >
                Salir
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => cambiarPagina("login")}
            >
              Ingresar
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
