const pool = require('../db/database');

const crearNotificacion = async ({ io = null, usuario_id, tipo, mensaje, referencia_id = null }) => {
  await pool.query(
    `INSERT INTO notificaciones (usuario_id, tipo, mensaje, referencia_id)
     VALUES ($1, $2, $3, $4)`,
    [usuario_id, tipo, mensaje, referencia_id]
  );

  if (io) {
    io.to(usuario_id.toString()).emit('contador_notificaciones_actualizado');
  }
};

module.exports = {
  crearNotificacion
};
