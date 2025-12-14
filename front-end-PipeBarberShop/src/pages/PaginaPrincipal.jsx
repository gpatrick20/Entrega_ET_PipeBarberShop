import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";
import logo from "../assets/08aceb42-4e9c-42ac-b627-51dc9e0a93d0.png";
import img1 from "../assets/Copilot_20250906_204122.png";
import img2 from "../assets/Copilot_20250906_204336.png";
import img3 from "../assets/Copilot_20250906_204435.png";
import img4 from "../assets/Copilot_20250906_204659.png";
import corte1 from "../assets/1ff9276798494d223350f3254f0b4ce5.jpg";
import corte2 from "../assets/c335d5586dddd29173a633efe20ad33b.jpg";
import corte3 from "../assets/descarga.jpg";

export default function PaginaPrincipal() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
        <div className="text-center my-3">
          <img src={logo} alt="Logo" className="img-fluid" style={{ maxWidth: "150px" }} />
        </div>
        <div
          id="demo"
          className="carousel slide"
          data-bs-ride="carousel"
          style={{ marginTop: "10px", marginBottom: "10px" }}
        >
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="3"></button>
          </div>

          <div className="carousel-inner diseño-carousel">
            <div className="carousel-item active">
              <img src={img1} alt="Promo 1" className="d-block w-100" />
              <div className="carousel-caption">
                <p>Producto en promoción</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src={img2} alt="Promo 2" className="d-block w-100" />
              <div className="carousel-caption">
                <p>Producto en promoción</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src={img3} alt="Promo 3" className="d-block w-100" />
              <div className="carousel-caption">
                <p>Producto en promoción</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src={img4} alt="Promo 4" className="d-block w-100" />
              <div className="carousel-caption">
                <p>Producto en promoción</p>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
        <div>
          <h2 className="h2-inicio">Cortes Recientes</h2>
        </div>
        <div className="row">
          <div className="col-md-4 mb-5">
            <div className="card">
              <img className="card-img-top foto-card" src={corte1} alt="Fade con diseño" />
              <div className="card-body text-center">
                <h4 className="card-title">Clientes</h4>
                <p className="card-text">Fade con Diseño</p>
                <a href="#" className="btn btn-outline-primary enlace">See Profile</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-5">
            <div className="card">
              <img className="card-img-top" src={corte2} alt="Buzz cut" />
              <div className="card-body text-center">
                <h4 className="card-title">Clientes</h4>
                <p className="card-text">Buzz cut con texturizado</p>
                <a href="#" className="btn btn-outline-primary enlace">See Profile</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-5">
            <div className="card">
              <img className="card-img-top" src={corte3} alt="Mullet" />
              <div className="card-body text-center">
                <h4 className="card-title">Clientes</h4>
                <p className="card-text">Mullet con texturizado</p>
                <a href="#" className="btn btn-outline-primary enlace">See Profile</a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}


