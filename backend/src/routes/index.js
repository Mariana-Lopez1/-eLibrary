const express = require('express');

function routerApi(app) {
  const router = express.Router();
  app.use('/api/v1', router); // ruta principal

  // aquí se agregan las rutas, por ejemplo:
  // router.use('/auth', authRouter);
}

module.exports = routerApi;