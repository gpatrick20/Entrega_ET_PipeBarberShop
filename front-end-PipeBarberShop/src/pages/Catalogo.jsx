import { Footer } from "../components/Footer/Footer";
import { Navbar } from "../components/Navbar/Navbar";
import { agregarAlCarrito } from "../services/CarritoItemService";
import { listarProductosActivos } from "../services/ProductoService";
import { obtenerCarritoPorCliente } from "../services/CarritoService";
import { getUserId } from "../services/AuthService";
import { useEffect, useState } from "react";

import item1 from "../assets/brocha.jpg";
import item2 from "../assets/capa.jpg";
import item3 from "../assets/spray.jpg";
import item4 from "../assets/maquina.jpg";
import item5 from "../assets/navaja.avif";
import item6 from "../assets/tijeras.jpg";

const imagenes = {
  "brocha.jpg": item1,
  "capa.jpg": item2,
  "spray.jpg": item3,
  "maquina.jpg": item4,
  "navaja.avif": item5,
  "tijeras.jpg": item6,
};

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const clienteId = getUserId();

  useEffect(() => {
    listarProductosActivos().then(setProductos).catch(console.error);
  }, []);

  const handleAgregar = async (productoId) => {
    try {
      if (!clienteId) {
        alert("Debes iniciar sesión para agregar productos");
        return;
      }
      const carro = await obtenerCarritoPorCliente(clienteId);
      await agregarAlCarrito(carro.id, productoId, 1);
      window.dispatchEvent(new Event("storage"));
      alert("Producto agregado al carrito");
    } catch (err) {
      console.error("Error al agregar producto:", err);
      alert("Error al agregar al carrito");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <h2>Catálogo de Productos</h2>
        <div className="row">
          {productos.filter((p) => p.activo).map((p) => (
            <div key={p.id} className="col-md-4 mb-3">
              <div className="card">
                <img
                  src={
                    p.imagen?.startsWith("data:image")
                      ? p.imagen
                      : imagenes[p.imagen]
                  }
                  alt={p.nombre}
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{p.nombre}</h5>
                  <p className="card-text">{p.descripcion}</p>
                  <p className="fw-bold">${p.precio}</p>
                  <p>Stock: {p.stock}</p>
                  <button
                    className="btn btn-dark mt-2"
                    onClick={() => handleAgregar(p.id)}
                  >
                    Agregar al carrito
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

