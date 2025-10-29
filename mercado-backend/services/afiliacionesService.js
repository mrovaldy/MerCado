const pool = require('../db/database');

// Verifica si ya existe afiliación (usado por el controller)
const verificarAfiliacionExistente = async (usuario_id, repartidor_id) => {
  const resultado = await pool.query(
    'SELECT 1 FROM afiliaciones WHERE usuario_id = $1 AND repartidor_id = $2',
    [usuario_id, repartidor_id]
  );
  return resultado.rows.length > 0;
};

const crearAfiliacion = async (usuario_id, repartidor_id) => {
  const resultado = await pool.query(
    'INSERT INTO afiliaciones (usuario_id, repartidor_id) VALUES ($1, $2) RETURNING *',
    [usuario_id, repartidor_id]
  );
  return resultado.rows[0];
};

const listarAfiliacionesUsuario = async (usuarioId) => {
  const query = `
    SELECT 
      a.id AS afiliacion_id,
      a.fecha_afiliacion,
      r.id AS repartidor_id,
      r.transporte,
      r.cobertura,
      r.activo,
      r.entregas_exitosas,
      r.entregas_fallidas,
      r.calificacion_promedio,
      r.disponibilidad,
      r.comentarios,
      u.id AS usuario_id,
      u.nombre,
      u.nombrenegocio,
      u.tipo,
      u.provincia,
      u.municipio
    FROM afiliaciones a
    JOIN repartidores r ON a.repartidor_id = r.id
    JOIN usuarios u ON r.usuario_id = u.id
    WHERE a.usuario_id = $1
    ORDER BY a.fecha_afiliacion DESC
  `;
  const { rows } = await pool.query(query, [usuarioId]);
  return rows;
};

const listarAfiliadosDelRepartidor = async (repartidor_id) => {
  const resultado = await pool.query(
    `SELECT a.*, u.nombre, u.id AS usuario_id
     FROM afiliaciones a
     JOIN usuarios u ON a.usuario_id = u.id
     WHERE a.repartidor_id = $1`,
    [repartidor_id]
  );
  return resultado.rows;
};

const borrarAfiliacion = async (usuario_id, repartidor_id) => {
  await pool.query(
    'DELETE FROM afiliaciones WHERE usuario_id = $1 AND repartidor_id = $2',
    [usuario_id, repartidor_id]
  );
};

module.exports = {
  crearAfiliacion,
  verificarAfiliacionExistente,
  listarAfiliacionesUsuario,
  listarAfiliadosDelRepartidor,
  borrarAfiliacion
};
