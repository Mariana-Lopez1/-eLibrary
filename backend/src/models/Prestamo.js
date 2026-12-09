const mongoose = require('mongoose');

const prestamoSchema = new mongoose.Schema(
  {
    libro: { type: mongoose.Schema.Types.ObjectId, ref: 'Libro', required: true },
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    fechaPrestamo: { type: Date, default: Date.now },
    fechaLimite: { type: Date, required: true },
    fechaDevolucion: { type: Date, default: null },
    estado: { type: String, enum: ['activo', 'devuelto', 'vencido'], default: 'activo' },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        // un préstamo activo con fecha límite pasada se muestra como vencido
        if (ret.estado === 'activo' && ret.fechaLimite < new Date()) ret.estado = 'vencido';
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Prestamo', prestamoSchema);