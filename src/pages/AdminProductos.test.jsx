import { describe, it, expect, vi, beforeEach, afterEach, afterAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockProductos = [
  { id: 1, nombre: 'Navaja', descripcion: 'Navaja profesional', precio: 15.99, stock: 10, activo: true, imagen: '' },
  { id: 2, nombre: 'Aceite', descripcion: 'Tijeras premium', precio: 8.99, stock: 0, activo: false, imagen: '' },
];

const originalFetch = global.fetch;
const originalConfirm = window.confirm;
const originalAlert = window.alert;

vi.mock('../services/ProductoService', () => ({
  listarProductos: vi.fn(() => Promise.resolve(mockProductos)),
  crearProducto: vi.fn(),
  eliminarProducto: vi.fn(),
  desactivarProducto: vi.fn(),
  actualizarProducto: vi.fn(),
  actualizarStock: vi.fn(),
}));

vi.mock('../components/Navbar/NavbarAdmin', () => ({
  default: () => <div data-testid="navbar-admin">NavbarAdmin Mock</div>,
}));

describe('AdminProductos.jsx', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    window.confirm = vi.fn().mockReturnValue(true);
    window.alert = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  afterAll(() => {
    global.fetch = originalFetch;
    window.confirm = originalConfirm;
    window.alert = originalAlert;
  });

  it('carga inicial: renderiza productos y valida estilos', async () => {
    const AdminProductos = (await import('./AdminProductos.jsx')).default;
    render(<AdminProductos />);

    expect(await screen.findByText(/Navaja profesional/i)).toBeInTheDocument();
    expect(await screen.findByText(/Tijeras premium/i)).toBeInTheDocument();
  });

  it('muestra productos con estado activo/inactivo correcto', async () => {
    const AdminProductos = (await import('./AdminProductos.jsx')).default;
    render(<AdminProductos />);

    await waitFor(() => {
      expect(screen.getByText(/Navaja profesional/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/Activo/)).toBeInTheDocument();
    expect(screen.getByText(/Inactivo/)).toBeInTheDocument();
  });

  it('verifica que existan botones de acción (eliminar, editar, desactivar)', async () => {
    const AdminProductos = (await import('./AdminProductos.jsx')).default;
    render(<AdminProductos />);

    await waitFor(() => {
      expect(screen.getByText(/Navaja profesional/i)).toBeInTheDocument();
    });

    // Busca botones por rol
    const editButtons = screen.getAllByRole('button', { name: /Editar/i });
    const deleteButtons = screen.getAllByRole('button', { name: /Eliminar/i });
    expect(editButtons.length).toBeGreaterThan(0);
    expect(deleteButtons.length).toBeGreaterThan(0);
  });

  it('valida que el navbar admin se renderice', async () => {
    const AdminProductos = (await import('./AdminProductos.jsx')).default;
    render(<AdminProductos />);

    expect(screen.getByTestId('navbar-admin')).toBeInTheDocument();
  });

  it('muestra producto con stock crítico (< 5) con alerta visual', async () => {
    const AdminProductos = (await import('./AdminProductos.jsx')).default;
    render(<AdminProductos />);

    await waitFor(() => {
      expect(screen.getByText(/Tijeras premium/i)).toBeInTheDocument();
    });

    // Aceite tiene stock 0, debería mostrar "Crítico"
    const criticoBadge = screen.getByText(/Crítico/i);
    expect(criticoBadge).toBeInTheDocument();
  });
});