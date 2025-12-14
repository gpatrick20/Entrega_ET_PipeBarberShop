import { useState, useEffect } from "react";
import {
  listarProductos,
  crearProducto,
  eliminarProducto,
  desactivarProducto,
  activarProducto,
  actualizarProducto,
  actualizarStock
} from "../services/ProductoService";
import NavbarAdmin from "../components/Navbar/NavbarAdmin";





const STOCK_CRITICO = 5;

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [nuevo, setNuevo] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: 0,
    activo: true,
    imagen: "" 
  });
  const [imagenPreview, setImagenPreview] = useState(null);
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    listarProductos().then(setProductos);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result;
        setNuevo({ ...nuevo, imagen: base64 });
        setImagenPreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nombre: nuevo.nombre,
      descripcion: nuevo.descripcion,
      precio: parseFloat(nuevo.precio),
      stock: parseInt(nuevo.stock),
      activo: nuevo.activo,
      imagen: nuevo.imagen
    };

    if (editando) {
      const actualizado = await actualizarProducto(editando.id, payload);
      setProductos(productos.map(p => p.id === editando.id ? actualizado : p));
      setEditando(null);
    } else {
      const creado = await crearProducto(payload);
      setProductos([...productos, creado]);
    }

    setNuevo({ nombre: "", descripcion: "", precio: "", stock: 0, activo: true, imagen: "" });
    setImagenPreview(null);
  };

  const handleDelete = async (id) => {
    try {
      await eliminarProducto(id);
      setProductos(productos.filter(p => p.id !== id));
    } catch (err) {
      console.error('Error al eliminar producto:', err);
      alert('No tienes permisos para eliminar productos. Inicia sesión como ADMIN.');
    }
  };

  const handleDesactivar = async (id) => {
    try {
      const actualizado = await desactivarProducto(id);
      setProductos(productos.map(p => p.id === id ? actualizado : p));
    } catch (err) {
      console.error('Error al cambiar estado del producto:', err);
      alert('No tienes permisos para desactivar productos. Inicia sesión como ADMIN.');
    }
  };

  const handleActivar = async (id) => {
    try {
      const actualizado = await activarProducto(id);
      setProductos(productos.map(p => p.id === id ? actualizado : p));
    } catch (err) {
      console.error('Error al activar producto:', err);
      alert('No tienes permisos para activar productos. Inicia sesión como ADMIN.');
    }
  };

  const handleEdit = (producto) => {
    setEditando(producto);
    setNuevo({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      activo: producto.activo,
      imagen: producto.imagen
    });
    setImagenPreview(producto.imagen);
  };

  return (
    <>
      <NavbarAdmin />
      <div className="container my-4">
        <h2>Administrar Productos</h2>

        <form onSubmit={handleSubmit} className="mb-4 row g-2">
          <div className="col-md-3">
            <input
              placeholder="Nombre"
              value={nuevo.nombre}
              onChange={e => setNuevo({ ...nuevo, nombre: e.target.value })}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-3">
            <input
              placeholder="Descripción"
              value={nuevo.descripcion}
              onChange={e => setNuevo({ ...nuevo, descripcion: e.target.value })}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              placeholder="Precio"
              value={nuevo.precio}
              onChange={e => setNuevo({ ...nuevo, precio: e.target.value })}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              placeholder="Stock"
              value={nuevo.stock}
              onChange={e => setNuevo({ ...nuevo, stock: e.target.value })}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-12">
            <label htmlFor="imagenInput" className="form-label">Cargar imagen:</label>
            <div className="d-flex gap-3 align-items-start">
              <div>
                <input
                  id="imagenInput"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="form-control"
                  style={{ maxWidth: "300px" }}
                />
                <small className="text-muted">Soporta: JPG, PNG, GIF, WebP</small>
              </div>
              {imagenPreview && (
                <div style={{ textAlign: "center" }}>
                  <img
                    src={imagenPreview}
                    alt="Preview"
                    style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" }}
                  />
                  <p className="small mt-2">Vista previa</p>
                </div>
              )}
            </div>
          </div>

          <div className="col-md-2">
            <button type="submit" className="btn btn-dark w-100">
              {editando ? "Actualizar" : "Agregar"}
            </button>
          </div>
        </form>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.imagen && (
                    <img
                      src={
                        p.imagen.startsWith("data:image")
                          ? p.imagen
                          : new URL(`../assets/${p.imagen}`, import.meta.url).href
                      }
                      alt={p.nombre}
                      style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "4px" }}
                    />
                  )}
                </td>
                <td>{p.nombre}</td>
                <td>{p.descripcion}</td>
                <td>${p.precio}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      type="number"
                      value={p.stock}
                      onChange={async (e) => {
                        const nuevoStock = parseInt(e.target.value || 0, 10);
                        const actualizado = await actualizarStock(p.id, nuevoStock);
                        setProductos(productos.map(prod => prod.id === p.id ? actualizado : prod));
                      }}
                      style={{ width: "70px" }}
                    />
                    {typeof p.stock === 'number' && p.stock <= STOCK_CRITICO && (
                      <span className="badge bg-danger" title={`Stock crítico (<= ${STOCK_CRITICO})`}>
                        Crítico
                      </span>
                    )}
                  </div>
                </td>
                <td>{p.activo ? "Activo" : "Inactivo"}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleEdit(p)}
                  >
                    Editar
                  </button>
                  {p.activo ? (
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleDesactivar(p.id)}
                    >
                      Desactivar
                    </button>
                  ) : (
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => handleActivar(p.id)}
                    >
                      Activar
                    </button>
                  )}
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(p.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}


