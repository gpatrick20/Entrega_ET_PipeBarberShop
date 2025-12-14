import { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";
import { getUserId } from "../services/AuthService";
import BoletaService from "../services/BoletaService";

export default function HistorialBoletas() {
  const [boletas, setBoletas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBoleta, setSelectedBoleta] = useState(null);
  const [showDetalle, setShowDetalle] = useState(false);

  const clienteId = getUserId();

  useEffect(() => {
    cargarBoletas();
  }, []);

  const cargarBoletas = async () => {
    if (!clienteId) {
      alert("Debes estar autenticado para ver tu historial");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await BoletaService.obtenerBoletasPorCliente(clienteId);
      setBoletas(data || []);
    } catch (error) {
      console.error("Error al cargar boletas:", error);
      alert("Error al cargar el historial de boletas");
    } finally {
      setLoading(false);
    }
  };

  const abrirDetalle = (boleta) => {
    setSelectedBoleta(boleta);
    setShowDetalle(true);
  };

  const cerrarDetalle = () => {
    setShowDetalle(false);
    setSelectedBoleta(null);
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString("es-CL", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <Navbar />
      <main className="container my-5">
        <h2 className="mb-4">Historial de Compras</h2>

        {loading ? (
          <p className="text-center">Cargando boletas...</p>
        ) : boletas.length === 0 ? (
          <p className="text-center text-muted">No has realizado compras aún</p>
        ) : (
          <div className="row">
            {boletas.map((boleta) => (
              <div key={boleta.id} className="col-md-6 col-lg-4 mb-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="card-title text-primary">
                      Boleta {boleta.numeroBoleta}
                    </h6>
                    <p className="text-muted small mb-2">
                      {formatearFecha(boleta.fecha)}
                    </p>
                    <hr />

                    <div className="mb-3">
                      <p className="mb-1">
                        <strong>Productos:</strong> {boleta.detalles.length}
                      </p>
                      <p className="mb-1">
                        <strong>Estado:</strong>{" "}
                        <span className="badge bg-success">{boleta.estado}</span>
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="mb-0 text-muted small">Total</p>
                        <h5 className="mb-0 text-danger">
                          ${boleta.total.toFixed(2)}
                        </h5>
                      </div>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => abrirDetalle(boleta)}
                      >
                        Ver detalle
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />

      {/* Modal de detalle de boleta */}
      {showDetalle && selectedBoleta && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1050,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              width: "90%",
              maxWidth: 720,
              maxHeight: "90%",
              overflowY: "auto",
              padding: 20,
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Detalle Boleta {selectedBoleta.numeroBoleta}</h4>
              <button
                className="btn-close"
                onClick={cerrarDetalle}
                aria-label="Close"
              ></button>
            </div>

            <hr />

            {/* Información del cliente */}
            <div className="mb-4">
              <h6 className="text-uppercase text-muted">Información del Cliente</h6>
              <p className="mb-1">
                <strong>Nombre:</strong> {selectedBoleta.cliente?.nombre}
              </p>
              <p className="mb-1">
                <strong>Correo:</strong> {selectedBoleta.cliente?.correo}
              </p>
              <p className="mb-1">
                <strong>Teléfono:</strong> {selectedBoleta.cliente?.telefono}
              </p>
              <p className="mb-0">
                <strong>Fecha:</strong> {formatearFecha(selectedBoleta.fecha)}
              </p>
            </div>

            <hr />

            {/* Tabla de productos */}
            <h6 className="text-uppercase text-muted mb-3">Productos Comprados</h6>
            <div className="table-responsive mb-4">
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Cant.</th>
                    <th>Precio Unit.</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedBoleta.detalles.map((detalle, idx) => (
                    <tr key={idx}>
                      <td>{detalle.nombreProducto || detalle.producto?.nombre || 'Producto eliminado'}</td>
                      <td>{detalle.cantidad}</td>
                      <td>${detalle.precioUnitario.toFixed(2)}</td>
                      <td>${detalle.subtotal.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totales */}
            <div className="row justify-content-end mb-4">
              <div className="col-md-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${selectedBoleta.subtotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>IVA (19%):</span>
                  <span>${selectedBoleta.iva.toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total a pagar:</span>
                  <span className="text-danger">
                    ${selectedBoleta.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-secondary" onClick={cerrarDetalle}>
                Cerrar
              </button>
              <button className="btn btn-primary">
                <i className="bi bi-printer"></i> Imprimir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
