// routes/publicaciones/anuncios.js
const express = require('express');
const router = express.Router();
const multer = require('../../middleware/multer');
const verificarToken = require('../../middleware/verificarToken');
const {
  crearAnuncio,
  obtenerAnuncios,
  eliminarAnuncio
} = require('../../controllers/publicaciones/anunciosController');

// 🔹 Crear nuevo anuncio con ítems
router.post('/', verificarToken, multer.any(), crearAnuncio);

// 🔹 Obtener anuncios públicos
router.get('/', obtenerAnuncios);

// 🔹 Eliminar un anuncio
router.delete('/:id', verificarToken, eliminarAnuncio);

module.exports = router;
