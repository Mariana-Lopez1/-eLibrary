const httpError = require('../utils/httpError');

function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const message = error.details.map((d) => d.message).join(', ');
      return next(httpError(400, message));
    }

    next();
  };
}

module.exports = validate;