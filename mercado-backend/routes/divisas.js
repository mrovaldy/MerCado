const express = require('express');
const router = express.Router();
const db = require('../db/database');
const verificarToken = require('../middleware/verificarToken');

// Crear una nueva publicación de divisa
router.post('/', verificarToken, (req, res) => {
  const { tipo, moneda, tasa, cantidad, municipio, provincia } = req.body;
  const usuarioId = req.usuario.id;

  if (!tipo || !moneda || !tasa || !cantidad) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const sql = `
    INSERT INTO divisas (usuarioId, tipo, moneda, tasa, cantidad, municipio, provincia)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(sql, [usuarioId, tipo, moneda, tasa, cantidad, municipio, provincia], function (err) {
    if (err) {
      console.error('Error al guardar publicación de divisa:', err.message);
      return res.status(500).json({ error: 'Error al guardar la publicación' });
    }

    res.status(201).json({ mensaje: 'Publicación registrada', id: this.lastID });
  });
});

// Obtener todas las publicaciones de divisas
router.get('/', verificarToken, async (req, res) => {
  try {
    const resultados = await db.all(`
      SELECT 
        divisas.*,
        usuarios.nombre AS nombreCuenta,
        usuarios.municipio,
        usuarios.provincia,
        usuarios.contacto
      FROM divisas
      JOIN usuarios ON divisas.usuarioId = usuarios.id
    `);

    res.json(resultados);
  } catch (error) {
    console.error('Error al obtener divisas:', error);
    res.status(500).json({ mensaje: 'Error al obtener las ofertas de divisas' });
  }
});


// PUT /api/divisas/:id
router.put('/:id', verificarToken, (req, res) => {
    const { id } = req.params;
    const { tipo, moneda, tasa, cantidad, municipio, provincia } = req.body;
    const usuarioId = req.usuario.id;
  
    const sql = `
      UPDATE divisas
      SET tipo = ?, moneda = ?, tasa = ?, cantidad = ?, municipio = ?, provincia = ?
      WHERE id = ? AND usuarioId = ?
    `;
  
    db.run(sql, [tipo, moneda, tasa, cantidad, municipio, provincia, id, usuarioId], function (err) {
      if (err) {
        console.error('Error al editar publicación:', err.message);
        return res.status(500).json({ error: 'Error al editar publicación' });
      }
  
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Publicación no encontrada o no autorizada' });
      }
  
      res.json({ mensaje: 'Publicación actualizada correctamente' });
    });
  });

  // DELETE /api/divisas/:id
router.delete('/:id', verificarToken, (req, res) => {
    const { id } = req.params;
    const usuarioId = req.usuario.id;
  
    const sql = `
      DELETE FROM divisas
      WHERE id = ? AND usuarioId = ?
    `;
  
    db.run(sql, [id, usuarioId], function (err) {
      if (err) {
        console.error('Error al eliminar publicación:', err.message);
        return res.status(500).json({ error: 'Error al eliminar publicación' });
      }
  
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Publicación no encontrada o no autorizada' });
      }
  
      res.json({ mensaje: 'Publicación eliminada correctamente' });
    });
  });
  
module.exports = router;
