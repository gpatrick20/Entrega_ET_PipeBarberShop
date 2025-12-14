const API_URL = "http://localhost:8080/api/carros";
import { authFetch } from "./AuthFetch"; 

export async function obtenerCarritoPorCliente(clienteId) {
  const res = await authFetch(`${API_URL}/cliente/${clienteId}`);
  if (!res.ok) throw new Error("Error al obtener carrito");
  return res.json();
}

export async function vaciarCarrito(clienteId) {
  const res = await authFetch(`${API_URL}/cliente/${clienteId}/vaciar`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error al vaciar carrito");
}

export async function obtenerCantidad(clienteId) {
  const res = await authFetch(`${API_URL}/cliente/${clienteId}/cantidad`);
  if (!res.ok) throw new Error("Error al obtener cantidad");
  return res.json();
}