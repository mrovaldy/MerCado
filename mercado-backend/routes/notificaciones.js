const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const notificacionesController = require('../controllers/notificacionesController');

// 🔸 Obtener todas
router.get('/', verificarToken, notificacionesController.obtenerNotificaciones);

// 🔸 Contar nuevas
router.get('/nuevas', verificarToken, notificacionesController.contarNoLeidas);

// 🔸 Marcar como leídas
router.put('/marcar-leidas', verificarToken, notificacionesController.marcarComoLeidas);

// 🔸 Crear (desde otras rutas o sistema)
router.post('/', notificacionesController.crearNotificacion);

module.exports = router;
