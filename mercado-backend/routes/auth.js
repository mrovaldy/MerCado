const verificarToken = require('../middleware/verificarToken');
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');

// Registro completo
router.post(
  '/registro-completo',
  [
    body('email')
      .isEmail()
      .withMessage('El correo es obligatorio y debe ser válido')
      .normalizeEmail(),

    body('contraseña')
      .isLength({ min: 6 }).withMessage('Debe tener al menos 6 caracteres')
      .matches(/[a-zA-Z]/).withMessage('Debe tener al menos una letra')
      .matches(/[^a-zA-Z0-9]/).withMessage('Debe tener al menos un símbolo'),

    body('tipo')
      .isIn(['cuenta_basica', 'cuenta_comercial'])
      .withMessage('Tipo de cuenta inválido'),

    body('planDeseado')
      .optional()
      .isIn(['free', 'premium'])
      .withMessage('Plan deseado inválido'),

    body('nombre').notEmpty().trim().escape(),
    body('telefono').optional().trim().escape(),
    body('nombrenegocio').optional().trim().escape(),
    body('tiponegocio').optional().trim().escape(),
    body('descripcion').optional().trim().escape(),
    body('direccion').optional().trim().escape(),
    body('provincia').notEmpty().trim().escape(),
    body('municipio').notEmpty().trim().escape()
  ],
  authController.registroCompleto
);

// Login (solo email y contraseña)
router.post(
  '/login',
  [
    body('identificador')
      .isEmail()
      .withMessage('Debes ingresar un correo electrónico válido'),
    body('contraseña')
      .notEmpty()
      .withMessage('La contraseña es obligatoria'),
  ],
  authController.iniciarSesion
);

// Ruta protegida de prueba
router.get('/protegida', verificarToken, (req, res) => {
  res.json({
    mensaje: 'Accediste a una ruta protegida correctamente.',
    usuario: req.usuario
  });
});

module.exports = router;
