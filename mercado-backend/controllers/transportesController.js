const {
  registrarConductorService,
  crearViajeService,
  obtenerViajesDelConductorService,
  actualizarEstadoViajeService
} = require('../services/transportesService');

// Registro de conductor
const registrarConductor = async (req, res) => {
  const usuario_id = req.usuario?.id;
  const { transporte, cobertura, disponibilidad, comentarios } = req.body;

  if (!usuario_id || !transporte || !Array.isArray(cobertura)) {
    return res.status(400).json({ ok: false, error: 'Datos incompletos' });
  }

  try {
    await registrarConductorService({
      usuario_id,
      transporte,
      cobertura,
      disponibilidad: disponibilidad || [],
      comentarios: comentarios || ''
    });

    res.status(201).json({ ok: true, mensaje: 'Conductor registrado con éxito' });
  } catch (error) {
    console.error('Error al registrar conductor:', error);
    res.status(500).json({ ok: false, error: 'Error al registrar conductor' });
  }
};

// Crear viaje
const crearViaje = async (req, res) => {
  const cliente_id = req.usuario?.id;
  const { origen, destino, precio_estimado, conductor_id } = req.body;

  try {
    const viaje = await crearViajeService({ cliente_id, origen, destino, precio_estimado, conductor_id });
    res.status(201).json({ ok: true, viaje });
  } catch (error) {
    console.error('Error al crear viaje:', error);
    res.status(400).json({ ok: false, error: error.message });
  }
};

// Obtener viajes por conductor
const obtenerViajesDelConductor = async (req, res) => {
  const { conductorId } = req.params;

  try {
    const viajes = await obtenerViajesDelConductorService(conductorId);
    res.status(200).json({ ok: true, viajes });
  } catch (error) {
    console.error('Error al obtener viajes:', error);
    res.status(500).json({ ok: false, error: 'No se pudieron obtener los viajes' });
  }
};

// Actualizar estado del viaje
const actualizarEstadoViaje = async (req, res) => {
  const { viajeId } = req.params;
  const { nuevo_estado } = req.body;

  try {
    const viaje = await actualizarEstadoViajeService(viajeId, nuevo_estado);
    res.status(200).json({ ok: true, mensaje: 'Estado actualizado', viaje });
  } catch (error) {
    console.error('Error al actualizar estado del viaje:', error);
    res.status(400).json({ ok: false, error: error.message });
  }
};

// ✅ Exportación unificada
module.exports = {
  registrarConductor,
  crearViaje,
  obtenerViajesDelConductor,
  actualizarEstadoViaje
};
