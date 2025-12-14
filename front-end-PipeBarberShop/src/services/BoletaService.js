import { authFetch } from './AuthFetch';

const API_URL = 'http://localhost:8080/api/boletas';

export const BoletaService = {
  async crearBoleta(clienteId, items, subtotal, iva, total) {
    const payload = {
      clienteId,
      items,
      subtotal,
      iva,
      total
    };

    console.log("Payload enviado a backend:", JSON.stringify(payload, null, 2));

    try {
      const response = await authFetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error response:", errorData);
        throw new Error(errorData.error || 'Error al crear boleta');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en crearBoleta:', error);
      throw error;
    }
  },

  async obtenerBoletaPorId(boletaId) {
    try {
      const response = await authFetch(`${API_URL}/${boletaId}`, {
        method: 'GET'
      });

      if (!response.ok) {
        throw new Error('Error al obtener boleta');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en obtenerBoletaPorId:', error);
      throw error;
    }
  },

  async obtenerBoletasPorCliente(clienteId) {
    try {
      const response = await authFetch(`${API_URL}/cliente/${clienteId}`, {
        method: 'GET'
      });

      if (!response.ok) {
        throw new Error('Error al obtener boletas del cliente');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en obtenerBoletasPorCliente:', error);
      throw error;
    }
  },

  async obtenerTodasLasBoletas() {
    try {
      const response = await authFetch(API_URL, {
        method: 'GET'
      });

      if (!response.ok) {
        throw new Error('Error al obtener boletas');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en obtenerTodasLasBoletas:', error);
      throw error;
    }
  },

  async eliminarBoleta(boletaId) {
    try {
      const response = await authFetch(`${API_URL}/${boletaId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Error al eliminar boleta');
      }

      return true;
    } catch (error) {
      console.error('Error en eliminarBoleta:', error);
      throw error;
    }
  }
};

export default BoletaService;
