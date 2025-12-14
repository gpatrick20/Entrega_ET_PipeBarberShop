# Guía de Implementación de JWT en PipeBarberShop

## 📋 Tabla de contenidos
1. [Backend](#backend)
2. [Frontend](#frontend)
3. [Uso en Componentes](#uso-en-componentes)
4. [Troubleshooting](#troubleshooting)

---

## Backend

### ✅ Componentes Implementados

#### 1. **JwtUtils.java**
- Genera tokens JWT con expiración de 24 horas
- Valida y extrae información del token
- Soporta claims adicionales para futuras extensiones

**Métodos principales:**
```java
generateToken(String username)                    // Genera un token
validateToken(String token)                       // Valida el token
getUsernameFromToken(String token)               // Obtiene el email del usuario
```

#### 2. **JwtAuthenticationFilter.java**
- Filtro que intercepta todas las peticiones
- Extrae el token del header `Authorization: Bearer <token>`
- Valida el token y configura el contexto de seguridad

#### 3. **SecurityConfig.java**
- Configuración de Spring Security
- CORS habilitado para `http://localhost:5173`
- Rutas públicas: `/api/auth/**`
- Rutas protegidas: todas las demás

#### 4. **AuthController.java**
- `POST /api/auth/register` - Registrar nuevo cliente
- `POST /api/auth/login` - Login y obtener JWT

**Respuesta de login:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": 1
}
```

#### 5. **AuthService.java**
- Interfaz con métodos de autenticación
- `registrar(Cliente cliente)` - Registrar usuario
- `obtenerClientePorCorreo(String correo)` - Obtener cliente

### 🔐 Configuración en application.properties
```properties
jwt.secret=CLAVE_SUPER_SECRETA_DE_MINIMO_32_CARACTERES_PIPEBARBERSHOP_2024_123456789
jwt.expiration=86400000  # 24 horas en milisegundos
```

---

## Frontend

### ✅ Servicios Actualizados

#### **AuthService.js**
```javascript
// Métodos disponibles:
loginCliente(data)           // Login y guardar token
registerCliente(cliente)     // Registrar nuevo usuario
logoutCliente()             // Cerrar sesión (limpiar localStorage)
isAuthenticated()           // Verificar si hay token
getAuthToken()              // Obtener token del localStorage
getUserId()                 // Obtener ID del usuario
```

#### **AuthFetch.js**
- Automáticamente agrega el header `Authorization: Bearer <token>`
- Si recibe 401, limpia el token y redirige a login
- Funciona con todos los endpoints protegidos

### 💾 Almacenamiento en localStorage
```javascript
// Después de un login exitoso:
localStorage.setItem("authToken", token);
localStorage.setItem("userId", id);

// Para cerrar sesión:
localStorage.removeItem("authToken");
localStorage.removeItem("userId");
```

---

## Uso en Componentes

### 1. **Login (InicioSesion.jsx)**
```javascript
import { loginCliente } from '../services/AuthService';
import { authFetch } from '../services/AuthFetch';

const handleLogin = async (email, password) => {
  try {
    const response = await loginCliente({ 
      email: email, 
      password: password 
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log("Login exitoso, token:", data.token);
      // El token ya se guardó en localStorage
      // Redirigir al usuario
      navigate('/dashboard');
    } else {
      const error = await response.json();
      alert("Error: " + error.message);
    }
  } catch (error) {
    console.error("Error en login:", error);
  }
};
```

### 2. **Registro (Registro.jsx)**
```javascript
import { registerCliente } from '../services/AuthService';

const handleRegister = async (cliente) => {
  try {
    const response = await registerCliente(cliente);
    
    if (response.ok) {
      alert("¡Registro exitoso! Inicia sesión ahora.");
      navigate('/login');
    } else {
      const error = await response.json();
      alert("Error: " + error.message);
    }
  } catch (error) {
    console.error("Error en registro:", error);
  }
};
```

### 3. **Peticiones Autenticadas**
```javascript
import { authFetch } from '../services/AuthFetch';

// Obtener datos protegidos
const fetchUserData = async () => {
  try {
    const response = await authFetch('http://localhost:8080/api/clientes/1', {
      method: 'GET'
    });
    
    const data = await response.json();
    console.log("Datos del usuario:", data);
  } catch (error) {
    console.error("Error:", error);
    // Si error es "Sesión expirada", el usuario será redirigido
  }
};
```

### 4. **Proteger Rutas**
```javascript
// En tu App.jsx o routing, puedes crear un ProtectedRoute:
import { isAuthenticated, getAuthToken } from '../services/AuthService';

const ProtectedRoute = ({ children }) => {
  const token = getAuthToken();
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  return children;
};

// Uso:
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

### 5. **Logout**
```javascript
import { logoutCliente } from '../services/AuthService';

const handleLogout = () => {
  logoutCliente();
  navigate('/login');
};
```

---

## Estructura del Token JWT

El token tiene 3 partes separadas por puntos:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyQGVtYWlsLmNvbSIsImlhdCI6MTcwMDAwMDAwMH0.signature
```

**Header:** Tipo de token y algoritmo (HS256)
**Payload:** Email del usuario (sub) y hora de emisión (iat)
**Signature:** Firma criptográfica

---

## Troubleshooting

### ❌ "401 Unauthorized"
- **Causa:** Token inválido, expirado o no enviado
- **Solución:** Verifica que el token esté en localStorage y no haya expirado

### ❌ "CORS error"
- **Causa:** Origen no permitido
- **Solución:** Asegúrate de que el frontend corre en `http://localhost:5173`

### ❌ "Token expirado"
- **Causa:** Token válido pero su tiempo de vida (24h) ha terminado
- **Solución:** El usuario debe iniciar sesión nuevamente

### ❌ Petición fallida pero no muestra error
- **Causa:** El `authFetch` puede estar redirigiendo a login
- **Solución:** Revisa la consola del navegador y el localStorage

### ✅ Debugging
```javascript
// Ver token actual
console.log(localStorage.getItem('authToken'));

// Ver si está autenticado
console.log(isAuthenticated());

// Ver ID del usuario
console.log(getUserId());

// Decodificar token (en la consola)
const token = localStorage.getItem('authToken');
const payload = JSON.parse(atob(token.split('.')[1]));
console.log(payload);
```

---

## 📌 Checklist de Implementación

- [x] Backend: JwtUtils.java
- [x] Backend: JwtAuthenticationFilter.java
- [x] Backend: SecurityConfig.java con CORS
- [x] Backend: AuthController con endpoints
- [x] Backend: application.properties con jwt.secret y jwt.expiration
- [x] Frontend: AuthService.js actualizado
- [x] Frontend: AuthFetch.js enviando Bearer token
- [x] Frontend: Guardar token en localStorage después del login
- [ ] Frontend: Proteger rutas con ProtectedRoute
- [ ] Frontend: Mostrar/ocultar menú según autenticación
- [ ] Frontend: Implementar logout
- [ ] Backend: Agregar endpoints de usuario (GET, PUT, DELETE)

---

## 🔄 Flujo Completo

```
1. Usuario llena formulario de login
2. Frontend envía POST /api/auth/login con email y password
3. Backend valida credenciales con AuthenticationManager
4. Si son correctas:
   - JwtUtils genera un token JWT
   - AuthController devuelve { token, id }
5. Frontend guarda token en localStorage
6. En siguientes peticiones:
   - AuthFetch agrega "Authorization: Bearer <token>"
   - JwtAuthenticationFilter valida el token
   - Si es válido, permite acceso al recurso
   - Si es inválido, devuelve 401
7. Si recibe 401, frontend limpia localStorage y redirige a login
```

---

## 🛠️ Próximas mejoras (opcionales)

- Usar `httpOnly` cookies en lugar de localStorage (más seguro)
- Implementar refresh tokens para renovar sesiones
- Agregar roles y autorización (ADMIN, USER)
- Tokens con datos adicionales (nombres, roles)
- Revocación de tokens en logout (blacklist)
