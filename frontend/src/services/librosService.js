import {request} from './apiClient.js';

function adaptLibro(l) {
  return {
    id: l._id,
    titulo: l.titulo,
    autor: l.autor,
    isbn: l.isbn,
    anio: l.anio,
    categoriaId: l.categoria?._id ?? l.categoria,
    categoriaNombre: l.categoria?.nombre ?? 'Sin categoría',
    ejemplaresTotales: l.ejemplaresTotales,
    ejemplaresDisponibles: l.ejemplaresDisponibles,
    disponible: l.ejemplaresDisponibles > 0,
  };
}

export async function getLibros(filtros = {}) {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor !== '' && valor !== undefined && valor !== null) params.append(clave, valor);
  });

  const respuesta = await request(`/libros?${params.toString()}`);
  return {
    libros: respuesta.data.map(adaptLibro),
    page: respuesta.page,
    limit: respuesta.limit,
    total: respuesta.total,
    totalPages: respuesta.totalPages,
  };
}