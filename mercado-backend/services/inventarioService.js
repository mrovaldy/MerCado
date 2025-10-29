const pool = require('../db/database');

exports.insertarProducto = async ({ negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, imagen }) => {
  const result = await pool.query(
    `INSERT INTO inventario (negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, imagen)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, imagen]
  );
  return result.rows[0].id;
};

exports.obtenerPorNegocio = async (negocioid) => {
  const result = await pool.query('SELECT * FROM inventario WHERE negocioid = $1', [negocioid]);
  return result.rows;
};


// Buscar usuario por nombreusuario o nombrenegocio
exports.buscarUsuarioPorIdentificador = async (identificador) => {
    const result = await pool.query(`
      SELECT * FROM usuarios
      WHERE id::text = $1
        OR LOWER(nombre) = LOWER($1)
        OR LOWER(nombrenegocio) = LOWER($1)
      LIMIT 1
    `, [identificador]);
    return result.rows[0];
  };
  
exports.obtenerInventarioPorUsuario = async (usuarioId, page = 1, limit = 10, q = '') => {
    const offset = (page - 1) * limit;
  
    const result = await pool.query(`
      SELECT 
        id, nombre, descripcion, categoria, cantidad, precio, unidad, imagen
      FROM inventario
      WHERE negocioid = $1 AND nombre ILIKE $2
      ORDER BY id DESC
      LIMIT $3 OFFSET $4
    `, [usuarioId, `%${q}%`, limit, offset]);
  
    return result.rows;
  };
  
  
  
exports.eliminarProducto = async (id, negocioid) => {
  const result = await pool.query('DELETE FROM inventario WHERE id = $1 AND negocioid = $2', [id, negocioid]);
  return result.rowCount > 0;
};

exports.actualizarProducto = async ({ id, negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, imagen }) => {
  const campos = ['nombre', 'categoria', 'cantidad', 'precio', 'unidad', 'descripcion'];
  const valores = [nombre, categoria, cantidad, precio, unidad, descripcion];

  if (imagen) {
    campos.push('imagen');
    valores.push(imagen);
  }

  const sets = campos.map((campo, i) => `${campo} = $${i + 1}`).join(', ');
  valores.push(id, negocioid);

  const result = await pool.query(
    `UPDATE inventario SET ${sets} WHERE id = $${valores.length - 1} AND negocioid = $${valores.length}`,
    valores
  );

  return result.rowCount > 0;
};
