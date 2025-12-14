import { useEffect, useState } from "react";
import NavbarAdmin from "../components/Navbar/NavbarAdmin";
import BoletaService from "../services/BoletaService";

export default function AdminCompras() {
  const [boletas, setBoletas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBoleta, setSelectedBoleta] = useState(null);
  const [showDetalle, setShowDetalle] = useState(false);
  const [filtroCliente, setFiltroCliente] = useState("");

  useEffect(() => {
    cargarBoletas();
  }, []);

  const cargarBoletas = async () => {
    try {
      setLoading(true);
      const data = await BoletaService.obtenerTodasLasBoletas();
      setBoletas(data || []);
    } catch (error) {
      console.error("Error al cargar boletas:", error);
      alert("Error al cargar las compras");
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

  const eliminarBoleta = async (boletaId) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta boleta?")) {
      try {
        await BoletaService.eliminarBoleta(boletaId);
        alert("Boleta eliminada correctamente");
        cargarBoletas();
      } catch (error) {
        console.error("Error al eliminar boleta:", error);
        alert("Error al eliminar la boleta");
      }
    }
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString("es-CL", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const boletasFiltradas = boletas.filter((boleta) =>
    boleta.cliente?.nombre.toLowerCase().includes(filtroCliente.toLowerCase())
  );

  const totalVentas = boletas.reduce((sum, b) => sum + b.total, 0);
  const cantidadVentas = boletas.length;

  return (
    <>
      <NavbarAdmin />
      <main className="container-fluid my-4">
        <div className="container">
          <h2 className="mb-4">
            <i className="bi bi-receipt"></i> Gestión de Compras
          </h2>

          {/* Estadísticas */}
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="card text-bg-info">
                <div className="card-body">
                  <h6 className="card-title text-white-50">Total de Ventas</h6>
                  <p className="card-text fs-4 fw-bold">
                    ${totalVentas.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card text-bg-warning">
                <div className="card-body">
                  <h6 className="card-title text-white-50">Cantidad de Compras</h6>
                  <p className="card-text fs-4 fw-bold">{cantidadVentas}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Buscador */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar por nombre de cliente..."
              value={filtroCliente}
              onChange={(e) => setFiltroCliente(e.target.value)}
            />
          </div>

          {/* Tabla de boletas */}
          {loading ? (
            <p className="text-center">Cargando compras...</p>
          ) : boletasFiltradas.length === 0 ? (
            <p className="text-center text-muted">No hay compras registradas</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Boleta</th>
                    <th>Cliente</th>
                    <th>Correo</th>
                    <th>Teléfono</th>
                    <th>Fecha</th>
                    <th>Productos</th>
                    <th>Total</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {boletasFiltradas.map((boleta) => (
                    <tr key={boleta.id}>
                      <td>
                        <strong>{boleta.numeroBoleta}</strong>
                      </td>
                      <td>{boleta.cliente?.nombre}</td>
                      <td className="text-muted small">{boleta.cliente?.correo}</td>
                      <td>{boleta.cliente?.telefono}</td>
                      <td className="small">
                        {formatearFecha(boleta.fecha)}
                      </td>
                      <td>
                        <span className="badge bg-secondary">
                          {boleta.detalles.length} productos
                        </span>
                      </td>
                      <td>
                        <strong className="text-danger">
                          ${boleta.total.toFixed(2)}
                        </strong>
                      </td>
                      <td>
                        <span className="badge bg-success">{boleta.estado}</span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-info me-2"
                          onClick={() => abrirDetalle(boleta)}
                          title="Ver detalle"
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => eliminarBoleta(boleta.id)}
                          title="Eliminar"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modal de detalle */}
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
                  <span>Total:</span>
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
            </div>
          </div>
        </div>
      )}
    </>
  );
}
