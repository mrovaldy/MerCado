const express = require('express');
const router = express.Router();
const pool = require('../db/database');
const verificarToken = require('../middleware/verificarToken');

// Crear una campaña y registrar en historial
router.post('/', verificarToken, async (req, res) => {
  const negocioid = req.usuario.id;
  const { titulo, mensaje } = req.body;

  try {
    // Guardar la campaña
    await pool.query(`
      INSERT INTO campañas_clientes (negocio_id, titulo, mensaje)
      VALUES ($1, $2, $3)
    `, [negocioid, titulo, mensaje]);

    // Obtener clientes del negocio
    const { rows: clientes } = await pool.query(
      'SELECT cliente_id FROM clientes_comerciales WHERE negocio_id = $1',
      [negocioid]
    );

    // Registrar una notificación para cada cliente (opcional)
    for (let cliente of clientes) {
      await pool.query(`
        INSERT INTO notificaciones (usuario_id, tipo, referencia_id, mensaje)
        VALUES ($1, 'campaña', NULL, $2)
      `, [cliente.cliente_id, `Nueva campaña: ${titulo}`]);
    }

    res.json({ mensaje: 'Campaña enviada correctamente' });
  } catch (error) {
    console.error('Error al enviar campaña:', error);
    res.status(500).json({ mensaje: 'Error al procesar la campaña' });
  }
});

module.exports = router;
