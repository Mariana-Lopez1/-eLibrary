const Joi = require('joi');

const registerSchema = Joi.object({
  nombre: Joi.string().min(3).max(60).required(),
  correo: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  correo: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };