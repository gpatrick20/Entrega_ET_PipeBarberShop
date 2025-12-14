import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { isAuthenticated } from "./services/AuthService";
import { ProtectedRoute } from "./components/ProtectedRoute";
import PaginaPrincipal from "./pages/PaginaPrincipal";
import SobreNosotros from "./pages/SobreNosotros";
import Contactanos from"./pages/Contactanos";
import TomaDeHora from "./pages/TomaDeHora";
import TomaDeHoraInvitado from"./pages/TomaDeHoraInvitado";
import Catalogo from "./pages/Catalogo";
import Carrito from "./pages/Carrito";
import InicioSesion from "./pages/InicioSesion"
import Registro from "./pages/Registro";
import MainAdmin from"./pages/MainAdmin"
import AdminProductos from "./pages/AdminProductos";
import AdminReservas from "./pages/AdminReservas";
import AdminUsuarios from "./pages/AdminUsuarios";
import AdminCompras from "./pages/AdminCompras";
import HistorialBoletas from "./pages/HistorialBoletas";


export function App() {
  useEffect(() => {
    isAuthenticated();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<PaginaPrincipal/>} />
        <Route path="/sobre-nosotros" element={<SobreNosotros/>}/>
        <Route path="/contactanos" element={<Contactanos/>}/>
        <Route path="/toma-hora" element={<ProtectedRoute><TomaDeHora/></ProtectedRoute>}/>
        <Route path="/toma-hora-invitado" element={<TomaDeHoraInvitado/>}/>
        <Route path="/catalogo" element={<Catalogo/>}/>
        <Route path="/carrito" element={<ProtectedRoute><Carrito/></ProtectedRoute>}/>
        <Route path="/iniciosesion" element={<InicioSesion/>}/>
        <Route path="/registro"element = {<Registro/>}/>
        <Route path="/admin" element={<ProtectedRoute><MainAdmin/></ProtectedRoute>}/>
        <Route path="/admin/productos" element={<ProtectedRoute><AdminProductos/></ProtectedRoute>}/>
        <Route path="/admin/reservas" element={<ProtectedRoute><AdminReservas/></ProtectedRoute>}/>
        <Route path="/admin/usuarios" element={<ProtectedRoute><AdminUsuarios/></ProtectedRoute>}/>
        <Route path="/admin/compras" element={<ProtectedRoute><AdminCompras/></ProtectedRoute>}/>
        <Route path="/historial-boletas" element={<ProtectedRoute><HistorialBoletas/></ProtectedRoute>}/>

        
      </Routes>
    </Router>
  );
}
