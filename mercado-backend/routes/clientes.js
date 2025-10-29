const express = require('express');
const router = express.Router();
const pool = require('../db/database');
const verificarToken = require('../middleware/verificarToken');

// 🔹 Obtener resumen visual
router.get('/resumen', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows: clientes } = await pool.query(
      'SELECT COUNT(*) FROM clientes_comerciales WHERE negocio_id = $1',
      [negocioid]
    );

    const { rows: seguidores } = await pool.query(
      'SELECT COUNT(*) FROM seguimientos WHERE seguido_id = $1',
      [negocioid]
    );

    const { rows: nuevos } = await pool.query(
      `SELECT COUNT(*) FROM clientes_comerciales 
       WHERE negocio_id = $1 AND fecha > NOW() - INTERVAL '7 days'`,
      [negocioid]
    );

    res.json({
      totalClientes: parseInt(clientes[0].count),
      totalSeguidores: parseInt(seguidores[0].count),
      nuevosClientesSemana: parseInt(nuevos[0].count),
    });
  } catch (error) {
    console.error('Error al obtener resumen:', error);
    res.status(500).json({ mensaje: 'Error del servidor' });
  }
});

// 🔹 Crear o actualizar gestión de un cliente
router.post('/gestionar', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;
  const { clienteId, etiqueta, notas } = req.body;

  try {
    await pool.query(`
      INSERT INTO gestion_clientes (negocio_id, cliente_id, etiqueta, notas)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (negocio_id, cliente_id)
      DO UPDATE SET etiqueta = $3, notas = $4
    `, [negocioid, clienteId, etiqueta, notas]);

    res.json({ mensaje: 'Cliente actualizado correctamente' });
  } catch (error) {
    console.error('Error al gestionar cliente:', error);
    res.status(500).json({ mensaje: 'Error al actualizar cliente' });
  }
});

// 🔹 Obtener lista de clientes gestionados
router.get('/mis-clientes', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT u.id AS cliente_id, u.nombre, u.email, g.etiqueta, g.notas
      FROM gestion_clientes g
      JOIN usuarios u ON g.cliente_id = u.id
      WHERE g.negocio_id = $1
    `, [negocioid]);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener clientes:', error);
    res.status(500).json({ mensaje: 'Error al cargar los clientes' });
  }
});

// 🔹 Obtener seguidores
router.get('/seguidores', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT u.id, u.nombre, u.email
      FROM seguimientos s
      JOIN usuarios u ON s.seguidor_id = u.id
      WHERE s.seguido_id = $1
    `, [negocioid]);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener seguidores:', error);
    res.status(500).json({ mensaje: 'Error al cargar los seguidores' });
  }
});

// 🔹 Obtener cuentas que sigue el usuario actual
router.get('/cuentas-seguidas', verificarToken, async (req, res) => {
  const usuarioId = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT u.id, u.nombre, u.tipo
      FROM seguimientos s
      JOIN usuarios u ON s.seguido_id = u.id
      WHERE s.seguidor_id = $1
    `, [usuarioId]);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener cuentas seguidas:', error);
    res.status(500).json({ mensaje: 'Error al cargar las cuentas seguidas' });
  }
});

// 🔹 Obtener proveedores del usuario actual
router.get('/mis-proveedores', verificarToken, async (req, res) => {
  const usuarioId = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT u.id, u.nombrenegocio, u.provincia, u.municipio
      FROM clientes_comerciales c
      JOIN usuarios u ON c.negocio_id = u.id
      WHERE c.cliente_id = $1
    `, [usuarioId]);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener proveedores:', error);
    res.status(500).json({ mensaje: 'Error al cargar los proveedores' });
  }
});

module.exports = router;
