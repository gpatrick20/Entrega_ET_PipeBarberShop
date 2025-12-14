import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { isAuthenticated, getAuthToken, logoutCliente, getUserId } from "../../services/AuthService";
import { authFetch } from "../../services/AuthFetch";
import logo from "../../assets/Copilot_20250906_181115.png";
import "./Navbar.css";

export function Navbar() {
  const navigate = useNavigate();
  const [contador, setContador] = useState(0);
  const authenticated = isAuthenticated();
  const token = getAuthToken();

  useEffect(() => {
    const loadCount = () => {
      if (!authenticated) {
        setContador(0);
        return;
      }
      const userId = getUserId();
      if (!userId) {
        setContador(0);
        return;
      }

      authFetch(`http://localhost:8080/api/carros/cliente/${userId}`)
        .then(res => res.json())
        .then(carro => {
          const total = carro.items ? carro.items.reduce((acc, item) => acc + item.cantidad, 0) : 0;
          setContador(total);
        })
        .catch(err => console.error("Error al obtener carrito:", err));
    };

    loadCount();

    const onStorageEvent = () => {
      loadCount();
    };

    window.addEventListener('storage', onStorageEvent);

    return () => {
      window.removeEventListener('storage', onStorageEvent);
    };
  }, [authenticated, token]);

  const handleLogout = () => {
    logoutCliente();
    console.log("Cliente logout: Token eliminado completamente");
    
    setContador(0);
    
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar navbar-expand-sm navbar-dark" style={{ marginBottom: "10px" }}>
      <div className="container-fluid">
        <span className="navbar-brand fw-bold text-light">
          <Link className="span-p" to="/">
            PipeBarberShop
            <img src={logo} className="icono-nombre" alt="logo" />
          </Link>
        </span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="collapsibleNavbar">
          <ul className="navbar-nav centrar">
            <li className="nav-item">
              <Link
                className="nav-link etiqueta"
                to={authenticated ? "/toma-hora" : "/toma-hora-invitado"}
              >
                Agenda aquí
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link etiqueta" to="/sobre-nosotros">Sobre nosotros</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link etiqueta" to="/contactanos">Contáctanos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link etiqueta" to="/catalogo">Productos</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center ms-auto gap-3">
            <Link to="/carrito" className="text-light boton-nav position-relative">
              <i className="bi bi-cart3 fs-5"></i>
              <span
                id="contadorCarrito"
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {contador}
              </span>
            </Link>

            {authenticated ? (
              <>
                <Link to="/historial-boletas" className="text-light boton-nav" title="Mis compras">
                  <i className="bi bi-receipt"></i>
                </Link>
                <Link to="/perfil" className="text-light boton-nav">
                  <i className="bi bi-person-circle"></i>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline-light btn-sm"
                >
                  <i className="bi bi-box-arrow-right"></i> Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/iniciosesion" className="btn btn-outline-light btn-sm">
                  Iniciar sesión
                </Link>
                <Link to="/registro" className="btn btn-warning btn-sm">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}


