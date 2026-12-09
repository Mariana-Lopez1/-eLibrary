const express = require('express');

const router = express.Router();
const controller = require('../controllers/prestamosController');
const validate = require('../middlewares/validate');
const { createPrestamoSchema, updatePrestamoSchema } = require('../schemas/prestamosSchema');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validate(createPrestamoSchema), controller.create);
router.patch('/:id/devolver', controller.devolver);
router.patch('/:id', validate(updatePrestamoSchema), controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
