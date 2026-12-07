const LibrosService = require('../services/librosService');

const service = new LibrosService();

async function getAll(req, res) {
  const resultado = await service.find(req.query);
  res.json(resultado);
}

async function getById(req, res) {
  const data = await service.findOne(req.params.id);
  res.json({ data });
}

async function create(req, res) {
  const data = await service.create(req.body);
  res.status(201).json({ data });
}

async function update(req, res) {
  const data = await service.update(req.params.id, req.body);
  res.json({ data });
}

async function remove(req, res) {
  const data = await service.delete(req.params.id);
  res.json({ message: 'Libro eliminado', data });
}

module.exports = { getAll, getById, create, update, remove };