const express = require('express');
const router = express.Router();
const pool = require('../db/database'); // PostgreSQL
const verificarToken = require('../middleware/verificarToken');

// 📌 GET /api/caja/movimientos → Lista de movimientos
router.get('/', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const result = await pool.query(
      `SELECT * FROM movimientos
       WHERE negocioid = $1
       ORDER BY fecha DESC`,
      [negocioid]
    );

    res.json({ movimientos: result.rows });

  } catch (error) {
    console.error('❌ Error al obtener movimientos:', error.message);
    res.status(500).json({ error: 'Error al obtener movimientos' });
  }
});

// 📌 GET /api/caja/resumen → Ingresos, egresos y saldo
router.get('/resumen', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const result = await pool.query(
      `SELECT tipo, SUM(monto) as total
       FROM movimientos
       WHERE negocioid = $1
       GROUP BY tipo`,
      [negocioid]
    );

    let ingresos = 0;
    let egresos = 0;

    result.rows.forEach((row) => {
      if (row.tipo === 'ingreso') ingresos = parseFloat(row.total);
      if (row.tipo === 'egreso') egresos = parseFloat(row.total);
    });

    const saldo = ingresos - egresos;

    res.json({ ingresos, egresos, saldo });

  } catch (error) {
    console.error('❌ Error al obtener resumen:', error.message);
    res.status(500).json({ error: 'Error al obtener resumen' });
  }
});

// 📌 POST /api/caja/movimientos → Nuevo movimiento
router.post('/', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;
  const { descripcion, monto, tipo } = req.body;

  if (!descripcion || !monto || !tipo) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO movimientos (negocioid, descripcion, monto, tipo, fecha)
       VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
       RETURNING id`,
      [negocioid, descripcion, monto, tipo]
    );

    res.status(201).json({ id: result.rows[0].id });

  } catch (error) {
    console.error('❌ Error al guardar movimiento:', error.message);
    res.status(500).json({ error: 'Error al guardar movimiento' });
  }
});

// 📌 PUT /api/caja/:id → Editar movimiento
router.put('/:id', verificarToken, async (req, res) => {
  const { id } = req.params;
  const negocioid = req.usuario.id;
  const { descripcion, monto, tipo } = req.body;

  if (!descripcion || !monto || !tipo) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }

  try {
    const result = await pool.query(
      `UPDATE movimientos
       SET descripcion = $1, monto = $2, tipo = $3
       WHERE id = $4 AND negocioid = $5`,
      [descripcion, monto, tipo, id, negocioid]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Movimiento no encontrado' });
    }

    res.json({ mensaje: 'Movimiento actualizado correctamente' });

  } catch (error) {
    console.error('Error al actualizar movimiento:', error.message);
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

// 📌 DELETE /api/caja/:id → Eliminar movimiento
router.delete('/:id', verificarToken, async (req, res) => {
  const { id } = req.params;
  const negocioid = req.usuario.id;

  try {
    const result = await pool.query(
      `DELETE FROM movimientos
       WHERE id = $1 AND negocioid = $2`,
      [id, negocioid]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Movimiento no encontrado' });
    }

    res.json({ mensaje: 'Movimiento eliminado correctamente' });

  } catch (error) {
    console.error('Error al eliminar movimiento:', error.message);
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;
