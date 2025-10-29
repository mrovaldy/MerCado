const {
    crearAfiliacion,
    listarAfiliacionesUsuario,
    listarAfiliadosDelRepartidor,
    borrarAfiliacion,
    verificarAfiliacionExistente
  } = require('../services/afiliacionesService');
  
  const afiliarseARepartidor = async (req, res) => {
    const usuario_id = req.usuario.id;
    let { repartidor_id } = req.body;
  
    repartidor_id = parseInt(repartidor_id, 10);
    if (!repartidor_id || isNaN(repartidor_id)) {
      return res.status(400).json({ ok: false, error: 'ID del repartidor no válido' });
    }
  
    try {
      const yaAfiliado = await verificarAfiliacionExistente(usuario_id, repartidor_id);
      if (yaAfiliado) {
        return res.status(409).json({ ok: false, error: 'Ya estás afiliado a este repartidor' });
      }
  
      const afiliacion = await crearAfiliacion(usuario_id, repartidor_id);
      res.status(201).json({ ok: true, data: afiliacion });
    } catch (error) {
      res.status(400).json({ ok: false, error: error.message });
    }
  };
  
  const obtenerMisAfiliaciones = async (req, res) => {
    const usuario_id = req.usuario.id;
    try {
      const afiliaciones = await listarAfiliacionesUsuario(usuario_id);
      res.status(200).json({ ok: true, data: afiliaciones });
    } catch (error) {
      console.error('Error al obtener afiliaciones:', error);
      res.status(500).json({ ok: false, error: 'Error al obtener afiliaciones' });
    }
  };
  
  const obtenerAfiliadosDeRepartidor = async (req, res) => {
    const repartidor_id = req.usuario.id;
    try {
      const afiliados = await listarAfiliadosDelRepartidor(repartidor_id);
      res.status(200).json({ ok: true, data: afiliados });
    } catch (error) {
      res.status(500).json({ ok: false, error: 'Error al obtener afiliados' });
    }
  };
  
  const eliminarAfiliacion = async (req, res) => {
    const usuario_id = req.usuario.id;
    const repartidorId = parseInt(req.params.repartidorId, 10);
    if (isNaN(repartidorId)) return res.status(400).json({ ok: false, error: 'ID no válido' });
  
    try {
      await borrarAfiliacion(usuario_id, repartidorId);
      res.status(200).json({ ok: true, mensaje: 'Afiliación eliminada' });
    } catch (error) {
      res.status(500).json({ ok: false, error: 'Error al eliminar afiliación' });
    }
  };
  
  module.exports = {
    afiliarseARepartidor,
    obtenerMisAfiliaciones,
    obtenerAfiliadosDeRepartidor,
    eliminarAfiliacion
  };
  