const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const controller = require('../controllers/empleadosController');

// GET - obtener empleados del negocio
router.get('/', verificarToken, controller.obtenerEmpleados);

// POST - registrar nuevo empleado
router.post('/', verificarToken, controller.agregarEmpleado);

// DELETE - eliminar empleado
router.delete('/:id', verificarToken, controller.eliminarEmpleado);

module.exports = router;
