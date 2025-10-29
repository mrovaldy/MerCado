const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/verificarToken');
const {
  registrarRepartidor,
  crearOrdenDomicilio,
  obtenerOrdenesPorNegocio,
  asignarRepartidor,
  obtenerOrdenesDeRepartidor,
  actualizarEstadoOrden,
  obtenerRepartidorPerfil, // <-- Importado el nombre correcto desde el controlador
  actualizarEstadoRepartidor,
  actualizarDatosRepartidor,
  obtenerEstadisticasRepartidor,
  obtenerRepartidoresActivos
} = require('../controllers/domiciliosController');

// 🔹 Registro y gestión de repartidor
router.post('/registrar-repartidor', requireAuth, registrarRepartidor); // Con requireAuth y sin duplicar
router.get('/perfil-repartidor', requireAuth, obtenerRepartidorPerfil); // Usa el nombre correcto del controlador
router.patch('/estado-repartidor', requireAuth, actualizarEstadoRepartidor);
router.patch('/actualizar-datos-repartidor', requireAuth, actualizarDatosRepartidor);
router.get('/estadisticas-repartidor', requireAuth, obtenerEstadisticasRepartidor);
router.get('/repartidores-activos', requireAuth, obtenerRepartidoresActivos);


// 🔹 Gestión de órdenes de domicilio
router.post('/crear', requireAuth, crearOrdenDomicilio); // Agregado requireAuth
router.get('/negocio/:negocioId', requireAuth, obtenerOrdenesPorNegocio);
router.patch('/asignar-repartidor/:ordenId', requireAuth, asignarRepartidor);
router.get('/repartidor/:repartidorId', requireAuth, obtenerOrdenesDeRepartidor);
router.patch('/actualizar-estado/:ordenId', requireAuth, actualizarEstadoOrden);

module.exports = router;