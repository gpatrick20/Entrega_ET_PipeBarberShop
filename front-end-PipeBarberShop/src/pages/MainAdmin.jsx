import { useEffect, useState } from "react";
import NavbarAdmin from "../components/Navbar/NavbarAdmin";
import { listarProductos } from "../services/ProductoService";
import { listarReservas } from "../services/ReservaService";
import { listarClientes } from "../services/ClienteService";
import BoletaService from "../services/BoletaService";

export default function MainAdmin() {
  const [stats, setStats] = useState({
    productos: 0,
    reservas: 0,
    clientes: 0,
    compras: 0,
  });

  useEffect(() => {
    async function cargarDatos() {
      try {
        const productos = await listarProductos();
        const reservas = await listarReservas();
        const clientes = await listarClientes();
        const boletas = await BoletaService.obtenerTodasLasBoletas();

        setStats({
          productos: productos.length,
          reservas: reservas.length,
          clientes: clientes.length,
          compras: boletas.length,
        });
      } catch (err) {
        console.error("Error cargando estadísticas", err);
      }
    }
    cargarDatos();
  }, []);

  return (
    <>
      <NavbarAdmin />
      <div className="container my-4">
        <h2 className="mb-4">Panel de Administración</h2>

        <div className="row">
          <div className="col-md-4">
            <div className="card text-bg-dark mb-3">
              <div className="card-body">
                <h5 className="card-title">Productos</h5>
                <p className="card-text fs-3">{stats.productos}</p>
                <a href="/admin/productos" className="btn btn-light btn-sm">
                  Gestionar
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card text-bg-primary mb-3">
              <div className="card-body">
                <h5 className="card-title">Reservas</h5>
                <p className="card-text fs-3">{stats.reservas}</p>
                <a href="/admin/reservas" className="btn btn-light btn-sm">
                  Ver reservas
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card text-bg-success mb-3">
              <div className="card-body">
                <h5 className="card-title">Usuarios</h5>
                <p className="card-text fs-3">{stats.clientes}</p>
                <a href="/admin/usuarios" className="btn btn-light btn-sm">
                  Gestionar
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-4">
            <div className="card text-bg-danger mb-3">
              <div className="card-body">
                <h5 className="card-title">Compras Realizadas</h5>
                <p className="card-text fs-3">{stats.compras}</p>
                <a href="/admin/compras" className="btn btn-light btn-sm">
                  Ver compras
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

