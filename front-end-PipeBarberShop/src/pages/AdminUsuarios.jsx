import { useEffect, useState } from "react";
import NavbarAdmin from "../components/Navbar/NavbarAdmin";
import { 
  crearUsuarioAdmin, 
  actualizarUsuario,
  listarUsuarios as fetchUsuarios, 
  eliminarUsuario as deleteUsuario 
} from "../services/UsuarioAdminService";

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevo, setNuevo] = useState({ 
    nombre: "", 
    correo: "", 
    telefono: "",
    contrasenna: "",
    rol: "USER"
  });
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const data = await fetchUsuarios();
      setUsuarios(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (!nuevo.nombre || !nuevo.correo) {
        setError("Nombre y correo son requeridos");
        setLoading(false);
        return;
      }

      if (editando) {
        const usuarioActualizado = {
          nombre: nuevo.nombre,
          correo: nuevo.correo,
          telefono: nuevo.telefono,
          rol: nuevo.rol
        };

        if (nuevo.contrasenna) {
          usuarioActualizado.contrasenna = nuevo.contrasenna;
        }

        const data = await actualizarUsuario(editando.id, usuarioActualizado);
        setSuccess("Usuario actualizado correctamente");
        setUsuarios(usuarios.map(u => u.id === editando.id ? data : u));
        setEditando(null);
      } else {

        if (!nuevo.contrasenna) {
          setError("La contraseña es requerida para crear un usuario");
          setLoading(false);
          return;
        }

        const data = await crearUsuarioAdmin(nuevo);
        setSuccess("Usuario creado correctamente");
        setUsuarios([...usuarios, data]);
      }

      setNuevo({ nombre: "", correo: "", telefono: "", contrasenna: "", rol: "USER" });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Está seguro de eliminar este usuario?")) return;

    try {
      await deleteUsuario(id);
      setUsuarios(usuarios.filter((u) => u.id !== id));
      setSuccess("Usuario eliminado");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNuevo({ ...nuevo, [name]: value });
  };

  const handleEdit = (usuario) => {
    setEditando(usuario);
    setNuevo({
      nombre: usuario.nombre,
      correo: usuario.correo,
      telefono: usuario.telefono || "",
      contrasenna: "",
      rol: usuario.rol
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelar = () => {
    setEditando(null);
    setNuevo({ nombre: "", correo: "", telefono: "", contrasenna: "", rol: "USER" });
    setError("");
  };

  return (
    <>
      <NavbarAdmin />
      <div className="container my-4">
        <h2 className="mb-4">
          {editando ? "Editar Usuario" : "Crear Nuevo Usuario"}
        </h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="card p-4 mb-4">
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nombre *</label>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={nuevo.nombre}
                onChange={handleChange}
                className="form-control"
                required
                disabled={loading}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Correo *</label>
              <input
                type="email"
                name="correo"
                placeholder="correo@example.com"
                value={nuevo.correo}
                onChange={handleChange}
                className="form-control"
                required
                disabled={loading}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                name="telefono"
                placeholder="+56912345678"
                value={nuevo.telefono}
                onChange={handleChange}
                className="form-control"
                disabled={loading}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Rol *</label>
              <select
                name="rol"
                value={nuevo.rol}
                onChange={handleChange}
                className="form-select"
                required
                disabled={loading}
              >
                <option value="USER">Usuario</option>
                <option value="ADMIN">Administrador</option>
              </select>
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">
                Contraseña {editando ? "(dejar vacío para mantener actual)" : "*"}
              </label>
              <input
                type="password"
                name="contrasenna"
                placeholder={editando ? "Dejar vacío para no cambiar" : "Mínimo 6 caracteres"}
                value={nuevo.contrasenna}
                onChange={handleChange}
                className="form-control"
                required={!editando}
                disabled={loading}
              />
            </div>

            <div className="col-12">
              <button 
                type="submit" 
                className="btn btn-primary me-2"
                disabled={loading}
              >
                {loading ? (editando ? "Actualizando..." : "Creando...") : (editando ? "Actualizar Usuario" : "Crear Usuario")}
              </button>
              {editando && (
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleCancelar}
                  disabled={loading}
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </form>

        <h2 className="mb-4">Usuarios Existentes</h2>
        
        {usuarios.length === 0 ? (
          <div className="alert alert-info">No hay usuarios registrados</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>{usuario.id}</td>
                    <td>{usuario.nombre}</td>
                    <td>{usuario.correo}</td>
                    <td>{usuario.telefono || "-"}</td>
                    <td>
                      <span className={`badge ${usuario.rol === "ADMIN" ? "bg-danger" : "bg-info"}`}>
                        {usuario.rol}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(usuario)}
                        disabled={loading}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(usuario.id)}
                        disabled={loading}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
