const express = require('express');
const router = express.Router();
const {
  crearPublicacion,
  obtenerFeedPublico,
  vistaPublicacion,
  obtenerPublicacionesPorCuenta
} = require('../../controllers/publicaciones/publicacionesController');
const uploadPublicaciones = require('../../middleware/multerPublicaciones');
const verificarToken = require('../../middleware/verificarToken');

router.post('/', verificarToken, uploadPublicaciones.any(), crearPublicacion);
router.get('/feed/publico', obtenerFeedPublico);
router.get('/:id', vistaPublicacion);
router.get('/por-cuenta/:cuentaId', obtenerPublicacionesPorCuenta);

module.exports = router;
