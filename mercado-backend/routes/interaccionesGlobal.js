const express = require('express');
const router = express.Router();
const {
  toggleInteraccion,
  obtenerInteraccionesPublicacion,
  verificarInteraccionUsuario,
  obtenerUsuariosPorTipoInteraccion
} = require('../controllers/interaccionesGlobalController');
const verificarToken = require('../middleware/verificarToken');

// Alternar interacción (me interesa, comentario, compartir)
router.post('/', verificarToken, toggleInteraccion);

// Obtener contadores de interacciones para una publicación
router.get('/publicacion/:publicacionId', obtenerInteraccionesPublicacion);

// Verificar si usuario tiene una interacción específica
router.get('/publicacion/:publicacionId/usuario/:usuarioId', verificarInteraccionUsuario);

// Obtener usuarios por tipo de interacción (para negocios)
router.get('/publicacion/:publicacionId/tipo/:tipo', verificarToken, obtenerUsuariosPorTipoInteraccion);

module.exports = router;
