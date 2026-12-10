const mongoose = require('mongoose');
const httpError = require('../utils/httpError');
const Libro = require('../models/Libro');
const Categoria = require('../models/Categoria');
const Prestamo = require('../models/Prestamo');

function validarId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, 'El id no tiene un formato válido');
  }
}

// Evita que caracteres especiales (como . o *) rompan la búsqueda
function escapeRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function verificarCategoria(id) {
  validarId(id);
  const existe = await Categoria.exists({ _id: id });
  if (!existe) throw httpError(404, 'La categoría indicada no existe');
}

class LibrosService {
  async find(query) {
    const filter = {};

    if (query.search) {
      const regex = new RegExp(escapeRegex(String(query.search).trim()), 'i');
      filter.$or = [{ titulo: regex }, { autor: regex }];
    }

    if (query.categoria) {
      validarId(query.categoria);
      filter.categoria = query.categoria;
    }

    if (query.disponible === 'true') filter.ejemplaresDisponibles = { $gt: 0 };
    if (query.disponible === 'false') filter.ejemplaresDisponibles = 0;

    const page = Math.max(parseInt(query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit) || 10, 1), 50);

    const [data, total] = await Promise.all([
      Libro.find(filter)
        .populate('categoria', 'nombre')
        .sort({ titulo: 1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Libro.countDocuments(filter),
    ]);

    return { data, page, limit, total, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id) {
    validarId(id);
    const libro = await Libro.findById(id).populate('categoria', 'nombre descripcion');
    if (!libro) throw httpError(404, 'Libro no encontrado');
    return libro;
  }

  async create(data) {
    await verificarCategoria(data.categoria);
    try {
      const libro = await Libro.create(data);
      return await libro.populate('categoria', 'nombre descripcion');
    } catch (error) {
      if (error.code === 11000) {
        throw httpError(409, 'Ya existe un libro con ese ISBN');
      }
      throw error;
    }
  }

  async update(id, changes) {
    validarId(id);
    const libro = await Libro.findById(id);
    if (!libro) throw httpError(404, 'Libro no encontrado');

    if (changes.categoria) await verificarCategoria(changes.categoria);

    Object.assign(libro, changes);

    if (libro.ejemplaresDisponibles > libro.ejemplaresTotales) {
      throw httpError(400, 'Los ejemplares disponibles no pueden superar a los totales');
    }

    try {
      await libro.save();
      return await libro.populate('categoria', 'nombre descripcion');
    } catch (error) {
      if (error.code === 11000) {
        throw httpError(409, 'Ya existe un libro con ese ISBN');
      }
      throw error;
    }
  }

    async delete(id) {
    validarId(id);
    const libro = await Libro.findById(id);
    if (!libro) throw httpError(404, 'Libro no encontrado');

    const prestamos = await Prestamo.countDocuments({ libro: id });
    if (prestamos > 0) {
      throw httpError(
        409,
        `No se puede eliminar: el libro tiene ${prestamos} préstamo(s) registrado(s)`
      );
    }

    await libro.deleteOne();
    return libro;
  }
}

module.exports = LibrosService;