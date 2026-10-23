function Navbar({ cambiarPagina, paginaActual }) {
  const paginas = [
    { nombre: "Inicio", valor: "inicio" },
    { nombre: "Servicios", valor: "servicios" },
    { nombre: "Citas", valor: "citas" },
    { nombre: "Contacto", valor: "contacto" },
  ];

  return (
    <header
      style={{
        backgroundColor: "#2e7d32",
        color: "white",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "30px", fontWeight: "bold" }}>
        Veterinaria San Marcos
      </h1>

      <nav
        className="d-flex flex-wrap justify-content-center gap-2"
        style={{ marginTop: "15px" }}
      >
        {paginas.map((pagina) => (
          <button
            key={pagina.valor}
            type="button"
            onClick={() => cambiarPagina(pagina.valor)}
            style={{
              backgroundColor:
                paginaActual === pagina.valor ? "#1b5e20" : "transparent",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "10px 16px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {pagina.nombre}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;