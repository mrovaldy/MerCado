const pool = require('../db/database');

// POSTULARSE a una oferta
exports.postularse = async (req, res) => {
  const usuarioId = req.usuario.id;
  const ofertaId = req.params.ofertaId;
  const mensaje = req.body.mensaje || '';

  try {
    // Verificar si ya se postuló
    const existe = await pool.query(
      'SELECT * FROM solicitudes_empleo WHERE oferta_id = $1 AND usuario_id = $2',
      [ofertaId, usuarioId]
    );

    if (existe.rows.length > 0) {
      return res.status(400).json({ mensaje: 'Ya te has postulado a esta oferta' });
    }

    const { rows } = await pool.query(
      `INSERT INTO solicitudes_empleo (oferta_id, usuario_id, mensaje)
       VALUES ($1, $2, $3) RETURNING *`,
      [ofertaId, usuarioId, mensaje]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al postularse', error });
  }
};

// VER SOLICITUDES recibidas por el negocio
exports.obtenerSolicitudesRecibidas = async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT s.id, s.mensaje, s.fecha, u.nombre, u.email, o.titulo
      FROM solicitudes_empleo s
      JOIN usuarios u ON s.usuario_id = u.id
      JOIN ofertas_empleo o ON s.oferta_id = o.id
      WHERE o.negocio_id = $1
      ORDER BY s.fecha DESC
    `, [negocioid]);

    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener solicitudes', error });
  }
};

// VER SOLICITUDES por oferta específica
exports.obtenerPorOferta = async (req, res) => {
    const ofertaId = req.params.ofertaId;
    const negocioid = req.usuario.id;
  
    try {
      const { rows } = await pool.query(`
        SELECT s.id, s.mensaje, s.fecha, u.nombre, u.email
        FROM solicitudes_empleo s
        JOIN usuarios u ON s.usuario_id = u.id
        JOIN ofertas_empleo o ON s.oferta_id = o.id
        WHERE s.oferta_id = $1 AND o.negocio_id = $2
        ORDER BY s.fecha DESC
      `, [ofertaId, negocioid]);
  
      res.json(rows);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al obtener solicitudes para esta oferta', error });
    }
  };

  // ELIMINAR solicitud
exports.eliminarSolicitud = async (req, res) => {
    const solicitudId = req.params.id;
    const negocioid = req.usuario.id;
  
    try {
      // Verificar que la solicitud pertenezca a una oferta de este negocio
      const validacion = await pool.query(`
        SELECT s.id FROM solicitudes_empleo s
        JOIN ofertas_empleo o ON s.oferta_id = o.id
        WHERE s.id = $1 AND o.negocio_id = $2
      `, [solicitudId, negocioid]);
  
      if (validacion.rows.length === 0) {
        return res.status(403).json({ mensaje: 'No autorizado para eliminar esta solicitud' });
      }
  
      await pool.query('DELETE FROM solicitudes_empleo WHERE id = $1', [solicitudId]);
      res.json({ mensaje: 'Solicitud eliminada correctamente' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al eliminar solicitud', error });
    }
  };
  