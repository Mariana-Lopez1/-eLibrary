const express = require('express');

const router = express.Router();
const controller = require('../controllers/usuarioController');
const validate = require('../middlewares/validate');
const { createUsuarioSchema, updateUsuarioSchema } = require('../schemas/usuariosSchema');

//parametros Query /products?maxPrice=1000                  
router.get('/', controller.getAll);

//parametros RUTA: /products/2
router.get('/:id', controller.getById);

//CREAMOS PRODUCTOS 
router.post('/', validate(createUsuarioSchema), controller.create);

//ACTUALIZAMOS PRODUCTOS
router.patch('/:id', validate(updateUsuarioSchema), controller.update);

//BORRAR UN PRODUCTO
router.delete('/:id', controller.remove);

module.exports = router;