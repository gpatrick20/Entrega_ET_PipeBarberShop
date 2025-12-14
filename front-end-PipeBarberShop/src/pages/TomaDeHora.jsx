import { useState, useEffect } from "react";
import { generarHorarios, formatoHora } from "../utils/horarios";
import { crearReserva, listarReservas } from "../services/ReservaService";
import { getUserId } from "../services/AuthService";
import { Navbar } from "../components/Navbar/Navbar";
import { Footer } from "../components/Footer/Footer";

export default function TomaHora() {
  const [horariosDisponibles, setHorariosDisponibles] = useState([]);
  const [horaSeleccionada, setHoraSeleccionada] = useState("");
  const [servicio, setServicio] = useState("0");
  const [error, setError] = useState("");

  const clienteId = getUserId();

  const hoy = new Date().toISOString().split("T")[0];

  useEffect(() => {
    async function cargarHorarios() {
      try {
        const reservas = await listarReservas();
        const reservasHoy = reservas.filter(r =>
          r.fechaCita.startsWith(hoy)
        );

        const ocupados = reservasHoy.map(r => {
          const fecha = new Date(r.fechaCita);
          return fecha.getHours() + (fecha.getMinutes() === 30 ? 0.5 : 0);
        });

        const horariosBase = generarHorarios(12, 19);
        const disponibles = horariosBase.filter(h => !ocupados.includes(h));
        setHorariosDisponibles(disponibles);
      } catch (err) {
        console.error(err);
        setHorariosDisponibles(generarHorarios(12, 19));
      }
    }
    cargarHorarios();
  }, [hoy]);

  const tomarHora = async () => {
    if (!horaSeleccionada || servicio === "0") {
      setError("Debe seleccionar servicio y hora");
      return;
    }
    if (!clienteId) {
      setError("Debes iniciar sesión para reservar una hora");
      return;
    }
    setError("");

    try {
      const [horas, minutos] = horaSeleccionada.split(":");
      
      const fechaCita = `${hoy}T${horaSeleccionada}:00`;

      const reserva = {
        fechaCita: fechaCita,
        estadoCita: "PENDIENTE",
        tipoServicio: servicio,
      };

      await crearReserva(clienteId, reserva);

      setHorariosDisponibles(prev =>
        prev.filter(h => formatoHora(h) !== horaSeleccionada)
      );

      alert(`Reserva confirmada para las ${horaSeleccionada} hrs`);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="container my-4">
      <h3>Reservar hora</h3>

      <div className="mb-3">
        <label className="form-label">Servicio</label>
        <select
          className="form-select"
          value={servicio}
          onChange={(e) => setServicio(e.target.value)}
        >
          <option value="0">Seleccione servicio</option>
          <option value="corte">Corte de pelo</option>
          <option value="afeitado">Afeitado</option>
          <option value="combo">Corte + Barba</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Hora</label>
        <select
          className="form-select"
          value={horaSeleccionada}
          onChange={(e) => setHoraSeleccionada(e.target.value)}
        >
          <option value="">Seleccione hora</option>
          {horariosDisponibles.map((h) => (
            <option key={h} value={formatoHora(h)}>
              {formatoHora(h)} hrs
            </option>
          ))}
        </select>
      </div>

      {error && <div className="text-danger">{error}</div>}

      <button className="btn btn-dark" onClick={tomarHora}>
        Confirmar
      </button>
    </div>
    <Footer />
    </>
  );
}
