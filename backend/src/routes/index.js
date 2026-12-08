const express = require('express');

function routerApi(app) {
  const router = express.Router();
  app.use('/api/v1', router); // ruta principal

  router.use('/auth', authRouter); // registro y login

  router.use(auth);
  // aquí van las rutas
  // router.use('/auth', authRouter);
  router.use('/usuarios', usuariosRouter);
}

module.exports = routerApi;