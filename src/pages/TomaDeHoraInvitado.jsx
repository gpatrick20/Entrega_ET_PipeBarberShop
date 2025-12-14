import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";
import logo from "../assets/08aceb42-4e9c-42ac-b627-51dc9e0a93d0.png";

export default function TomaDeHora() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
        <div className="text-center my-3">
                    <img src={logo} alt="Logo" className="img-fluid" style={{ maxWidth: "150px" }} />
        </div>

        <div
          className="container-fluid row justify-content-center"
          style={{ marginTop: "10px", marginBottom: "20px" }}
        >
          <div className="col-md-4">
            <form
              action=""
              method="post"
              id="dataAgendar"
              className="formulario-fondo p-3 rounded"
            >
              <h3
                className="etiqueta-h1"
                style={{ textAlign: "center", marginBottom: "20px" }}
              >
                Agenda tu hora
              </h3>

              <div className="form-group">
                <label htmlFor="servicio" className="form-label etiqueta">
                  Tipo de Servicio:
                </label>
                <select id="servicio" className="form-select etiqueta-select">
                  <option className="etiqueta" value="0">
                    Seleccione Servicio
                  </option>
                  <option className="etiqueta" value="1">
                    Corte de pelo + Barba
                  </option>
                  <option className="etiqueta" value="2">
                    Solo Fade
                  </option>
                  <option className="etiqueta" value="3">
                    Corte de pelo
                  </option>
                  <option className="etiqueta" value="4">
                    Otra comuna
                  </option>
                </select>
                <p
                  id="eServ"
                  style={{ color: "rgb(255, 0, 0)", fontWeight: "bolder" }}
                ></p>
                <br />
              </div>

              <div className="form-group">
                <label htmlFor="hora" className="form-label etiqueta">
                  Hora de la cita:
                </label>
                <select id="hora" className="form-select">
                  <option value="0">Seleccione hora</option>
                </select>
                <p
                  id="eHora"
                  style={{ color: "black", fontWeight: "bolder" }}
                ></p>
                <br />
              </div>

              <div>
                <input
                  type="button"
                  id="btnListo"
                  value="Listo"
                  className="boton-listo btn btn-dark me-2"
                />
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
