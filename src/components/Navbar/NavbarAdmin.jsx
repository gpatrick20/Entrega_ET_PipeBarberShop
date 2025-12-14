import { Link, useNavigate } from "react-router-dom";
import { logoutCliente } from "../../services/AuthService";

export default function NavbarAdmin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutCliente();
    console.log("Admin logout: Token eliminado completamente");
    
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/admin">
          Admin PipeBarberShop
        </Link>
        <div>
          <Link
            to="/admin/productos"
            className="btn btn-outline-light btn-sm me-2"
          >
            Productos
          </Link>
          <Link
            to="/admin/usuarios"
            className="btn btn-outline-light btn-sm me-2"
          >
            Usuarios
          </Link>
          <Link
            to="/admin/compras"
            className="btn btn-outline-light btn-sm me-2"
          >
            Compras
          </Link>
          <button
            onClick={handleLogout}
            className="btn btn-danger btn-sm"
          >
            <i className="bi bi-box-arrow-right"></i> Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
