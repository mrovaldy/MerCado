const express = require('express');
const router = express.Router();
const pool = require('../db/database');
const verificarToken = require('../middleware/verificarToken');

// POST - Guardar término pendiente
router.post('/', verificarToken, async (req, res) => {
  const usuarioId = req.usuario.id;
  const { termino } = req.body;

  if (!termino || termino.length < 3) {
    return res.status(400).json({ error: 'El término es demasiado corto o inválido' });
  }

  try {
    await pool.query(
      `INSERT INTO productos_pendientes (usuario_id, termino_busqueda)
       VALUES ($1, $2)`,
      [usuarioId, termino.trim()]
    );

    res.status(200).json({ mensaje: 'Guardado correctamente. Te notificaremos cuando esté disponible.' });
  } catch (error) {
    console.error('Error al guardar producto pendiente:', error);
    res.status(500).json({ error: 'Error al guardar' });
  }
});

// GET - Obtener todos los productos pendientes del usuario
router.get('/', verificarToken, async (req, res) => {
  const usuarioId = req.usuario.id;

  try {
    const { rows } = await pool.query(
      `SELECT * FROM productos_pendientes
       WHERE usuario_id = $1
       ORDER BY fecha_creacion DESC`,
      [usuarioId]
    );

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener productos pendientes:', error);
    res.status(500).json({ error: 'Error al cargar' });
  }
});

// DELETE - Eliminar un término guardado
router.delete('/:id', verificarToken, async (req, res) => {
  const usuarioId = req.usuario.id;
  const { id } = req.params;

  try {
    await pool.query(
      `DELETE FROM productos_pendientes
       WHERE id = $1 AND usuario_id = $2`,
      [id, usuarioId]
    );

    res.json({ mensaje: 'Producto pendiente eliminado' });
  } catch (error) {
    console.error('Error al eliminar:', error);
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;
