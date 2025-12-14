import { authFetch } from "./AuthFetch";

const API_URL = "http://localhost:8080/api/clientes";

export async function listarClientes() {
  const res = await authFetch(API_URL);
  if (!res.ok) throw new Error("Error al listar clientes");
  return res.json();
}

export async function obtenerCliente(id) {
  const res = await authFetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error al obtener cliente");
  return res.json();
}

export async function crearCliente(cliente) {
  const res = await authFetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });
  if (!res.ok) throw new Error("Error al crear cliente");
  return res.json();
}

export async function actualizarCliente(id, cliente) {
  const res = await authFetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });
  if (!res.ok) throw new Error("Error al actualizar cliente");
  return res.json();
}

export async function eliminarCliente(id) {
  const res = await authFetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar cliente");
}
