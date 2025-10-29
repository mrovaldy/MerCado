const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/verificarToken');
const {  registrarConductor,
  crearViaje,
  obtenerViajesDelConductor,
  actualizarEstadoViaje
} = require('../controllers/transportesController');


router.post('/registrar-conductor', requireAuth, registrarConductor);
// 🔹 Crear nuevo viaje (usuario solicita transporte)
router.post('/crear', requireAuth, crearViaje);

// 🔹 Ver viajes asignados al conductor
router.get('/conductor/:conductorId', requireAuth, obtenerViajesDelConductor);

// 🔹 Cambiar estado del viaje
router.patch('/estado/:viajeId', requireAuth, actualizarEstadoViaje);

module.exports = router;
