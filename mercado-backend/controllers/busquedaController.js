const pool = require('../db/database'); // conexión a PostgreSQL

const buscarTodo = async (req, res) => {
  const termino = req.query.q?.trim().toLowerCase() || '';
  const likeTerm = `%${termino}%`;

  const resultados = {
    cuentas: [],
    publicaciones: [],
    inventario: [],
  };

  try {
    // 🔹 Cuentas (usuarios y negocios)
    const cuentasRes = await pool.query(
      `SELECT id, nombre, nombrenegocio, provincia, municipio, direccion 
       FROM usuarios 
       WHERE LOWER(nombre) LIKE $1 OR LOWER(nombrenegocio) LIKE $2`,
      [likeTerm, likeTerm]
    );
    resultados.cuentas = cuentasRes.rows;

    // 🔹 Publicaciones con ítems
    const publicacionesRes = await pool.query(
      `SELECT p.id, p.tipopublicacion, p.es_promocion, p.es_anuncio,
              u.nombrenegocio, u.nombre AS nombreusuario, u.provincia, u.municipio, u.direccion
       FROM publicaciones p
       JOIN usuarios u ON p.negocioid = u.id
       WHERE EXISTS (
         SELECT 1 FROM items_publicacion i 
         WHERE i.publicacion_id = p.id 
         AND (LOWER(i.titulo) LIKE $1 OR LOWER(i.descripcion) LIKE $2)
       )`,
      [likeTerm, likeTerm]
    );

    const publicaciones = publicacionesRes.rows;
    const pubIds = publicaciones.map(p => p.id);

    let items = [];
    if (pubIds.length > 0) {
      const itemsRes = await pool.query(
        `SELECT * FROM items_publicacion WHERE publicacion_id = ANY($1)`,
        [pubIds]
      );
      items = itemsRes.rows;
    }

    resultados.publicaciones = publicaciones.map(pub => ({
      ...pub,
      items: items.filter(i => i.publicacion_id === pub.id)
    }));

    // 🔹 Inventario
    const inventarioRes = await pool.query(
      `SELECT i.*, u.nombrenegocio, u.provincia, u.municipio, u.direccion  
       FROM inventario i
       JOIN usuarios u ON i.negocioid = u.id
       WHERE LOWER(i.nombre) LIKE $1 OR LOWER(i.descripcion) LIKE $2 OR CAST(i.precio AS TEXT) LIKE $3`,
      [likeTerm, likeTerm, likeTerm]
    );
    resultados.inventario = inventarioRes.rows;

    res.json(resultados);
  } catch (error) {
    console.error('Error en búsqueda:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

module.exports = { buscarTodo };
