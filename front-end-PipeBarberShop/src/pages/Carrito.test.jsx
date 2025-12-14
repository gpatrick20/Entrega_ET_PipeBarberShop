import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Carrito from './Carrito';
import * as CarritoService from '../services/CarritoService';
import * as AuthService from '../services/AuthService';
import BoletaService from '../services/BoletaService';

vi.mock('../services/CarritoService');
vi.mock('../services/AuthService');
vi.mock('../services/BoletaService');
vi.mock('../components/Navbar/Navbar', () => ({
  Navbar: () => <div data-testid="navbar">Navbar</div>,
}));
vi.mock('../components/Footer/Footer', () => ({
  Footer: () => <div data-testid="footer">Footer</div>,
}));

describe('Carrito', () => {
  const mockCarritoData = {
    id: 1,
    clienteId: 1,
    items: [
      {
        id: 1,
        cantidad: 2,
        producto: { id: 1, nombre: 'Navaja Profesional', precio: 15000 },
      },
      {
        id: 2,
        cantidad: 1,
        producto: { id: 2, nombre: 'Aceite para Barba', precio: 8000 },
      },
    ],
  };

  beforeEach(() => {
    vi.clearAllMocks();
    global.alert = vi.fn();
    AuthService.getUserId.mockReturnValue(1);
    CarritoService.obtenerCarritoPorCliente.mockResolvedValue(mockCarritoData);
  });

  const renderCarrito = () => {
    return render(
      <BrowserRouter>
        <Carrito />
      </BrowserRouter>
    );
  };

  it('carga inicial: muestra items en el carrito', async () => {
    renderCarrito();

    await waitFor(() => {
      expect(screen.getByText(/navaja profesional/i)).toBeInTheDocument();
      expect(screen.getByText(/aceite para barba/i)).toBeInTheDocument();
    });
  });

  it('muestra precio y cantidad de cada item correctamente', async () => {
    renderCarrito();

    await waitFor(() => {
      expect(screen.getByText(/navaja profesional/i)).toBeInTheDocument();
      expect(screen.getByText('$30000')).toBeInTheDocument();
      expect(screen.getByText('$8000')).toBeInTheDocument();
    });

    expect(screen.getByText(/\(x\s*2\s*\)/)).toBeInTheDocument();
    expect(screen.getByText(/\(x\s*1\s*\)/)).toBeInTheDocument();
  });

  it('calcula el total correcto del carrito', async () => {
    renderCarrito();

    await waitFor(() => {
      expect(screen.getByText(/navaja profesional/i)).toBeInTheDocument();
    });

    const totalElement = screen.getByText(/total:/i);
    expect(totalElement).toBeInTheDocument();
    expect(screen.getByText('$38000')).toBeInTheDocument();
  });

  it('vacía el carrito correctamente', async () => {
    CarritoService.vaciarCarrito.mockResolvedValue({});
    CarritoService.obtenerCarritoPorCliente.mockResolvedValueOnce(mockCarritoData);
    CarritoService.obtenerCarritoPorCliente.mockResolvedValueOnce({ items: [] });

    const dispatchEventSpy = vi.spyOn(window, 'dispatchEvent');

    renderCarrito();

    await waitFor(() => {
      expect(screen.getByText(/navaja profesional/i)).toBeInTheDocument();
    });

    const vaciarButton = screen.getByRole('button', { name: /vaciar carrito/i });
    fireEvent.click(vaciarButton);

    await waitFor(() => {
      expect(CarritoService.vaciarCarrito).toHaveBeenCalledWith(1);
      expect(dispatchEventSpy).toHaveBeenCalled();
    });

    dispatchEventSpy.mockRestore();
  });

  it('tiene botón para proceder al pago', async () => {
    renderCarrito();

    await waitFor(() => {
      expect(screen.getByText(/navaja profesional/i)).toBeInTheDocument();
    });

    const pagarButton = screen.getByRole('button', { name: /pagar/i });
    expect(pagarButton).toBeInTheDocument();
  });
});
