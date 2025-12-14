import { authFetch } from "./AuthFetch";

const API_URL = "http://localhost:8080/api/clientes";

export const crearUsuarioAdmin = async (usuario) => {
  const response = await authFetch(`${API_URL}/admin/crear`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario)
  });
  return response.json();
};

export const listarUsuarios = async () => {
  const response = await authFetch(`${API_URL}`);
  return response.json();
};

export const obtenerUsuario = async (id) => {
  const response = await authFetch(`${API_URL}/${id}`);
  return response.json();
};

export const actualizarUsuario = async (id, usuario) => {
  const response = await authFetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario)
  });
  return response.json();
};

export const eliminarUsuario = async (id) => {
  const response = await authFetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  return response;
};
