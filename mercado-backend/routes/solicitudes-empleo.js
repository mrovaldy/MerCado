const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const controller = require('../controllers/solicitudesEmpleoController');

// Postularse a una oferta
router.post('/:ofertaId', verificarToken, controller.postularse);

// Ver todas las solicitudes recibidas por el negocio
router.get('/recibidas', verificarToken, controller.obtenerSolicitudesRecibidas);

// ✅ Ver solicitudes por oferta específica
router.get('/por-oferta/:ofertaId', verificarToken, controller.eliminarSolicitud);

router.delete('/:id', verificarToken, controller.postularse);
module.exports = router;
