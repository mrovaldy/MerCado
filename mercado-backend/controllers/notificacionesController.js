const pool = require('../db/database');

// 🔹 Obtener todas las notificaciones
exports.obtenerNotificaciones = async (req, res) => {
  const usuarioId = req.usuario.id;
  try {
    const { rows } = await pool.query(
      `SELECT * FROM notificaciones
       WHERE usuario_id = $1
       ORDER BY fecha DESC`,
      [usuarioId]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener notificaciones:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// 🔹 Contar no leídas
exports.contarNoLeidas = async (req, res) => {
  const usuarioId = req.usuario.id;
  try {
    const { rows } = await pool.query(
      `SELECT COUNT(*) FROM notificaciones
       WHERE usuario_id = $1 AND leido = FALSE`,
      [usuarioId]
    );
    res.json({ nuevas: parseInt(rows[0].count) });
  } catch (error) {
    console.error('Error al contar notificaciones:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// 🔹 Marcar todas como leídas
exports.marcarComoLeidas = async (req, res) => {
  const usuarioId = req.usuario.id;
  try {
    await pool.query(
      `UPDATE notificaciones
       SET leido = TRUE
       WHERE usuario_id = $1`,
      [usuarioId]
    );
    res.json({ mensaje: 'Notificaciones marcadas como leídas' });
  } catch (error) {
    console.error('Error al marcar como leídas:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// 🔹 Crear nueva notificación
exports.crearNotificacion = async (req, res) => {
  const io = req.app.get('io'); // acceso a socket.io
  const { usuario_id, tipo, mensaje, referencia_id } = req.body;

  if (!usuario_id || !tipo || !mensaje) {
    return res.status(400).json({ error: 'Faltan datos obligatorios' });
  }

  try {
    await pool.query(
      `INSERT INTO notificaciones (usuario_id, tipo, mensaje, referencia_id)
       VALUES ($1, $2, $3, $4)`,
      [usuario_id, tipo, mensaje, referencia_id || null]
    );

    // Emitir actualización al usuario correspondiente
    io.to(usuario_id.toString()).emit('contador_notificaciones_actualizado');

    res.status(201).json({ mensaje: 'Notificación creada' });
  } catch (error) {
    console.error('Error al crear notificación:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
