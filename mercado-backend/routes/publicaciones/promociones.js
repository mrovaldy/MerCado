// routes/publicaciones/promociones.js
const express = require('express');
const router = express.Router();
const multer = require('../../middleware/multer');
const verificarToken = require('../../middleware/verificarToken');
const {
  crearPromocion,
  obtenerPromociones,
  eliminarPromocion
} = require('../../controllers/publicaciones/promocionesController');

// 🔹 Crear nueva promoción con múltiples ítems
router.post('/', verificarToken, multer.any(), crearPromocion);

// 🔹 Obtener todas las promociones públicas o del negocio
router.get('/', obtenerPromociones);

// 🔹 Eliminar una promoción
router.delete('/:id', verificarToken, eliminarPromocion);

module.exports = router;
