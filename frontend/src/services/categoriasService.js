import { request } from './apiClient.js';

function adaptCategoria(c) {
  return { id: c._id, nombre: c.nombre, descripcion: c.descripcion };
}

export async function getCategorias() {
  const respuesta = await request('/categorias');
  return respuesta.data.map(adaptCategoria);
}