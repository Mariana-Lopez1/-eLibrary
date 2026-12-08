const jwt = require('jsonwebtoken');
const httpError = require('../utils/httpError');
const Usuario = require('../models/Usuario');

async function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const [tipo, token] = header.split(' ');

  if (tipo !== 'Bearer' || !token) {
    throw httpError(401, 'Se requiere iniciar sesión');
  }

  // si el token es inválido o expiró, jwt lanza un error que el errorHandler convierte en 401
  const payload = jwt.verify(token, process.env.JWT_SECRET);

  const usuario = await Usuario.findById(payload.id);
  if (!usuario) throw httpError(401, 'El usuario de la sesión ya no existe');

  req.usuario = usuario;
  next();
}

module.exports = auth;