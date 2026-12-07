const Joi = require('joi');

const nombre = Joi.string().min(3).max(60);
const correo = Joi.string().email();
const password = Joi.string().min(6);

const createUsuarioSchema = Joi.object({
  nombre: nombre.required(),
  correo: correo.required(),
  password: password.required(),
});

const updateUsuarioSchema = Joi.object({ nombre, correo, password }).min(1);

module.exports = { createUsuarioSchema, updateUsuarioSchema };