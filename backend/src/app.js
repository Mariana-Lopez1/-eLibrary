const express = require('express');
const cors = require('cors');

const routerApi = require('./routes');
const logger = require('./middlewares/logger');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ message: 'API eLibrary' });
});

routerApi(app);

app.use(notFound);
app.use(errorHandler); // siempre al final

module.exports = app;