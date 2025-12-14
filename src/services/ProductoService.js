const API_URL = "http://localhost:8080/api/productos";
import { authFetch } from "./AuthFetch";

export async function listarProductos() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al listar productos");
  return res.json();
}

export async function listarProductosActivos() {
  const res = await fetch(`${API_URL}/activos`);
  if (!res.ok) throw new Error("Error al listar productos activos");
  return res.json();
}

export async function obtenerProducto(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error al obtener producto");
  return res.json();
}

export async function crearProducto(producto) {
  const res = await authFetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  if (!res.ok) throw new Error("Error al crear producto");
  return res.json();
}

export async function actualizarProducto(id, producto) {
  const res = await authFetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  if (!res.ok) throw new Error("Error al actualizar producto");
  return res.json();
}

export async function eliminarProducto(id) {
  const res = await authFetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar producto");
}

export async function desactivarProducto(id) {
  const res = await authFetch(`${API_URL}/${id}/desactivar`, { method: "PATCH" });
  if (!res.ok) throw new Error("Error al desactivar producto");
  return res.json();
}

export async function activarProducto(id) {
  const res = await authFetch(`${API_URL}/${id}/activar`, { method: "PATCH" });
  if (!res.ok) throw new Error("Error al activar producto");
  return res.json();
}

export async function actualizarStock(id, stock) {
  const res = await authFetch(`${API_URL}/${id}/stock`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stock }),
  });
  if (!res.ok) throw new Error("Error al actualizar stock");
  return res.json();
}
