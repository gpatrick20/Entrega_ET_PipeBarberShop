import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer-background">
      <div className="container">
        <div className="row">
          <div className="col l6 s12">
            <h5 className="white-text">Derechos Reservados</h5>
            <p className="gray-text text-lighten-4">
              “Todos los derechos reservados.”
            </p>
          </div>
          <div className="col l4 offset-l2 s12">
            <h5 className="white-text">Contáctame</h5>
            <ul>
              <li><a className="contacto" href="#">Instagram</a></li>
              <li><a className="contacto" href="#">Whatsapp</a></li>
              <li><a className="contacto" href="#">Facebook</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
