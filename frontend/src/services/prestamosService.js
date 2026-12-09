import { apiClient } from './apiCliente'; 
export const listar = (params) => apiClient('/prestamos', { params }); 
export async function obtener(id) {
  return (await apiClient(`/prestamos/${id}`)).data;
}

export async function crear(datos) {
  return (await apiClient('/prestamos', { method: 'POST', body: datos })).data;
}

export async function devolver(id) {
  return (await apiClient(`/prestamos/${id}/devolver`, { method: 'PATCH' })).data;
}

export const eliminar = (id) => apiClient(`/prestamos/${id}`, { method: 'DELETE' });

// opciones para los selects del formulario
export async function opcionesLibros() {
  return (await apiClient('/libros', { params: { limit: 100, disponible: true } })).data;
}

export async function opcionesUsuarios() {
  return (await apiClient('/usuarios', { params: { limit: 100 } })).data;
}