const pool = require('../db/database');

const crearInteres = async (item_id, usuario_id) => {
  await pool.query(
    `INSERT INTO intereses (item_id, usuario_id, fecha)
     VALUES ($1, $2, CURRENT_TIMESTAMP)
     ON CONFLICT (item_id, usuario_id) DO NOTHING`,
    [item_id, usuario_id]
  );
};

const eliminarInteres = async (item_id, usuario_id) => {
  await pool.query(
    `DELETE FROM intereses
     WHERE item_id = $1 AND usuario_id = $2`,
    [item_id, usuario_id]
  );
};

const yaInteresado = async (item_id, usuario_id) => {
  const res = await pool.query(
    `SELECT 1 FROM intereses WHERE item_id = $1 AND usuario_id = $2 LIMIT 1`,
    [item_id, usuario_id]
  );
  return res.rowCount > 0;
};

const interesesDelUsuario = async (usuario_id) => {
  const res = await pool.query(`
    SELECT 
      i.item_id,
      p.id as publicacion_id,
      p.tipopublicacion,
      p.es_promocion,
      p.es_anuncio,
      ip.titulo,
      ip.descripcion,
      ip.precio,
      ip.imagen,
      u.nombrenegocio,
      u.nombre AS nombreusuario
    FROM intereses i
    JOIN items_publicacion ip ON i.item_id = ip.id
    JOIN publicaciones p ON ip.publicacion_id = p.id
    JOIN usuarios u ON p.negocioid = u.id
    WHERE i.usuario_id = $1
    ORDER BY i.fecha DESC
  `, [usuario_id]);

  return res.rows;
};

const usuariosInteresadosEnItem = async (item_id) => {
  const res = await pool.query(`
    SELECT u.id, u.nombre, u.nombrenegocio, u.tipo, u.avatar
    FROM intereses i
    JOIN usuarios u ON i.usuario_id = u.id
    WHERE i.item_id = $1
  `, [item_id]);

  return res.rows;
};

module.exports = {
  crearInteres,
  eliminarInteres,
  yaInteresado,
  interesesDelUsuario,
  usuariosInteresadosEnItem
};
