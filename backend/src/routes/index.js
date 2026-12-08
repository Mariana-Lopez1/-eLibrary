const express = require('express');
const authRouter = require('./authRouter');
const categoriasRouter = require('./categoriasRouter');
const librosRouter = require('./librosRouter');
const usuariosRouter = require('./usuariosRouter');
const auth = require ('../middlewares/auth');

const auth = require('../middlewares/auth');
const authRouter = require('./authRouter');
const usuariosRouter = require('./usuariosRouter');

function routerApi(app) {
  const router = express.Router();
  const authRouter = require('./authRouter');
  app.use('/api/v1', router); // ruta principal
  
  router.use('/categorias',categoriasRouter);
  router.use('/libros', librosRouter);

  router.use('/auth', authRouter); // registro y login

  router.use(auth);
  // aquí van las rutas
  // router.use('/auth', authRouter);
  router.use('/usuarios', usuariosRouter);
}

module.exports = routerApi;