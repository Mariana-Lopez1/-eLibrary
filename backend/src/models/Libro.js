const mongoose = require('mongoose');

const libroSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    autor: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    isbn: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    anio: {
      type: Number,
      required: true,
      min: 1000,
      max: new Date().getFullYear(),
    },
    categoria: {
      type: mongoose.Schema.Types.ObjectId, //Relacion por referencia 
      ref: 'Categoria',
      required: true,
    },
        imagen: {
      type: String,
      trim: true,
      default: '',
    },
    ejemplaresTotales: {
      type: Number,
      required: true,
      min: 1,
    },
    ejemplaresDisponibles: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Campo calculado: no se guarda en MongoDB, se deduce de los ejemplares
libroSchema.virtual('estado').get(function () {
  return this.ejemplaresDisponibles > 0 ? 'disponible' : 'agotado';
});

module.exports = mongoose.model('Libro', libroSchema);