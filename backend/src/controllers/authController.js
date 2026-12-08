const AuthService = require('../services/authService');

const service = new AuthService();

async function register(req, res) {
  const usuario = await service.register(req.body);
  res.status(201).json({ data: usuario });
}

async function login(req, res) {
  const result = await service.login(req.body);
  res.json({ data: result });
}

async function me(req, res) {
  res.json({ data: req.usuario });
}

module.exports = { register, login, me };