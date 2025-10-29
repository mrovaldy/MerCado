const pool = require('../db/database');

// Obtener conversaciones activas
exports.obtenerConversaciones = async (req, res) => {
  const usuarioId = req.usuario.id;

  try {
    const { rows } = await pool.query(
      `
      SELECT 
        c.id,
        u.id AS usuario_id,
        u.nombre,
        u.nombrenegocio,
        u.tipo,
        m.contenido,
        m.creado_en,
        m.leido,
        (
        SELECT COUNT(*) FROM mensajes
          WHERE mensajes.conversacion_id = c.id
          AND mensajes.receptor_id = $1
          AND mensajes.leido = false
          AND mensajes.eliminado_receptor = false
          ) AS no_leidos
      FROM conversaciones c
      JOIN usuarios u 
        ON u.id = CASE 
          WHEN c.emisor_id = $1 THEN c.receptor_id 
          ELSE c.emisor_id 
        END
      LEFT JOIN LATERAL (
        SELECT * FROM mensajes 
        WHERE conversacion_id = c.id
        ORDER BY creado_en DESC
        LIMIT 1
      ) m ON true
      WHERE c.emisor_id = $1 OR c.receptor_id = $1
      ORDER BY m.creado_en DESC NULLS LAST
      `,
      [usuarioId]
    );

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener conversaciones:', error);
    res.status(500).json({ error: 'Error al obtener conversaciones' });
  }
};

// Obtener cantidad de mensajes no leídos
exports.obtenerNoLeidos = async (req, res) => {
    const usuarioId = req.usuario.id;
  
    try {
      const { rows } = await pool.query(
        `SELECT COUNT(*) AS total
         FROM mensajes
         WHERE receptor_id = $1 AND leido = false AND eliminado_receptor = false`,
        [usuarioId]
      );
  
      const total = parseInt(rows[0].total, 10);
      res.json({ total });
    } catch (error) {
      console.error('Error al obtener mensajes no leídos:', error);
      res.status(500).json({ error: 'Error al contar mensajes no leídos' });
    }
  };
  
// Obtener mensajes de una conversación
exports.obtenerMensajes = async (req, res) => {
  const usuarioId = req.usuario.id;
  const receptorId = parseInt(req.params.receptorId);

  try {
    const { rows } = await pool.query(
      `SELECT * FROM mensajes
       WHERE 
         ((emisor_id = $1 AND receptor_id = $2 AND eliminado_emisor = false)
         OR
         (emisor_id = $2 AND receptor_id = $1 AND eliminado_receptor = false))
       ORDER BY creado_en ASC`,
      [usuarioId, receptorId]
    );

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener mensajes:', error);
    res.status(500).json({ error: 'Error al obtener mensajes' });
  }
};

// Enviar mensaje
exports.enviarMensaje = async (req, res) => {
  const io = req.app.get('io');
  const emisorId = req.usuario.id;
  const { receptorId, contenido, tipo_contenido = 'texto' } = req.body;

  try {
    // Buscar conversación existente
    const result = await pool.query(
      `SELECT id FROM conversaciones 
       WHERE (emisor_id = $1 AND receptor_id = $2)
          OR (emisor_id = $2 AND receptor_id = $1)
       LIMIT 1`,
      [emisorId, receptorId]
    );

    let conversacionId;
    if (result.rows.length > 0) {
      conversacionId = result.rows[0].id;
    } else {
      const nueva = await pool.query(
        `INSERT INTO conversaciones (emisor_id, receptor_id)
         VALUES ($1, $2)
         RETURNING id`,
        [emisorId, receptorId]
      );
      conversacionId = nueva.rows[0].id;
    }

    // Insertar mensaje
    await pool.query(
      `INSERT INTO mensajes (emisor_id, receptor_id, contenido, tipo_contenido, conversacion_id)
       VALUES ($1, $2, $3, $4, $5)`,
      [emisorId, receptorId, contenido, tipo_contenido, conversacionId]
    );

    io.emit('nuevo_mensaje', {
      conversacionId,
      emisorId,
      receptorId,
      contenido,
      creado_en: new Date(), // opcional si ya viene
    });
    io.to(receptorId.toString()).emit('contador_mensajes_actualizado');    
    res.json({ mensaje: 'Mensaje enviado correctamente' });
  } catch (error) {
    console.error('Error al enviar mensaje:', error);
    res.status(500).json({ error: 'Error al enviar mensaje' });
  }
};




// Marcar como leído
exports.marcarComoLeido = async (req, res) => {
  const usuarioId = req.usuario.id;
  const receptorId = parseInt(req.params.receptorId);

  try {
    await pool.query(
      `UPDATE mensajes
       SET leido = true
       WHERE receptor_id = $1 AND emisor_id = $2`,
      [usuarioId, receptorId]
    );

    res.json({ mensaje: 'Mensajes marcados como leídos' });
  } catch (error) {
    console.error('Error al marcar como leído:', error);
    res.status(500).json({ error: 'Error al actualizar mensajes' });
  }
};

// Eliminar mensaje (modo oculto)
exports.eliminarMensaje = async (req, res) => {
  const usuarioId = req.usuario.id;
  const mensajeId = parseInt(req.params.id);

  try {
    const { rows } = await pool.query(
      `SELECT emisor_id, receptor_id FROM mensajes WHERE id = $1`,
      [mensajeId]
    );

    if (!rows.length) return res.status(404).json({ error: 'Mensaje no encontrado' });

    const mensaje = rows[0];

    if (mensaje.emisor_id === usuarioId) {
      await pool.query(
        `UPDATE mensajes SET eliminado_emisor = true WHERE id = $1`,
        [mensajeId]
      );
    } else if (mensaje.receptor_id === usuarioId) {
      await pool.query(
        `UPDATE mensajes SET eliminado_receptor = true WHERE id = $1`,
        [mensajeId]
      );
    } else {
      return res.status(403).json({ error: 'No autorizado' });
    }

    res.json({ mensaje: 'Mensaje eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar mensaje:', error);
    res.status(500).json({ error: 'Error al eliminar mensaje' });
  }
};

// Finalizar conversación
exports.finalizarConversacion = async (req, res) => {
  const usuarioId = req.usuario.id;
  const receptorId = parseInt(req.params.receptorId);

  try {
    await pool.query(
      `UPDATE mensajes
       SET eliminado_emisor = CASE WHEN emisor_id = $1 THEN true ELSE eliminado_emisor END,
           eliminado_receptor = CASE WHEN receptor_id = $1 THEN true ELSE eliminado_receptor END
       WHERE (emisor_id = $1 AND receptor_id = $2)
          OR (emisor_id = $2 AND receptor_id = $1)`,
      [usuarioId, receptorId]
    );

    res.json({ mensaje: 'Conversación finalizada correctamente' });
  } catch (error) {
    console.error('Error al finalizar conversación:', error);
    res.status(500).json({ error: 'Error al finalizar conversación' });
  }
};


exports.editarMensaje = async (req, res) => {
  const usuarioId = req.usuario.id;
  const mensajeId = parseInt(req.params.id);
  const { contenido } = req.body;

  try {
    // Verificar si el mensaje pertenece al usuario
    const { rows } = await pool.query(
      `SELECT emisor_id FROM mensajes WHERE id = $1`,
      [mensajeId]
    );

    if (!rows.length) return res.status(404).json({ error: 'Mensaje no encontrado' });
    if (rows[0].emisor_id !== usuarioId) return res.status(403).json({ error: 'No autorizado' });

    await pool.query(
      `UPDATE mensajes SET contenido = $1, editado = true WHERE id = $2`,
      [contenido, mensajeId]
    );
    res.json({ mensaje: 'Mensaje editado correctamente' });
  }
  catch (error) {
    console.error('Error al editar mensaje:', error);
    res.status(500).json({ error: 'Error al editar mensaje' });
  }
  };
