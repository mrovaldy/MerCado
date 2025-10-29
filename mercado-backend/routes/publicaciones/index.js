const express = require('express');
const router = express.Router();

// Importar los módulos de rutas individuales
const publicaciones = require('./publicaciones');
const promociones = require('./promociones');
const anuncios = require('./anuncios');

// Agrupar todas las rutas bajo /api/publicaciones/*
router.use('/', publicaciones);            // Ej: /api/publicaciones/
router.use('/promociones', promociones);   // Ej: /api/publicaciones/promociones
router.use('/anuncios', anuncios);         // Ej: /api/publicaciones/anuncios

module.exports = router;
