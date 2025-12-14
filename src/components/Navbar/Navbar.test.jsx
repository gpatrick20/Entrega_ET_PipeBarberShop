import { describe, it, expect, vi, beforeEach, afterEach, afterAll } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const originalFetch = global.fetch;

vi.mock("../../services/AuthService", () => ({
  isAuthenticated: vi.fn(() => false),
  getAuthToken: vi.fn(() => null),
  logoutCliente: vi.fn(),
  getUserId: vi.fn(() => null),
  getUserRole: vi.fn(() => null),
}));

vi.mock("../../services/AuthFetch", () => ({
  authFetch: vi.fn(() => Promise.resolve({ json: async () => ({ items: [] }) })),
}));

import { Navbar } from "./Navbar.jsx";

describe('Navbar.jsx', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  afterAll(() => {
    global.fetch = originalFetch;
  });

  it('renderiza el logo correctamente', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    
    const images = screen.getAllByRole('img', { hidden: true });
    expect(images.length).toBeGreaterThan(0);
  });

  it('renderiza enlaces de navegación principales', async () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    await waitFor(() => {
      const links = screen.getAllByRole('link');
      expect(links.length).toBeGreaterThan(0);
    });
  });

  it('muestra contador de carrito cuando no está autenticado', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText(/0/)).toBeInTheDocument();
  });

  it('verifica que los enlaces tienen atributos correctos', async () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    await waitFor(() => {
      const links = screen.getAllByRole('link');
      expect(links.length).toBeGreaterThan(0);
      links.forEach(link => {
        expect(link).toHaveAttribute('href');
      });
    });
  });

  it('renderiza navbar sin errores en modo no autenticado', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});