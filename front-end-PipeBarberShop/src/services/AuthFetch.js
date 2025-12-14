

export const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem('authToken');

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const finalOptions = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  const response = await fetch(url, finalOptions);

  if (response.status === 401) {

    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    localStorage.removeItem('cliente');

    alert('Su sesión ha expirado. Por favor, inicie sesión de nuevo.');

    window.location.href = '/iniciosesion';

    throw new Error('Sesión expirada');
  }

  if (response.status === 403) {
    alert('No autorizado para esta acción. Se requiere rol ADMIN.');
    throw new Error('No autorizado (403)');
  }

  if (!response.ok) {
    let errorMessage = `Error ${response.status}`;
    let errorData = null;

    try {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        errorData = await response.json();
        errorMessage = errorData.mensaje || errorData.error || errorData.message || errorMessage;
      } else {
        const text = await response.text();
        if (text) {
          errorMessage = text;
        }
      }
    } catch (parseError) {
      console.warn('No se pudo parsear la respuesta de error:', parseError);
    }

    console.error(`[${response.status}] ${errorMessage}`, errorData);
    throw new Error(errorMessage);
  }

  return response;
};
