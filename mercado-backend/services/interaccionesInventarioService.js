const pool = require('../db/database');

// Marcar como "me interesa"
exports.marcarMeInteresa = async (usuario_id, item_id) => {
  const query = `
    INSERT INTO interacciones_inventario (usuario_id, item_id) 
    VALUES ($1, $2) 
    ON CONFLICT DO NOTHING
  `;
  await pool.query(query, [usuario_id, item_id]);
};

// Eliminar interacción
exports.eliminarInteraccion = async (usuario_id, item_id) => {
  const query = `
    DELETE FROM interacciones_inventario 
    WHERE usuario_id = $1 AND item_id = $2
  `;
  await pool.query(query, [usuario_id, item_id]);
};

// Verificar si el usuario ya marcó el item como "me interesa"
exports.verificarInteraccion = async (usuario_id, item_id) => {
  const query = `
    SELECT 1 
    FROM interacciones_inventario 
    WHERE usuario_id = $1 AND item_id = $2
  `;
  const result = await pool.query(query, [usuario_id, item_id]);
  return result.rowCount > 0;
};

// Obtener todos los ítems que el usuario ha marcado como "me interesa"
exports.obtenerMisInteracciones = async (usuario_id) => {
  console.log('🟡 [Service] Entrando a obtenerMisInteracciones con usuario_id:', usuario_id);
  const query = `
    SELECT 
      ii.item_id,
      i.nombre AS titulo,
      i.descripcion,
      i.precio,
      i.imagen,
      u.nombre AS nombreusuario,
      u.nombrenegocio
    FROM interacciones_inventario ii
    JOIN inventario i ON ii.item_id = i.id
    JOIN usuarios u ON i.negocioid = u.id
    WHERE ii.usuario_id = $1
  `;
  const result = await pool.query(query, [usuario_id]);
  return result.rows;
};


// Obtener todos los usuarios interesados en un ítem específico
exports.obtenerInteresadosPorItem = async (item_id) => {
  const query = `
    SELECT 
      u.id, 
      u.nombre, 
      u.nombrenegocio, 
      u.email
    FROM interacciones_inventario ii
    JOIN usuarios u ON ii.usuario_id = u.id
    WHERE ii.item_id = $1
  `;
  const result = await pool.query(query, [item_id]);
  return result.rows;
};
