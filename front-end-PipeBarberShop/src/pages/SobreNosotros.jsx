import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";
import barberoImg from "../assets/barbero.png";


export default function SobreNosotros() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
        <div className="row align-items-center">
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img
                src={barberoImg}
                alt="Barbero en acción"
                className="img-fluid barbero"
            />
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold mb-3">Sobre Nosotros</h2>
            <p className="lead">
              En <strong>PipeBarberShop</strong> nos apasiona el arte del cuidado
              personal masculino. Con años de experiencia, nuestro barbero combina
              técnicas clásicas y modernas para ofrecer cortes, afeitados y estilos
              que realzan tu personalidad. Creemos que cada cliente merece una
              experiencia única, cómoda y de calidad premium.
            </p>
            <hr />
            <h5 className="fw-bold mt-4">Créditos</h5>
            <ul className="list-unstyled">
              <li>
                <i className="bi bi-person-fill"></i> Desarrollador: Patrick Gonzalez y
                Bastian Muñoz
              </li>
              <li>
                <i className="bi bi-brush"></i> Diseño y Branding: Equipo DuocUc
              </li>
              <li>
                <i className="bi bi-code-slash"></i> Programación y UX: Patrick Gonzalez
                y Bastian Muñoz
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}