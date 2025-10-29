// controllers/publicaciones/anunciosController.js
const pool = require('../../db/database');
const fs = require('fs');
const path = require('path');
const es_promocion = false; // Anuncios no son promociones
const es_anuncio = true; // Anuncios son anuncios

const crearAnuncio = async (req, res) => {
  const { tipopublicacion, presupuesto, duracion_dias } = req.body;
  const negocioId = req.usuario.id;

  let items = [];
  try {
    items = JSON.parse(req.body.items || '[]');
  } catch (err) {
    return res.status(400).json({ error: 'Formato de items inválido' });
  }

  if (!tipopublicacion || !presupuesto || !duracion_dias || items.length === 0) {
    return res.status(400).json({ error: 'Datos incompletos o inválidos' });
  }

  try {
    const resultado = await pool.query(
      `INSERT INTO publicaciones (negocioid, tipopublicacion, fecha, es_promocion, es_anuncio)
       VALUES ($1, $2, CURRENT_TIMESTAMP, $3, $4)
       RETURNING id`,
      [negocioId, tipopublicacion, false, true] // para anuncios
    );
    

    const publicacionId = resultado.rows[0].id;

    for (let i = 0; i < items.length; i++) {
      const { titulo, descripcion, precio } = items[i];
      const file = req.files?.find(f => f.fieldname === `items[${i}][imagen]`);
      const imagen = file ? file.filename : null;

      await pool.query(
        `INSERT INTO items_publicacion (publicacion_id, titulo, descripcion, precio, imagen)
         VALUES ($1, $2, $3, $4, $5)`,
        [publicacionId, titulo, descripcion, precio || null, imagen]
      );
    }

    // Puedes guardar presupuesto y duración en otra tabla si lo deseas.

    res.status(201).json({ id: publicacionId });
  } catch (err) {
    console.error('Error al crear anuncio:', err.message);
    res.status(500).json({ error: 'Error interno al guardar el anuncio' });
  }
};


const obtenerAnuncios = async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT 
  p.id, 
  p.tipopublicacion, 
  p.fecha, 
  p.es_promocion, 
  p.es_anuncio,
  u.id as negocioid,
  u.nombrenegocio, 
  u.nombre as nombreUsuario, 
  u.direccion, 
  u.provincia, 
  u.municipio
FROM publicaciones p
JOIN usuarios u ON p.negocioid = u.id
ORDER BY p.fecha DESC

    `);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener anuncios:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const eliminarAnuncio = async (req, res) => {
  const { id } = req.params;
  const usuarioId = req.usuario.id;

  try {
    const result = await pool.query(
      'SELECT * FROM publicaciones WHERE id = $1 AND negocio_id = $2 AND tipo = $3',
      [id, usuarioId, 'anuncio']
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Anuncio no encontrado o no autorizado' });
    }

    // Eliminar ítems
    await pool.query('DELETE FROM items_publicacion WHERE publicacion_id = $1', [id]);

    // Eliminar publicación
    await pool.query('DELETE FROM publicaciones WHERE id = $1', [id]);

    res.json({ mensaje: 'Anuncio eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar anuncio:', error);
    res.status(500).json({ error: 'Error al eliminar anuncio' });
  }
};

module.exports = {
  crearAnuncio,
  obtenerAnuncios,
  eliminarAnuncio
};
