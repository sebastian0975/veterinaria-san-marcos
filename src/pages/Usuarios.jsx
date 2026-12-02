import { useState, useEffect } from "react";
import { getUsuarios } from "../services/api";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    getUsuarios()
      .then(setUsuarios)
      .catch((error) => setMensaje(error.message));
  }, []);

  return (
    <div>
      <h2 className="mb-3">Usuarios</h2>

      {mensaje && <div className="alert alert-danger">{mensaje}</div>}

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>{usuario.rol.nombre}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Usuarios;
