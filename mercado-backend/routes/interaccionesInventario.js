const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const interaccionesInventarioController = require('../controllers/interaccionesInventarioController');

// Marcar como "me interesa"
router.post('/', verificarToken, interaccionesInventarioController.marcarMeInteresa);

// Eliminar interacción
router.delete('/', verificarToken, interaccionesInventarioController.eliminarInteraccion);

// Verificar si ya fue marcado
router.get('/verificar/:itemId', verificarToken, interaccionesInventarioController.verificarInteraccion);

// Obtener ítems marcados por el usuario autenticado
router.get('/mis-interacciones', verificarToken, interaccionesInventarioController.obtenerMisInteracciones);

// Obtener interesados en un ítem (para dueño del inventario)
router.get('/interesados/:itemId', verificarToken, interaccionesInventarioController.obtenerInteresadosPorItem);

module.exports = router;
