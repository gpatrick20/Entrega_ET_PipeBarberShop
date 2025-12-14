import { useEffect, useState } from "react";
import NavbarAdmin from "../components/Navbar/NavbarAdmin";
import { listarReservas, eliminarReserva } from "../services/ReservaService";

export default function AdminReservas() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    listarReservas()
      .then(setReservas)
      .catch(err => console.error("Error cargando reservas:", err));
  }, []);

  const handleDelete = async (id) => {
    await eliminarReserva(id);
    setReservas(reservas.filter(r => r.id !== id));
  };

  return (
    <>
      <NavbarAdmin />
      <div className="container my-4">
        <h2>Administrar Reservas</h2>

        <table className="table table-striped">
  <thead>
    <tr>
      <th>ID</th>
      <th>Cliente</th>
      <th>Servicio</th>
      <th>Fecha</th>
      <th>Hora</th>
      <th>Estado</th>
      <th>Acciones</th>
    </tr>
  </thead>
  <tbody>
    {reservas.map((r) => (
      <tr key={r.id}>
        <td>{r.id}</td>
        <td>{r.cliente?.nombre}</td>
        <td>{r.tipoServicio}</td>
        <td>{r.fechaCita?.split("T")[0]}</td>
        <td>{r.fechaCita?.split("T")[1]?.substring(0,5)}</td>
        <td>{r.estadoCita}</td>
        <td>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(r.id)}
          >
            Eliminar
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
      </div>
    </>
  );
}
