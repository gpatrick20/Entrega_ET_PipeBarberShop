
import { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";
import { obtenerCarritoPorCliente, vaciarCarrito } from "../services/CarritoService";
import { getUserId } from "../services/AuthService";
import BoletaService from "../services/BoletaService";

export default function Carrito() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showBoleta, setShowBoleta] = useState(false);
  const [boleta, setBoleta] = useState(null);

  const clienteId = getUserId();

  const cargarCarrito = async () => {
    if (!clienteId) {
      console.warn("No hay cliente en sesión");
      setItems([]);
      setTotal(0);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const carro = await obtenerCarritoPorCliente(clienteId);
      setItems(carro.items || []);
      setTotal(
        (carro.items || []).reduce(
          (acc, item) => acc + item.producto.precio * item.cantidad,
          0
        )
      );
    } catch (err) {
      console.error("Error al cargar carrito:", err);
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCarrito();
  }, []);

  const handleVaciar = async () => {
    try {
      await vaciarCarrito(clienteId);
      await cargarCarrito();
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.error("Error al vaciar carrito:", err);
    }
  };

  const calcularTotales = (itemsList) => {
    const subtotal = (itemsList || []).reduce(
      (acc, item) => acc + item.producto.precio * item.cantidad,
      0
    );
    const ivaRate = 0.19; 
    const iva = Math.round(subtotal * ivaRate * 100) / 100;
    const totalCalc = Math.round((subtotal + iva) * 100) / 100;
    return { subtotal, iva, total: totalCalc };
  };

  const handlePagar = async () => {
    if (!clienteId) {
      alert("Debes estar autenticado para pagar");
      return;
    }

    if (!items || items.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    const { subtotal, iva, total: totalCalc } = calcularTotales(items);

    if (!Number.isFinite(subtotal) || !Number.isFinite(iva) || !Number.isFinite(totalCalc)) {
      alert("Error en el cálculo de totales");
      return;
    }

    const itemsParaBoleta = items.map((it) => ({
      productoId: parseInt(it.producto.id),
      cantidad: parseInt(it.cantidad),
      precio: parseFloat(it.producto.precio)
    }));

    const clienteIdNum = parseInt(clienteId);

    console.log("Cliente ID (número):", clienteIdNum);
    console.log("Items para boleta:", itemsParaBoleta);
    console.log("Subtotal:", subtotal);
    console.log("IVA:", iva);
    console.log("Total:", totalCalc);

    try {

      const boletaCreada = await BoletaService.crearBoleta(
        clienteIdNum,
        itemsParaBoleta,
        subtotal,
        iva,
        totalCalc
      );

      setBoleta(boletaCreada);
      setShowBoleta(true);

      setTimeout(async () => {
        await vaciarCarrito(clienteId);
        await cargarCarrito();
        window.dispatchEvent(new Event("storage"));
      }, 1000);
    } catch (error) {
      console.error("Error al crear boleta:", error);
      alert("Error al procesar la compra. Intenta de nuevo.");
    }
  };

  const cerrarBoleta = () => {
    setShowBoleta(false);
    setBoleta(null);
  };

  return (
    <>
      <Navbar />
      <main className="container my-5">
        <h2>Tu Carrito</h2>

        {loading ? (
          <p>Cargando carrito...</p>
        ) : items.length === 0 ? (
          <p className="text-muted">Tu carrito está vacío 🛒</p>
        ) : (
          <>
            <ul className="list-group mb-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between"
                >
                  <span>
                    {item.producto.nombre} (x{item.cantidad})
                  </span>
                  <span>${item.producto.precio * item.cantidad}</span>
                </li>
              ))}
            </ul>

            <div className="d-flex justify-content-between fw-bold">
              <span>Total:</span>
              <span>${total}</span>
            </div>

            <div className="d-flex gap-3 mt-3">
              <button
                onClick={handleVaciar}
                className="btn btn-danger flex-fill"
              >
                <i className="bi bi-trash"></i> Vaciar Carrito
              </button>
              <button className="btn btn-success flex-fill" onClick={handlePagar}>
                <i className="bi bi-credit-card"></i> Pagar
              </button>
            </div>
          </>
        )}
      </main>
      <Footer />

      {showBoleta && boleta && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1050 }}>
          <div style={{ background: '#fff', borderRadius: 8, width: '90%', maxWidth: 720, maxHeight: '90%', overflowY: 'auto', padding: 20 }}>
            <h4>Boleta #{boleta.numeroBoleta}</h4>
            <div className="mb-2 text-muted">Fecha: {new Date(boleta.fecha).toLocaleString()}</div>
            <div className="mb-3">
              <strong>Cliente:</strong> {boleta.cliente?.nombre} ({boleta.cliente?.correo})
            </div>
            <div className="mb-3">
              <strong>Teléfono:</strong> {boleta.cliente?.telefono}
            </div>

            <table className="table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio unit.</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {boleta.detalles.map((detalle, idx) => (
                  <tr key={idx}>
                    <td>{detalle.producto?.nombre}</td>
                    <td>{detalle.cantidad}</td>
                    <td>${detalle.precioUnitario}</td>
                    <td>${detalle.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="d-flex justify-content-end">
              <div style={{ minWidth: 240 }}>
                <div className="d-flex justify-content-between"><strong>Subtotal:</strong><span>${boleta.subtotal}</span></div>
                <div className="d-flex justify-content-between"><strong>IVA (19%):</strong><span>${boleta.iva}</span></div>
                <hr />
                <div className="d-flex justify-content-between"><strong>Total:</strong><span>${boleta.total}</span></div>
              </div>
            </div>

            <div className="mt-3 d-flex justify-content-end gap-2">
              <button className="btn btn-secondary" onClick={cerrarBoleta}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}




