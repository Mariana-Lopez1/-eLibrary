const Joi = require('joi');

const id = Joi.string().hex().length(24);

const createPrestamoSchema = Joi.object({
  libro: id.required(),
  usuario: id.required(),
  fechaLimite: Joi.date().iso().required(),
});

// solo se puede ampliar la fecha límite
const updatePrestamoSchema = Joi.object({
  fechaLimite: Joi.date().iso().required(),
});

module.exports = { createPrestamoSchema, updatePrestamoSchema };