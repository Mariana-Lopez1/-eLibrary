import { request } from './apiClient.js';

function adaptCategoria(c) {
  return { id: c._id, nombre: c.nombre, descripcion: c.descripcion };
}

export async function getCategorias() {
  const respuesta = await request('/categorias');
  return respuesta.data.map(adaptCategoria);
}

export async function getCategoria(id) {
  const respuesta = await request(`/categorias/${id}`);
  return adaptCategoria(respuesta.data);
}

export async function createCategoria(datos) {
  const respuesta = await request('/categorias', { method: 'POST', body: datos });
  return adaptCategoria(respuesta.data);
}

export async function updateCategoria(id, datos) {
  const respuesta = await request(`/categorias/${id}`, { method: 'PATCH', body: datos });
  return adaptCategoria(respuesta.data);
}

export async function deleteCategoria(id) {
  await request(`/categorias/${id}`, { method: 'DELETE' });
}