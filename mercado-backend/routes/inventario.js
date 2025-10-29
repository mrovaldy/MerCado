const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const upload = require('../middleware/multer'); // multer configurado
const {
  crearProducto,
  obtenerInventario,
  obtenerInventarioPublico,
  eliminarProducto,
  editarProducto
} = require('../controllers/inventarioController');
const { body } = require('express-validator');

// Crear
router.post(
  '/crear',
  verificarToken,
  upload.single('imagen'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un número válido'),
    body('cantidad').optional().isInt({ min: 0 }).withMessage('Cantidad inválida')
  ],
  crearProducto
);

// Obtener inventario
router.get('/', verificarToken, obtenerInventario);
router.get('/por-cuenta/:id', obtenerInventarioPublico);
// Eliminar
router.delete('/:id', verificarToken, eliminarProducto);

// Editar
router.put(
  '/:id',
  verificarToken,
  upload.single('imagen'),
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('precio').isFloat({ min: 0 }).withMessage('Precio inválido'),
    body('cantidad').optional().isInt({ min: 0 }).withMessage('Cantidad inválida')
  ],
  editarProducto
);

module.exports = router;
