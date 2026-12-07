function notFound(req, res) {
  res.status(404).json({
    message: `Ruta ${req.originalUrl} no encontrada`,
  });
}

function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message || 'Error interno del servidor';

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    status = 400;
    message = 'Datos o ID inválidos';
  } else if (err.code === 11000) {
    status = 409;
    message = 'Ya existe un registro duplicado';
  } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    status = 401;
    message = 'Token inválido o expirado';
  }

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };