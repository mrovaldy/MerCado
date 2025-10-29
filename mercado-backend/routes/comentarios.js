const express = require('express');
const router = express.Router();
const pool = require('../db/database'); // PostgreSQL

// 📌 Obtener comentarios por publicación
router.get('/:publicacionId', async (req, res) => {
  const { publicacionId } = req.params;

  try {
    const result = await pool.query(
      `SELECT c.texto, c.fecha, nombreNegocio 
       FROM comentarios c
       JOIN usuarios u ON c.usuarioId = u.id
       WHERE c.publicacionId = $1
       ORDER BY c.fecha DESC`,
      [publicacionId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('Error al obtener comentarios:', err.message);
    res.status(500).json({ error: 'Error al obtener comentarios' });
  }
});

// 📌 Agregar nuevo comentario
router.post('/', async (req, res) => {
  const { publicacionId, usuarioId, texto } = req.body;

  if (!publicacionId || !usuarioId || !texto) {
    return res.status(400).json({ error: 'Faltan datos obligatorios' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO comentarios (publicacionId, usuarioId, texto)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [publicacionId, usuarioId, texto]
    );

    res.status(201).json({ id: result.rows[0].id, mensaje: 'Comentario guardado correctamente' });
  } catch (err) {
    console.error('Error al guardar comentario:', err.message);
    res.status(500).json({ error: 'Error al guardar comentario' });
  }
});

module.exports = router;
