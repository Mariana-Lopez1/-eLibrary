const httpError = require('../utils/httpError');

function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const details = error.details.map((d) => d.message);
      return next(httpError(400, 'Datos inválidos', details));
    }
    next();
  };
}

module.exports = validate;