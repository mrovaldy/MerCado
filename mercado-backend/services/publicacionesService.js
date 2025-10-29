const pool = require('../db/database');

const insertarPublicacion = async (negocioId, tipopublicacion, es_promocion, es_anuncio) => {
  const res = await pool.query(
    `INSERT INTO publicaciones (negocioid, tipopublicacion, fecha, es_promocion, es_anuncio)
     VALUES ($1, $2, CURRENT_TIMESTAMP, $3, $4)
     RETURNING id`,
    [negocioId, tipopublicacion, es_promocion, es_anuncio]
  );
  return res.rows[0].id;
};

const insertarItemPublicacion = async (publicacionId, item, imagen) => {
  await pool.query(
    `INSERT INTO items_publicacion (publicacion_id, titulo, descripcion, precio, imagen)
     VALUES ($1, $2, $3, $4, $5)`,
    [publicacionId, item.titulo, item.descripcion, item.precio || null, imagen]
  );
};

const obtenerPublicacionesConItems = async () => {
  const publicaciones = await pool.query(`
    SELECT 
      p.id, 
      p.tipopublicacion, 
      p.fecha, 
      p.es_promocion, 
      p.es_anuncio,
      u.id as negocioid,
      u.nombrenegocio, 
      u.nombre as nombreusuario, 
      u.direccion, 
      u.provincia, 
      u.municipio
    FROM publicaciones p
    JOIN usuarios u ON p.negocioid = u.id
    ORDER BY p.fecha DESC
  `);

  const datos = [];

  for (const pub of publicaciones.rows) {
    const items = await pool.query(
      `SELECT id, titulo, descripcion, precio, imagen
       FROM items_publicacion
       WHERE publicacion_id = $1`,
      [pub.id]
    );

    datos.push({
      ...pub,
      items: items.rows
    });
  }

  return datos;
};

const obtenerPublicacionPorId = async (id) => {
  const resPub = await pool.query(`
    SELECT 
      p.id, 
      p.tipopublicacion, 
      p.fecha, 
      p.es_promocion, 
      p.es_anuncio,
      u.id as negocioid,
      u.nombrenegocio, 
      u.nombre as nombreusuario, 
      u.direccion, 
      u.provincia, 
      u.municipio
    FROM publicaciones p
    JOIN usuarios u ON p.negocioid = u.id
    WHERE p.id = $1
  `, [id]);

  if (resPub.rows.length === 0) return null;

  const pub = resPub.rows[0];

  const items = await pool.query(
    `SELECT id, titulo, descripcion, precio, imagen
     FROM items_publicacion
     WHERE publicacion_id = $1`,
    [id]
  );

  return {
    ...pub,
    items: items.rows
  };
};


const obtenerPublicacionesConItemsPorCuenta = async ({ cuentaId, page = 1, limit = 10 }) => {
  const offset = (page - 1) * limit;

  const publicaciones = await pool.query(`
    SELECT 
      p.id, 
      p.tipopublicacion, 
      p.fecha, 
      p.es_promocion, 
      p.es_anuncio,
      u.id as negocioid,
      u.nombrenegocio, 
      u.nombre as nombreusuario, 
      u.direccion, 
      u.provincia, 
      u.municipio,
      json_agg(i.*) as items
    FROM publicaciones p
    JOIN usuarios u ON p.negocioid = u.id
    LEFT JOIN items_publicacion i ON p.id = i.publicacion_id
    WHERE p.negocioid = $1 AND p.es_anuncio = false
    GROUP BY 
      p.id, u.id, u.nombrenegocio, u.nombre, u.direccion, u.provincia, u.municipio
    ORDER BY p.fecha DESC
    LIMIT $2 OFFSET $3
  `, [cuentaId, limit, offset]);

  return publicaciones.rows;
};



module.exports = {
  insertarPublicacion,
  insertarItemPublicacion,
  obtenerPublicacionesConItems,
  obtenerPublicacionesConItemsPorCuenta,
  obtenerPublicacionPorId
};
