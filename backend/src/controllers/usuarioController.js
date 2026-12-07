const UsuariosService = require('../services/usuariosService');

const service = new UsuariosService();

async function getAll(req, res) {
  const result = await service.find(req.query);
  res.json(result);
}

async function getById(req, res) {
  const usuario = await service.findOne(req.params.id);
  res.json({ data: usuario });
}

async function create(req, res) {
  const usuario = await service.create(req.body);
  res.status(201).json({ data: usuario });
}

async function update(req, res) {
  const usuario = await service.update(req.params.id, req.body);
  res.json({ data: usuario });
}

async function remove(req, res) {
  const usuario = await service.delete(req.params.id);
  res.json({ data: usuario });
}

module.exports = { getAll, getById, create, update, remove };