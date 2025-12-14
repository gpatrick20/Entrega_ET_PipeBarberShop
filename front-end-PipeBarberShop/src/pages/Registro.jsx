import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerCliente, loginCliente } from "../services/AuthService";
import {
  validarCorreo,
  validarDominioCorreo,
  esAdminCorreo,
  validarTelefono,
  validarPassword,
  validarPasswordSegura,
  obtenerErroresPassword
} from "../utils/Validaciones";
import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";

export default function Registro() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    pass: "",
    repass: "",
    telefono: "",
    acepta: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarCorreo(formData.correo)) {
      setError("Correo inválido");
      return;
    }
    if (!validarDominioCorreo(formData.correo)) {
      setError("Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com");
      return;
    }
    if (!validarPassword(formData.pass, formData.repass)) {
      setError("Las contraseñas no coinciden");
      return;
    }
    if (!validarPasswordSegura(formData.pass)) {
      const errores = obtenerErroresPassword(formData.pass);
      setError(`Contraseña débil: ${errores.join(", ")}`);
      return;
    }
    if (!validarTelefono(formData.telefono)) {
      setError("Teléfono inválido. Formato: +569XXXXXXXX o 9XXXXXXXX");
      return;
    }
    if (!formData.acepta) {
      setError("Debe aceptar las condiciones");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const registerResponse = await registerCliente({
        nombre: formData.nombre,
        correo: formData.correo,
        contrasenna: formData.pass,
        telefono: formData.telefono,
      });

      if (!registerResponse.ok) {
        const errorData = await registerResponse.json();
        throw new Error(errorData.message || "Error al registrar usuario");
      }

      const loginResult = await loginCliente({
        email: formData.correo,
        password: formData.pass
      });

      if (!loginResult.ok) {
        throw new Error("Error al iniciar sesión");
      }

      if (esAdminCorreo(formData.correo)) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.message || "Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar/>
    
    <div className="container my-5">
      <form onSubmit={handleSubmit} className="p-3 rounded bg-light">
        <h3 className="mb-4">Registro de usuario</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="email"
          name="correo"
          placeholder="Correo"
          value={formData.correo}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="password"
          name="pass"
          placeholder="Contraseña"
          value={formData.pass}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="password"
          name="repass"
          placeholder="Repetir contraseña"
          value={formData.repass}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="text"
          name="telefono"
          placeholder="Teléfono (+569XXXXXXXX o 9XXXXXXXX)"
          value={formData.telefono}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <div className="form-check mb-3">
          <input
            type="checkbox"
            name="acepta"
            checked={formData.acepta}
            onChange={handleChange}
            className="form-check-input"
            id="acepta"
          />
          <label htmlFor="acepta" className="form-check-label">
            Acepto las condiciones
          </label>
        </div>

        <button 
          type="submit" 
          className="btn btn-dark w-100"
          disabled={loading}
        >
          {loading ? "Registrando..." : "Registrarse"}
        </button>
      </form>
    </div>
    <Footer/>
    </>
  );
}

