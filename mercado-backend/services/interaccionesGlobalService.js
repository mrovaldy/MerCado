const pool = require('../db/database');

class InteraccionesGlobalService {
  // Crear interacción
  static async crearInteraccion(publicacionId, tipo, usuarioId) {
    const query = `
      INSERT INTO interacciones_globales (publicacion_id, tipo, usuario_id, fecha)
      VALUES ($1, $2, $3, NOW())
      RETURNING *
    `;
    const { rows } = await pool.query(query, [publicacionId, tipo, usuarioId]);
    return rows[0];
  }

  // Eliminar interacción
  static async eliminarInteraccion(publicacionId, tipo, usuarioId) {
    const query = `
      DELETE FROM interacciones_globales
      WHERE publicacion_id = $1 AND tipo = $2 AND usuario_id = $3
      RETURNING *
    `;
    const { rows } = await pool.query(query, [publicacionId, tipo, usuarioId]);
    return rows[0];
  }

  // Verificar si existe interacción
  static async existeInteraccion(publicacionId, tipo, usuarioId) {
    const query = `
      SELECT EXISTS(
        SELECT 1 FROM interacciones_globales
        WHERE publicacion_id = $1 AND tipo = $2 AND usuario_id = $3
      ) AS existe
    `;
    const { rows } = await pool.query(query, [publicacionId, tipo, usuarioId]);
    return rows[0].existe;
  }

  // Contar interacciones por publicación
  static async contarInteracciones(publicacionId) {
    const query = `
      SELECT 
        COUNT(CASE WHEN tipo = 'interes' THEN 1 END) AS interes,
        COUNT(CASE WHEN tipo = 'comentario' THEN 1 END) AS comentario,
        COUNT(CASE WHEN tipo = 'compartido' THEN 1 END) AS compartido
      FROM interacciones_globales
      WHERE publicacion_id = $1
    `;
    const { rows } = await pool.query(query, [publicacionId]);
    return rows[0];
  }

  // Obtener usuarios por tipo de interacción
  static async obtenerUsuariosPorInteraccion(publicacionId, tipo) {
    const query = `
      SELECT u.id, u.nombre, u.email, u.foto_perfil
      FROM usuarios u
      JOIN interacciones_globales i ON u.id = i.usuario_id
      WHERE i.publicacion_id = $1 AND i.tipo = $2
    `;
    const { rows } = await pool.query(query, [publicacionId, tipo]);
    return rows;
  }
}

module.exports = InteraccionesGlobalService;