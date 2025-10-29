const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/verificarToken');
const perfilController = require('../controllers/perfilController');

router.get('/mi-perfil', verificarToken, perfilController.obtenerMiPerfil);
router.post('/seguir', verificarToken, perfilController.seguirCuenta);
router.post('/cliente', verificarToken, perfilController.declararseCliente);
router.delete('/seguir/:seguidoId', verificarToken, perfilController.dejarDeSeguir);
router.delete('/cliente/:negocioid', verificarToken, perfilController.cancelarCliente);
router.get('/cuentas-seguidas', verificarToken, perfilController.obtenerCuentasSeguidas);
router.get('/mis-proveedores', verificarToken, perfilController.obtenerProveedores);
router.get('/:identificador', verificarToken, perfilController.obtenerPerfil);
router.get('/por-nombre/:nombre', perfilController.obtenerCuentaPorNombre);


module.exports = router;
