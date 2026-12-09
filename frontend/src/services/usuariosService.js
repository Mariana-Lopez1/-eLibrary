import { apiClient } from './apiClient'; 

export const listar = (params) => apiClient('/usuarios', { params });

export async function obtener(id) {
  return (await apiClient(`/usuarios/${id}`)).data;
}

export async function crear(datos) {
  return (await apiClient('/usuarios', { method: 'POST', body: datos })).data;
}

export async function actualizar(id, datos) {
  return (await apiClient(`/usuarios/${id}`, { method: 'PATCH', body: datos })).data;
}

export const eliminar = (id) => apiClient(`/usuarios/${id}`, { method: 'DELETE' });