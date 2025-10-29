const express = require('express');
const router = express.Router();
const {
  marcarInteres,
  quitarInteres,
  verificarInteresUsuario,
  obtenerInteresesUsuario,
  obtenerUsuariosInteresados
} = require('../controllers/interaccionesController');
const verificarToken = require('../middleware/verificarToken');

// Marcar "Me interesa"
router.post('/', verificarToken, marcarInteres);

// Quitar "Me interesa"
router.delete('/', verificarToken, quitarInteres);

// Verificar si el usuario ya marcó interés en un ítem
router.get('/item/:itemId/usuario/:usuarioId', verificarInteresUsuario);

// Obtener todos los ítems que interesan al usuario
router.get('/usuario', verificarToken, obtenerInteresesUsuario);

// Obtener todos los usuarios interesados en un ítem (modo negocio)
router.get('/item/:itemId/interesados', verificarToken, obtenerUsuariosInteresados);

module.exports = router;
