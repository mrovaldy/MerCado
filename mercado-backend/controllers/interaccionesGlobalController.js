const InteraccionesGlobalService = require('../services/interaccionesGlobalService');

// Alternar interacción (crear/eliminar)
exports.toggleInteraccion = async (req, res) => {
  try {
    const { publicacionId, usuarioId, tipo } = req.body;
    
    if (!['interes', 'comentario', 'compartido'].includes(tipo)) {
      return res.status(400).json({ error: 'Tipo de interacción no válido' });
    }

    const existe = await InteraccionesGlobalService.existeInteraccion(publicacionId, tipo, usuarioId);

    if (existe) {
      await InteraccionesGlobalService.eliminarInteraccion(publicacionId, tipo, usuarioId);
      return res.json({ 
        accion: 'eliminada', 
        [tipo]: await InteraccionesGlobalService.contarInteracciones(publicacionId) 
      });
    } else {
      await InteraccionesGlobalService.crearInteraccion(publicacionId, tipo, usuarioId);
      return res.status(201).json({ 
        accion: 'creada', 
        [tipo]: await InteraccionesGlobalService.contarInteracciones(publicacionId) 
      });
    }
  } catch (error) {
    console.error('Error en toggleInteraccion:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Obtener contadores de interacciones
exports.obtenerInteraccionesPublicacion = async (req, res) => {
  try {
    const { publicacionId } = req.params;
    const datos = await InteraccionesGlobalService.contarInteracciones(publicacionId);
    res.json(datos);
  } catch (error) {
    console.error('Error al obtener interacciones:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Verificar interacción específica de usuario
exports.verificarInteraccionUsuario = async (req, res) => {
  try {
    const { publicacionId, usuarioId } = req.params;
    const { tipo = 'interes' } = req.query;
    
    const existe = await InteraccionesGlobalService.existeInteraccion(publicacionId, tipo, usuarioId);
    res.json({ existe });
  } catch (error) {
    console.error('Error al verificar interacción:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Obtener usuarios por tipo de interacción
exports.obtenerUsuariosPorTipoInteraccion = async (req, res) => {
  try {
    const { publicacionId, tipo } = req.params;
    const usuarios = await InteraccionesGlobalService.obtenerUsuariosPorInteraccion(publicacionId, tipo);
    res.json(usuarios);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
};