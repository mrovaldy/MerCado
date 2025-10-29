const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const pool = require('../db/database'); // conexión PostgreSQL
require('dotenv').config();

// REGISTRO de usuario o cuenta comercial
exports.registroCompleto = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const {
    email,
    contraseña,
    tipo, // 'cuenta_basica' o 'cuenta_comercial'
    nombre,
    telefono,
    provincia,
    municipio,
    direccion,
    nombreNegocio,
    tipoNegocio,
    descripcion,
    planDeseado // solo enviado si es cuenta_basica
  } = req.body;

  try {
    // Verificar si ya existe un usuario con ese email
    const existe = await pool.query('SELECT id FROM usuarios WHERE email = $1', [email]);
    if (existe.rows.length > 0) {
      return res.status(400).json({ mensaje: 'El correo ya está registrado.' });
    }

    // Hashear contraseña
    const hash = await bcrypt.hash(contraseña, 10);

    // Asignar plan y estado de cuenta
    let plan = 'free';
    let estado_cuenta = 'activa';
    const fecha_activacion = new Date();
    let fecha_expiracion = null;

    if (tipo === 'cuenta_comercial') {
      plan = 'trial';
      fecha_expiracion = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 días
    } else if (tipo === 'cuenta_basica' && planDeseado === 'premium') {
      plan = 'premium';
      estado_cuenta = 'pendiente_pago';
    }

    const result = await pool.query(
      `INSERT INTO usuarios (
        email, contraseña, tipo, nombre, telefono,
        provincia, municipio, direccion, nombrenegocio,
        tiponegocio, descripcion, plan, estado_cuenta,
        fecha_activacion, fecha_expiracion
      ) VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9,
        $10, $11, $12, $13,
        $14, $15
      ) RETURNING id`,
      [
        email, hash, tipo, nombre, telefono,
        provincia, municipio, direccion, nombreNegocio,
        tipoNegocio, descripcion, plan, estado_cuenta,
        fecha_activacion, fecha_expiracion
      ]
    );

    return res.status(201).json({
      mensaje: 'Cuenta registrada correctamente.',
      userId: result.rows[0].id,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al registrar la cuenta.' });
  }
};

// INICIO DE SESIÓN
exports.iniciarSesion = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { identificador, contraseña } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [identificador]
    );

    const usuario = result.rows[0];

    if (!usuario) {
      return res.status(400).json({ mensaje: 'Correo no registrado.' });
    }

    const coincide = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Contraseña incorrecta.' });
    }

    const token = jwt.sign(
      { id: usuario.id, tipo: usuario.tipo, plan: usuario.plan },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      mensaje: 'Inicio de sesión exitoso.',
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        tipo: usuario.tipo,
        telefono: usuario.telefono,
        provincia: usuario.provincia,
        municipio: usuario.municipio,
        direccion: usuario.direccion,
        nombrenegocio: usuario.nombrenegocio,
        tiponegocio: usuario.tiponegocio,
        descripcion: usuario.descripcion,
        plan: usuario.plan,
        estado_cuenta: usuario.estado_cuenta
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error interno del servidor.' });
  }
};
