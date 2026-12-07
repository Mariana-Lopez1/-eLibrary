const express = require('express');
const controller = require('../controllers/categoriasController');
const validate = require('../middlewares/validate');
const {
  createCategoriaSchema,
  updateCategoriaSchema,
} = require('../schemas/categoriaSchema');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validate(createCategoriaSchema), controller.create);
router.patch('/:id', validate(updateCategoriaSchema), controller.update);
router.delete('/:id', controller.remove);

module.exports = router;