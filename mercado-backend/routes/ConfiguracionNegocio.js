const express = require('express');
const router = express.Router();
const pool = require('../db/database'); // conexión PostgreSQL
const verificarToken = require('../middleware/verificarToken');

router.get('/configuracion', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows } = await pool.query(
      `SELECT nombrenegocio, tiponegocio, descripcion, telefono, email, direccion, provincia, municipio,
              plan, fecha_activacion, fecha_expiracion,
              mostrarperfil, permitir_mensajes, activar_geolocalizacion, permitir_seguimiento, mostrarhorario,
              modulo_empleados, visibilidad_empleo, recibir_solicitudes, limite_empleados,
              recibir_notificaciones, mostrarenresultados, mensajes_directos, seguimiento_usuarios, alertas_publicaciones
        FROM usuarios
        WHERE id = $1 AND tipo = 'negocio'`,
      [negocioid]
    );

    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Cuenta de negocio no encontrada' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener configuración del negocio:', error);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
});

router.post('/configuracion', verificarToken, async (req, res) => {
    const negocioid = req.usuario.id;
  
    const {
      nombrenegocio,
      tiponegocio,
      descripcion,
      telefono,
      email,
      direccion,
      provincia,
      municipio,
      plan,
      mostrarperfil,
      permitir_mensajes,
      activar_geolocalizacion,
      permitir_seguimiento,
      mostrarhorario,
      recibir_notificaciones,
      mostrarenresultados,
      mensajes_directos,
      seguimiento_usuarios,
      alertas_publicaciones,
      modulo_empleados,
      visibilidad_empleo,
      recibir_solicitudes,
      limite_empleados
    } = req.body;
  
    try {
      await pool.query(
        `UPDATE usuarios SET
          nombrenegocio = $1,
          tiponegocio = $2,
          descripcion = $3,
          telefono = $4,
          email = $5,
          direccion = $6,
          provincia = $7,
          municipio = $8,
          plan = $9,
          mostrarperfil = $10,
          permitir_mensajes = $11,
          activar_geolocalizacion = $12,
          permitir_seguimiento = $13,
          mostrarhorario = $14,
          recibir_notificaciones = $15,
          mostrarenresultados = $16,
          mensajes_directos = $17,
          seguimiento_usuarios = $18,
          alertas_publicaciones = $19,
          modulo_empleados = $20,
          visibilidad_empleo = $21,
          recibir_solicitudes = $22,
          limite_empleados = $23
        WHERE id = $24 AND tipo = 'negocio'`,
        [
          nombrenegocio,
          tiponegocio,
          descripcion,
          telefono,
          email,
          direccion,
          provincia,
          municipio,
          plan,
          mostrarperfil,
          permitir_mensajes,
          activar_geolocalizacion,
          permitir_seguimiento,
          mostrarhorario,
          recibir_notificaciones,
          mostrarenresultados,
          mensajes_directos,
          seguimiento_usuarios,
          alertas_publicaciones,
          modulo_empleados,
          visibilidad_empleo,
          recibir_solicitudes,
          limite_empleados,
          negocioid
        ]
      );
  
      res.json({ mensaje: 'Configuración actualizada con éxito' });
    } catch (error) {
      console.error('Error al guardar configuración:', error);
      res.status(500).json({ mensaje: 'Error al actualizar la configuración' });
    }
  });
  
  const bcrypt = require('bcrypt');

  router.post('/cambiar-contrasena', verificarToken, async (req, res) => {
    const negocioid = req.usuario.id;
    const { nuevaContrasena, confirmarContrasena } = req.body;
  
    if (!nuevaContrasena || nuevaContrasena.length < 6) {
      return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 6 caracteres.' });
    }
  
    if (nuevaContrasena !== confirmarContrasena) {
      return res.status(400).json({ mensaje: 'Las contraseñas no coinciden.' });
    }
  
    try {
      const hashedPassword = await bcrypt.hash(nuevaContrasena, 10);
  
      await pool.query(
        `UPDATE usuarios SET contraseña = $1 WHERE id = $2 AND tipo = 'negocio'`,
        [hashedPassword, negocioid]
      );
  
      res.json({ mensaje: 'Contraseña actualizada correctamente.' });
    } catch (error) {
      console.error('Error al cambiar contraseña:', error);
      res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
  });
    

module.exports = router;
