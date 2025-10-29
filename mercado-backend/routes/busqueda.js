const express = require('express');
const router = express.Router();
const { buscarTodo } = require('../controllers/busquedaController');

router.get('/busqueda', buscarTodo);

module.exports = router;
