const express = require('express');

const router = express.Router();
const controller = require('../controllers/usuarioController');
const validate = require('../middlewares/validate');
const { createUsuarioSchema, updateUsuarioSchema } = require('../schemas/usuariosSchema');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validate(createUsuarioSchema), controller.create);
router.patch('/:id', validate(updateUsuarioSchema), controller.update);
router.delete('/:id', controller.remove);

module.exports = router;