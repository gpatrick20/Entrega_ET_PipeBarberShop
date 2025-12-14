const API_URL = "http://localhost:8080/api/auth";

export const registerCliente = async (cliente) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente)
  });
  return response;
};

export const loginCliente = async (data) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const text = await response.text();
    console.log("📥 Response status:", response.status);
    console.log("📥 Response text:", text);

    let result = {};
    if (text) {
      try {
        result = JSON.parse(text);
      } catch (e) {
        console.error("❌ Error parsing JSON:", e);
        result = { error: "Invalid JSON response" };
      }
    }

    if (response.ok && result.token) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("userId");
      localStorage.removeItem("userRole");
      
      localStorage.setItem("authToken", result.token);
      localStorage.setItem("userId", result.id);
      localStorage.setItem("userRole", result.rol);
      
      console.log("Nuevo token generado y guardado correctamente");
      console.log("Rol del usuario:", result.rol);
      console.log("Token ID:", result.token.substring(0, 20) + "...");
    }

    return { ok: response.ok, data: result };
  } catch (error) {
    console.error("Error en loginCliente:", error);
    throw error;
  }
};

export const logoutCliente = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userId");
  localStorage.removeItem("userRole");
  localStorage.removeItem("token"); 
  localStorage.removeItem("cliente"); 
  localStorage.removeItem("lastBoletaNumber"); 
  
  const remainingToken = localStorage.getItem("authToken");
  if (remainingToken) {
    console.error("Error: Token no se eliminó correctamente");
  } else {
    console.log("Logout exitoso: Token y sesión eliminados completamente");
  }
};

const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000; 
    const now = Date.now();
    return now >= exp;
  } catch (error) {
    console.error("Error al decodificar token:", error);
    return true; 
  }
};


export const isAuthenticated = () => {
  const token = localStorage.getItem("authToken");
  
  if (!token) {
    localStorage.removeItem("userId");
    localStorage.removeItem("token");
    localStorage.removeItem("cliente");
    return false;
  }
  
  if (isTokenExpired(token)) {
    console.log("Token expirado detectado, limpiando localStorage");
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("userRole");
    localStorage.removeItem("token");
    localStorage.removeItem("cliente");
    return false;
  }
  
  return true;
};

export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

export const getUserId = () => {
  return localStorage.getItem("userId");
};

export const getUserRole = () => {
  return localStorage.getItem("userRole");
};

export const isAdmin = () => {
  return localStorage.getItem("userRole") === "ADMIN";
};


