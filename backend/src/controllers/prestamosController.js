const PrestamosService = require('../services/prestamosService');

const service = new PrestamosService();

async function getAll(req, res) {
  res.json(await service.find(req.query));
}

async function getById(req, res) {
  res.json({ data: await service.findOne(req.params.id) });
}

async function create(req, res) {
  res.status(201).json({ data: await service.create(req.body) });
}

async function devolver(req, res) {
  res.json({ data: await service.devolver(req.params.id) });
}

async function update(req, res) {
  res.json({ data: await service.update(req.params.id, req.body) });
}

async function remove(req, res) {
  res.json({ data: await service.delete(req.params.id) });
}

module.exports = { getAll, getById, create, devolver, update, remove };