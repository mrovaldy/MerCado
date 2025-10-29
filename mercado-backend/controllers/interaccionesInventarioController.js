const interaccionesInventarioService = require('../services/interaccionesInventarioService');

exports.marcarMeInteresa = async (req, res) => {
  const { item_id } = req.body;
  const usuario_id = req.usuario.id;
  try {
    await interaccionesInventarioService.marcarMeInteresa(usuario_id, item_id);
    res.status(200).json({ mensaje: 'Interacción registrada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al registrar la interacción' });
  }
};

exports.eliminarInteraccion = async (req, res) => {
  const { item_id } = req.body;
  const usuario_id = req.usuario.id;
  try {
    await interaccionesInventarioService.eliminarInteraccion(usuario_id, item_id);
    res.status(200).json({ mensaje: 'Interacción eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la interacción' });
  }
};

exports.verificarInteraccion = async (req, res) => {
  const item_id = req.params.itemId;
  const usuario_id = req.usuario.id;
  try {
    const existe = await interaccionesInventarioService.verificarInteraccion(usuario_id, item_id);
    res.status(200).json({ meInteresa: existe });
  } catch (error) {
    res.status(500).json({ error: 'Error al verificar la interacción' });
  }
};

exports.obtenerMisInteracciones = async (req, res) => {
  const usuario_id = req.usuario.id;
  console.log('🟡 [Controller] Usuario solicitando interacciones:', usuario_id);
  try {
    const items = await interaccionesInventarioService.obtenerMisInteracciones(usuario_id);
    console.log('✅ [Controller] Interacciones enviadas al frontend:', items.length);
    res.status(200).json(items);
  } catch (error) {
    console.error('🔥 [Controller] Error al obtener las interacciones:', error.message);
    res.status(500).json({ error: 'Error al obtener las interacciones' });
  }
};

exports.obtenerInteresadosPorItem = async (req, res) => {
  const item_id = req.params.itemId;
  try {
    const interesados = await interaccionesInventarioService.obtenerInteresadosPorItem(item_id);
    res.status(200).json(interesados);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener interesados' });
  }
};
