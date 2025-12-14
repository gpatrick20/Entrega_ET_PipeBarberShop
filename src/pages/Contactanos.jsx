import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";
import { useState } from "react";

export default function Contactanos() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensaje enviado con éxito ¡Gracias por contactarnos!");
    setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
  };

  return (
    <>
      <Navbar />
      <main className="container my-5">
        <h2 className="text-center mb-4">Contáctanos</h2>
        <p className="text-center mb-5">
          ¿Tienes alguna consulta, sugerencia o quieres agendar un servicio especial?  
          Completa el formulario y nos pondremos en contacto contigo lo antes posible.
        </p>

        <form id="form-contacto" className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label htmlFor="nombre" className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              id="nombre"
              placeholder="Tu nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="email" className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label htmlFor="asunto" className="form-label">Asunto</label>
            <input
              type="text"
              className="form-control"
              id="asunto"
              placeholder="Motivo de tu mensaje"
              value={formData.asunto}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label htmlFor="mensaje" className="form-label">Mensaje</label>
            <textarea
              className="form-control"
              id="mensaje"
              rows="5"
              placeholder="Escribe tu mensaje aquí..."
              value={formData.mensaje}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="col-12 text-center">
            <button type="submit" className="btn btn-primary px-5">
              <i className="bi bi-send-fill"></i> Enviar
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
