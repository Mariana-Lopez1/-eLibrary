const mongoose = require('mongoose');
const httpError = require('../utils/httpError');
const Categoria = require('../models/Categoria');
const Libro = require('../models/Libro');

function validarId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, 'El id no tiene un formato válido');
  }
}

class CategoriasService {
  async find() {
    return Categoria.find().sort({ nombre: 1 });
  }

  async findOne(id) {
    validarId(id);
    const categoria = await Categoria.findById(id);
    if (!categoria) throw httpError(404, 'Categoría no encontrada');
    return categoria;
  }

  async create(data) {
    try {
      return await Categoria.create(data);
    } catch (error) {
      if (error.code === 11000) {
        throw httpError(409, 'Ya existe una categoría con ese nombre');
      }
      throw error;
    }
  }

  async update(id, changes) {
    validarId(id);
    try {
      const categoria = await Categoria.findByIdAndUpdate(id, changes, {
        new: true,
        runValidators: true,
      });
      if (!categoria) throw httpError(404, 'Categoría no encontrada');
      return categoria;
    } catch (error) {
      if (error.code === 11000) {
        throw httpError(409, 'Ya existe una categoría con ese nombre');
      }
      throw error;
    }
  }

  async delete(id) {
    validarId(id);
    const categoria = await Categoria.findById(id);
    if (!categoria) throw httpError(404, 'Categoría no encontrada');

    const librosUsandola = await Libro.countDocuments({ categoria: id });
    if (librosUsandola > 0) {
      throw httpError(
        409,
        `No se puede eliminar: hay ${librosUsandola} libro(s) en esta categoría`
      );
    }

    await categoria.deleteOne();
    return categoria;
  }
}

module.exports = CategoriasService;