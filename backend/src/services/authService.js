const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const httpError = require('../utils/httpError');
const Usuario = require('../models/Usuario');
const UsuariosService = require('./usuariosService');

const usuariosService = new UsuariosService();

class AuthService {
  // Reutiliza create: cifra la contraseña y da 409 si el correo existe
  async register(data) {
    return usuariosService.create(data);
  }

  async login({ correo, password }) {
    const usuario = await Usuario.findOne({ correo: correo.toLowerCase() }).select('+password');

    // mismo mensaje para correo o contraseña incorrectos
    const ok = usuario && (await bcrypt.compare(password, usuario.password));
    if (!ok) throw httpError(401, 'Correo o contraseña incorrectos');

    const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    return { token, usuario }; // el toJSON del modelo quita el password
  }
}

module.exports = AuthService;