import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginCliente } from "../services/AuthService";
import logo from "../assets/08aceb42-4e9c-42ac-b627-51dc9e0a93d0.png";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    recuerda: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await loginCliente({
        email: formData.email,
        password: formData.password,
      });

      if (result.ok) {
        console.log("Login exitoso. Token:", result.data.token);
        
        if (formData.email.endsWith("@pipebarber.com")) {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        setError(result.data.message || "Error en el inicio de sesión");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Ocurrió un error inesperado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="text-center my-3">
        <img src={logo} alt="Logo" className="img-fluid" style={{ maxWidth: "150px" }} />
      </div>

      <div className="row justify-content-center">
        <div className="col-md-4">
          <form
            id="loginForm"
            className="formulario-fondo p-3 rounded"
            onSubmit={handleSubmit}
          >
            <h3 className="titulo2 text-center mb-4">Inicio de Sesión</h3>

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <div className="form-group mb-3">
              <label htmlFor="email" className="form-label etiqueta">Correo</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                placeholder="Ingresa tu correo"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group mb-3">
              <label htmlFor="password" className="form-label etiqueta">Contraseña</label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="Ingresa tu contraseña"
                value={formData.password}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-check mt-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="recuerda"
                name="recuerda"
                checked={formData.recuerda}
                onChange={handleChange}
                disabled={loading}
              />
              <label className="form-check-label" htmlFor="recuerda" style={{ fontSize: "small" }}>
                Recordar este dispositivo
              </label>
              <a className="linea" href="#" style={{ marginLeft: "10px", fontSize: "small" }}>
                Olvidé mi contraseña
              </a>
            </div>

            <div className="text-center mt-4">
              <button type="submit" className="btn btn-dark me-2" disabled={loading}>
                {loading ? "Iniciando..." : "Iniciar sesión"}
              </button>
              <a href="/registro" className="btn btn-light" onClick={(e) => !loading && navigate("/registro")}>
                Aún no tengo cuenta
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


