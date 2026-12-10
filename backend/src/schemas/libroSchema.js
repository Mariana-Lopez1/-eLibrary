const Joi = require('joi');

const anioActual = new Date().getFullYear();

const titulo = Joi.string().trim().min(2).max(120);
const autor = Joi.string().trim().min(2).max(80);
const isbn = Joi.string()
  .trim()
  .pattern(/^[0-9Xx-]{10,17}$/)
  .messages({
    'string.pattern.base': 'El ISBN debe tener entre 10 y 17 caracteres (números y guiones)',
  });
const anio = Joi.number().integer().min(1000).max(anioActual);
const categoria = Joi.string().hex().length(24);
const ejemplaresTotales = Joi.number().integer().min(1);
const ejemplaresDisponibles = Joi.number().integer().min(0);
const imagen = Joi.string()
  .trim()
  .uri({ scheme: ['http', 'https'] })
  .allow('')
  .messages({ 'string.uri': 'La imagen debe ser una URL válida (http o https)' });

const createLibroSchema = Joi.object({
  titulo: titulo.required(),
  autor: autor.required(),
  isbn: isbn.required(),
  anio: anio.required(),
  categoria: categoria.required(),
  ejemplaresTotales: ejemplaresTotales.required(),
  ejemplaresDisponibles: ejemplaresDisponibles
    .max(Joi.ref('ejemplaresTotales'))
    .required(),
  imagen,
});

const updateLibroSchema = Joi.object({
  titulo,
  autor,
  isbn,
  anio,
  categoria,
  ejemplaresTotales,
  ejemplaresDisponibles,
  imagen,
}).min(1);

module.exports = { createLibroSchema, updateLibroSchema };