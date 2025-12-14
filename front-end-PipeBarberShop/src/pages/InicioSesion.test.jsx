import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import InicioSesion from './InicioSesion';
import * as AuthService from '../services/AuthService';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../services/AuthService');

describe('InicioSesion', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderInicioSesion = () => {
    return render(
      <BrowserRouter>
        <InicioSesion />
      </BrowserRouter>
    );
  };

  it('renderiza el formulario de inicio de sesión', () => {
    renderInicioSesion();

    expect(screen.getByText(/inicio de sesión/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/ingresa tu correo/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/ingresa tu contraseña/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument();
  });

  it('valida que el email sea requerido', () => {
    renderInicioSesion();

    const emailInput = screen.getByPlaceholderText(/ingresa tu correo/i);
    expect(emailInput).toHaveAttribute('required');
    expect(emailInput).toHaveAttribute('type', 'email');
  });

  it('valida que la contraseña sea requerida', () => {
    renderInicioSesion();

    const passwordInput = screen.getByPlaceholderText(/ingresa tu contraseña/i);
    expect(passwordInput).toHaveAttribute('required');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('inicia sesión exitosamente y redirige al usuario normal', async () => {
    AuthService.loginCliente.mockResolvedValue({
      ok: true,
      data: { token: 'test-token-123', userId: 1 }
    });

    renderInicioSesion();

    fireEvent.change(screen.getByPlaceholderText(/ingresa tu correo/i), {
      target: { value: 'usuario@gmail.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/ingresa tu contraseña/i), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }));

    await waitFor(() => {
      expect(AuthService.loginCliente).toHaveBeenCalledWith({
        email: 'usuario@gmail.com',
        password: 'password123',
      });
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });

  it('tiene un enlace o botón para registro', () => {
    renderInicioSesion();

    const registroButton = screen.getByText(/aún no tengo cuenta/i);
    expect(registroButton).toBeInTheDocument();
  });
});
