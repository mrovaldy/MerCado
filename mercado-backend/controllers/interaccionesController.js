const {
    crearInteres,
    eliminarInteres,
    yaInteresado,
    interesesDelUsuario,
    usuariosInteresadosEnItem
  } = require('../services/interaccionesService');
  
  const marcarInteres = async (req, res) => {
    const { item_id } = req.body;
    const usuario_id = req.usuario.id;
  
    if (!item_id) return res.status(400).json({ error: 'Falta item_id' });
  
    try {
      await crearInteres(item_id, usuario_id);
      res.status(201).json({ ok: true, mensaje: 'Interés registrado' });
    } catch (error) {
      res.status(500).json({ ok: false, error: error.message });
    }
  };
  
  const quitarInteres = async (req, res) => {
    const { item_id } = req.body;
    const usuario_id = req.usuario.id;
  
    if (!item_id) return res.status(400).json({ error: 'Falta item_id' });
  
    try {
      await eliminarInteres(item_id, usuario_id);
      res.json({ ok: true, mensaje: 'Interés eliminado' });
    } catch (error) {
      res.status(500).json({ ok: false, error: error.message });
    }
  };
  
  const verificarInteresUsuario = async (req, res) => {
    const { itemId, usuarioId } = req.params;
  
    try {
      const yaMarcado = await yaInteresado(itemId, usuarioId);
      res.json({ yaMarcado });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  const obtenerInteresesUsuario = async (req, res) => {
    const usuario_id = req.usuario.id;
  
    try {
      const items = await interesesDelUsuario(usuario_id);
      res.json(items);
    } catch (error) {
      console.error('Error en obtenerInteresesUsuario:', error);
      res.status(500).json({ error: error.message });
    }
  };
  
  const obtenerUsuariosInteresados = async (req, res) => {
    const { itemId } = req.params;
  
    try {
      const usuarios = await usuariosInteresadosEnItem(itemId);
      res.json(usuarios);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  module.exports = {
    marcarInteres,
    quitarInteres,
    verificarInteresUsuario,
    obtenerInteresesUsuario,
    obtenerUsuariosInteresados
  };
  