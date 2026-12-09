const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

export class ApiError extends Error {
  constructor(status, message, details = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function getToken() {
  try {
    return localStorage.getItem('token');
  } catch {
    return null;
  }
}

export async function apiClient(path, { method = 'GET', body, params } = {}) {
  const token = getToken();

  const limpios = Object.entries(params || {}).filter(([, v]) => v !== '' && v != null);
  const query = limpios.length ? `?${new URLSearchParams(limpios)}` : '';

  let res;
  try {
    res = await fetch(`${API_URL}${path}${query}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor');
  }

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    // token vencido o inválido: avisa para cerrar la sesión
    if (res.status === 401 && token) window.dispatchEvent(new Event('auth:expired'));
    throw new ApiError(res.status, json.message || 'Error inesperado', json.details || []);
  }

  return json;
}

// Alias para los servicios de libros y categorías
export const request = apiClient;