const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const mensajesController = require('../controllers/mensajesController');

// Obtener conversaciones del usuario autenticado
router.get('/conversaciones', verificarToken, mensajesController.obtenerConversaciones);

router.get('/no-leidos', verificarToken, mensajesController.obtenerNoLeidos);

// Obtener mensajes de una conversación con un receptor específico
router.get('/conversacion/:receptorId', verificarToken, mensajesController.obtenerMensajes);

// Enviar un nuevo mensaje
router.post('/', verificarToken, mensajesController.enviarMensaje);

// Marcar mensajes como leídos
router.put('/marcar-leido/:receptorId', verificarToken, mensajesController.marcarComoLeido);

// Eliminar mensaje (oculta para emisor o receptor)
router.delete('/:id', verificarToken, mensajesController.eliminarMensaje);

// Finalizar conversación (oculta todos los mensajes para un lado)
router.delete('/finalizar/:receptorId', verificarToken, mensajesController.finalizarConversacion);
router.put('/:id', verificarToken, mensajesController.editarMensaje);
module.exports = router;
