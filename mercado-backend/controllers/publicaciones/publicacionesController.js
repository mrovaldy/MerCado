const {
  insertarPublicacion,
  insertarItemPublicacion,
  obtenerPublicacionesConItems,
  obtenerPublicacionPorId,
  obtenerPublicacionesConItemsPorCuenta
} = require('../../services/publicacionesService');

const crearPublicacion = async (req, res) => {
  try {
    const { tipopublicacion, items: itemsRaw } = req.body;
    const negocioId = req.usuario?.id;

    if (!tipopublicacion || !itemsRaw || !negocioId) {
      return res.status(400).json({ error: 'Datos incompletos o inválidos' });
    }

    const items = JSON.parse(itemsRaw || '[]');
    if (!Array.isArray(items) || items.length === 0 || !items[0].titulo || !items[0].descripcion) {
      return res.status(400).json({ error: 'Debe incluir al menos un producto o servicio válido' });
    }

    const es_promocion = req.body.es_promocion === 'true';
    const es_anuncio = req.body.es_anuncio === 'true';

    const publicacionId = await insertarPublicacion(
      negocioId,
      tipopublicacion,
      es_promocion,
      es_anuncio
    );

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      // Buscar archivo con el nombre field: items[0][imagen], items[1][imagen], etc.
      const imagenFile = req.files?.find((file) => file.fieldname === `items[${i}][imagen]`);
      
      // Si hay imagen, formatear ruta completa; si no, dejar null
      const imagen = imagenFile ? `/uploads/publicaciones/${imagenFile.filename}` : null;

      await insertarItemPublicacion(publicacionId, item, imagen);
    }

    return res.status(201).json({ id: publicacionId });
  } catch (err) {
    console.error('Error al crear publicación:', err.message);
    return res.status(500).json({ error: 'Error interno al guardar la publicación' });
  }
};

const obtenerFeedPublico = async (req, res) => {
  try {
    const datos = await obtenerPublicacionesConItems();
    res.json(datos);
  } catch (err) {
    console.error('Error al obtener publicaciones:', err.message);
    res.status(500).json({ error: 'Error al cargar publicaciones' });
  }
};

const vistaPublicacion = async (req, res) => {
  try {
    const data = await obtenerPublicacionPorId(req.params.id);
    if (!data) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    res.status(200).json(data);
  } catch (err) {
    console.error('Error al obtener la publicación:', err.message);
    res.status(500).json({ error: 'Error al cargar la publicación' });
  }
};

const obtenerPublicacionesPorCuenta = async (req, res) => {
  try {
    const { cuentaId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const publicaciones = await obtenerPublicacionesConItemsPorCuenta({
      cuentaId,
      page: parseInt(page),
      limit: parseInt(limit)
    });

    res.json({ publicaciones });
  } catch (err) {
    console.error('Error al obtener publicaciones por cuenta:', err.message);
    res.status(500).json({ error: 'Error al cargar publicaciones de esta cuenta' });
  }
};

module.exports = {
  crearPublicacion,
  obtenerFeedPublico,
  vistaPublicacion,
  obtenerPublicacionesPorCuenta, // 👈 agrega esta línea al export
};

