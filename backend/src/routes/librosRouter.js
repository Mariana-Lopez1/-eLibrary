const express = require('express');
const controller = require('../controllers/librosController');
const validate = require('../middlewares/validate');
const { createLibroSchema, updateLibroSchema } = require('../schemas/libroSchema');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validate(createLibroSchema), controller.create);
router.patch('/:id', validate(updateLibroSchema), controller.update);
router.delete('/:id', controller.remove);

module.exports = router;