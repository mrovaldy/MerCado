const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/verificarToken');
const {
  afiliarseARepartidor,
  obtenerMisAfiliaciones,
  obtenerAfiliadosDeRepartidor,
  eliminarAfiliacion
} = require('../controllers/afiliacionesController');

router.post('/afiliarse', requireAuth, afiliarseARepartidor);
router.get('/mis-afiliaciones', requireAuth, obtenerMisAfiliaciones);
router.get('/mis-afiliados', requireAuth, obtenerAfiliadosDeRepartidor);
router.delete('/eliminar/:repartidorId', requireAuth, eliminarAfiliacion);

module.exports = router;
