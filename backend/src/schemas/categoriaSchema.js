const Joi = require('joi');

const nombre = Joi.string().trim().min(3).max(40);
const descripcion = Joi.string().trim().max(200).allow('');

const createCategoriaSchema = Joi.object({
  nombre: nombre.required(),
  descripcion,
});

const updateCategoriaSchema = Joi.object({
  nombre,
  descripcion,
}).min(1);

module.exports = { createCategoriaSchema, updateCategoriaSchema };