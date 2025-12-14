const API_URL = "http://localhost:8080/api/carrito-items";
import { authFetch } from "./AuthFetch";

export async function agregarAlCarrito(carroId, productoId, cantidad) {
  const res = await authFetch(`${API_URL}/carro/${carroId}/producto/${productoId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cantidad }),
  });
  if (!res.ok) throw new Error("Error al agregar producto al carrito");
  return res.json();
}

export async function actualizarCantidad(itemId, nuevaCantidad) {
  const res = await authFetch(`${API_URL}/${itemId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cantidad: nuevaCantidad }),
  });
  if (!res.ok) throw new Error("Error al actualizar cantidad");
  return res.json();
}

export async function eliminarItem(itemId) {
  const res = await authFetch(`${API_URL}/${itemId}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar item");
}
