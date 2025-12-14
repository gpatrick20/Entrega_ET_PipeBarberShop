import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import AdminUsuarios from './AdminUsuarios';
import * as UsuarioAdminService from '../services/UsuarioAdminService';

vi.mock('../services/UsuarioAdminService');
vi.mock('../components/Navbar/NavbarAdmin', () => ({
  default: () => <div data-testid="navbar-admin">NavbarAdmin</div>,
}));

describe('AdminUsuarios', () => {
  const mockUsuarios = [
    {
      id: 1,
      nombre: 'Juan Pérez',
      correo: 'juan@example.com',
      telefono: '987654321',
      rol: 'USER',
    },
    {
      id: 2,
      nombre: 'María González',
      correo: 'maria@example.com',
      telefono: '912345678',
      rol: 'ADMIN',
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    global.confirm = vi.fn(() => true);
    UsuarioAdminService.listarUsuarios.mockResolvedValue(mockUsuarios);
  });

  const renderAdminUsuarios = () => {
    return render(
      <BrowserRouter>
        <AdminUsuarios />
      </BrowserRouter>
    );
  };

  it('carga y muestra la lista de usuarios', async () => {
    renderAdminUsuarios();

    await waitFor(() => {
      expect(screen.getByText('Juan Pérez')).toBeInTheDocument();
      expect(screen.getByText('María González')).toBeInTheDocument();
    });

    expect(UsuarioAdminService.listarUsuarios).toHaveBeenCalled();
  });

  it('muestra formulario para crear un nuevo usuario', () => {
    renderAdminUsuarios();

    expect(screen.getByText(/crear nuevo usuario/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/nombre completo/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/correo@example.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/\+56912345678/)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/mínimo 6 caracteres/i)).toBeInTheDocument();
  });

  it('muestra campos requeridos con asterisco', async () => {
    renderAdminUsuarios();

    await waitFor(() => {
      expect(screen.getByText('Juan Pérez')).toBeInTheDocument();
    });

    expect(screen.getByText(/nombre \*/i)).toBeInTheDocument();
    expect(screen.getByText(/correo \*/i)).toBeInTheDocument();
    expect(screen.getByText(/contraseña/i)).toBeInTheDocument();
  });

  it('crea un nuevo usuario exitosamente', async () => {
    const nuevoUsuario = {
      id: 3,
      nombre: 'Pedro López',
      correo: 'pedro@example.com',
      telefono: '923456789',
      rol: 'USER',
    };

    UsuarioAdminService.crearUsuarioAdmin.mockResolvedValue(nuevoUsuario);

    renderAdminUsuarios();

    await waitFor(() => {
      expect(screen.getByText('Juan Pérez')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText(/nombre completo/i), {
      target: { value: 'Pedro López' },
    });
    fireEvent.change(screen.getByPlaceholderText(/correo@example.com/i), {
      target: { value: 'pedro@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/\+56912345678/), {
      target: { value: '923456789' },
    });
    fireEvent.change(screen.getByPlaceholderText(/mínimo 6 caracteres/i), {
      target: { value: 'Pass123' },
    });

    const submitButton = screen.getByRole('button', { name: /crear|guardar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(UsuarioAdminService.crearUsuarioAdmin).toHaveBeenCalledWith(
        expect.objectContaining({
          nombre: 'Pedro López',
          correo: 'pedro@example.com',
          telefono: '923456789',
          contrasenna: 'Pass123',
        })
      );
      expect(screen.getByText(/usuario creado correctamente/i)).toBeInTheDocument();
    });
  });

  it('elimina un usuario correctamente', async () => {
    UsuarioAdminService.eliminarUsuario.mockResolvedValue({});

    renderAdminUsuarios();

    await waitFor(() => {
      expect(screen.getByText('Juan Pérez')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByRole('button', { name: /eliminar|borrar|🗑️/i });
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(UsuarioAdminService.eliminarUsuario).toHaveBeenCalledWith(1);
      expect(screen.getByText(/usuario eliminado/i)).toBeInTheDocument();
    });
  });
});
