const API_URL = "http://localhost:8080/api/reservas";
import { authFetch } from "./AuthFetch";

export async function listarReservas() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al listar reservas");
  return res.json();
}

export async function obtenerReserva(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error al obtener reserva");
  return res.json();
}

export async function crearReserva(clienteId, reserva) {
  const res = await authFetch(`${API_URL}/cliente/${clienteId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reserva),
  });
  if (!res.ok) throw new Error("Error al crear reserva");
  return res.json();
}

export async function actualizarReserva(id, reserva) {
  const res = await authFetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reserva),
  });
  if (!res.ok) throw new Error("Error al actualizar reserva");
  return res.json();
}

export async function eliminarReserva(id) {
  const res = await authFetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar reserva");
}


