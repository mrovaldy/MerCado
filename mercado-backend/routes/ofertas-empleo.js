const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const controller = require('../controllers/ofertasEmpleoController');

// Crear nueva oferta
router.post('/', verificarToken, controller.crearOferta);

// Obtener ofertas del negocio actual
router.get('/mis-ofertas', verificarToken, controller.obtenerMisOfertas);

// Obtener todas las ofertas públicas
router.get('/', controller.obtenerOfertasPublicas);

// Eliminar una oferta
router.delete('/:id', verificarToken, controller.eliminarOferta);

// Editar una oferta (opcional)
router.put('/:id', verificarToken, controller.editarOferta); // si quieres permitir edición

module.exports = router;
