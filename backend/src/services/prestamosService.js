const httpError = require('../utils/httpError');
const Prestamo = require('../models/Prestamo');
const Libro = require('../models/Libro');
const Usuario = require('../models/Usuario');

const POPULATE = [
  { path: 'libro', select: 'titulo autor isbn ejemplaresDisponibles' },
  { path: 'usuario', select: 'nombre correo' },
];

function inicioDeHoy() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

class PrestamosService {
  async find(query) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));

    const filter = {};
    const ahora = new Date();

    if (query.estado === 'activo') {
      filter.estado = 'activo';
      filter.fechaLimite = { $gte: ahora };
    } else if (query.estado === 'vencido') {
      filter.estado = 'activo';
      filter.fechaLimite = { $lt: ahora };
    } else if (query.estado === 'devuelto') {
      filter.estado = 'devuelto';
    } else if (query.estado) {
      throw httpError(400, 'El estado debe ser activo, vencido o devuelto');
    }

    if (query.usuario) filter.usuario = query.usuario;

    const [data, total] = await Promise.all([
      Prestamo.find(filter)
        .populate(POPULATE)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Prestamo.countDocuments(filter),
    ]);

    return { data, page, limit, total, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id) {
    const prestamo = await Prestamo.findById(id).populate(POPULATE);
    if (!prestamo) throw httpError(404, 'Préstamo no encontrado');
    return prestamo;
  }

  // PRESTAR
  async create({ libro, usuario, fechaLimite }) {
    const limite = new Date(fechaLimite);
    if (limite < inicioDeHoy()) {
      throw httpError(400, 'La fecha límite no puede ser anterior a la fecha del préstamo');
    }

    const usuarioExiste = await Usuario.exists({ _id: usuario });
    if (!usuarioExiste) throw httpError(404, 'El usuario no existe');

    // restar un libro si hay disponibles
    const buscarLibro = await Libro.findOneAndUpdate(
      { _id: libro, ejemplaresDisponibles: { $gt: 0 } },
      { $inc: { ejemplaresDisponibles: -1 } },
      { new: true }
    );

    if (!buscarLibro) {
      const existe = await Libro.exists({ _id: libro });
      if (!existe) throw httpError(404, 'El libro no existe');
      throw httpError(409, 'No hay libros disponibles');
    }

    if (buscarLibro.ejemplaresDisponibles === 0) { // si si encontro y quedó en 0 lo marca como agotado
      await Libro.updateOne({ _id: libro }, { $set: { estado: 'agotado' } });
    }

    try {
      const prestamo = await Prestamo.create({ libro, usuario, fechaLimite: limite });
      return await prestamo.populate(POPULATE);
    } catch (err) {
      // si falla al crear, se regresa el ejemplar
      await Libro.updateOne(
        { _id: libro },
        { $inc: { ejemplaresDisponibles: 1 }, $set: { estado: 'disponible' } }
      );
      throw err;
    }
  }

  // DEVOLVER
  async devolver(id) {
    const prestamo = await Prestamo.findOneAndUpdate(
      { _id: id, estado: { $ne: 'devuelto' } },
      { $set: { estado: 'devuelto', fechaDevolucion: new Date() } },
      { new: true }
    );

    if (!prestamo) {
      const existe = await Prestamo.exists({ _id: id });
      if (!existe) throw httpError(404, 'Préstamo no encontrado');
      throw httpError(409, 'Este préstamo ya fue devuelto');
    }

    await Libro.updateOne(
      { _id: prestamo.libro },
      { $inc: { ejemplaresDisponibles: 1 }, $set: { estado: 'disponible' } }
    );

    return prestamo.populate(POPULATE);
  }

  // PATCH: solo amplía la fecha límite
  async update(id, { fechaLimite }) {
    const prestamo = await Prestamo.findById(id);
    if (!prestamo) throw httpError(404, 'Préstamo no encontrado');
    if (prestamo.estado === 'devuelto') {
      throw httpError(409, 'No se puede editar un préstamo ya devuelto');
    }

    const limite = new Date(fechaLimite);
    if (limite < inicioDeHoy()) {
      throw httpError(400, 'La fecha límite no puede ser anterior a la fecha del préstamo');
    }

    prestamo.fechaLimite = limite;
    await prestamo.save();
    return prestamo.populate(POPULATE);
  }

  async delete(id) {
    const prestamo = await Prestamo.findByIdAndDelete(id);
    if (!prestamo) throw httpError(404, 'Préstamo no encontrado');

    // si estaba sin devolver, se regresa el ejemplar al libro
    if (prestamo.estado !== 'devuelto') {
      await Libro.updateOne(
        { _id: prestamo.libro },
        { $inc: { ejemplaresDisponibles: 1 }, $set: { estado: 'disponible' } }
      );
    }
    return prestamo;
  }
}

module.exports = PrestamosService;