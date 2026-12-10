const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const httpError = require('../utils/httpError');
const Usuario = require('../models/Usuario');
const Prestamo = require('../models/Prestamo');

function validarId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, 'El id no tiene un formato válido');
  }
} 

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

class UsuariosService {
  // Listado con búsqueda y paginación
  async find(query) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));

    const filter = {};
    if (query.search) {
      const regex = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [{ nombre: regex }, { correo: regex }];
    }

    const [data, total] = await Promise.all([
      Usuario.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Usuario.countDocuments(filter),
    ]);

    return { data, page, limit, total, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id) {
    validarId(id);

    const usuario = await Usuario.findById(id);
    if (!usuario) throw httpError(404, 'Usuario no encontrado');
    return usuario;
  }

  async create(data) {
    const existe = await Usuario.findOne({ correo: data.correo.toLowerCase() });
    if (existe) throw httpError(409, 'El correo ya está registrado');

    const hash = await bcrypt.hash(data.password, 10);
    return Usuario.create({ ...data, password: hash });
  }

  async update(id, changes) {
    validarId(id);

    if (changes.correo) {
      const existe = await Usuario.findOne({
        correo: changes.correo.toLowerCase(),
        _id: { $ne: id },
      });
      if (existe) throw httpError(409, 'El correo ya está registrado');
    }

    if (changes.password) {
      changes.password = await bcrypt.hash(changes.password, 10);
    }

    const usuario = await Usuario.findByIdAndUpdate(id, changes, {
      new: true,
      runValidators: true,
    });
    if (!usuario) throw httpError(404, 'Usuario no encontrado');
    return usuario;
  }

  async delete(id) {
    validarId(id);

    const prestamos = await Prestamo.countDocuments({ usuario: id });
    if (prestamos > 0) {
      throw httpError(
        409,
        `No se puede eliminar: el usuario tiene ${prestamos} préstamo(s) registrado(s)`
      );
    }

    const usuario = await Usuario.findByIdAndDelete(id);
    if (!usuario) throw httpError(404, 'Usuario no encontrado');
    return usuario;
  }
}

module.exports = UsuariosService;