const express = require('express');
const categoriasRouter = require('./categoriasRouter');
const librosRouter = require('./librosRouter');

function routerApi(app) {
  const router = express.Router();
  app.use('/api/v1', router); // ruta principal
  
  router.use('/categorias',categoriasRouter);
  router.use('/libros', librosRouter);

  // aquí se agregan las rutas, por ejemplo:
  // router.use('/auth', authRouter);
}

module.exports = routerApi;