const {
  registrarRepartidorService,
  crearOrdenDomicilioService,
  obtenerOrdenesPorNegocioService,
  asignarRepartidorService,
  obtenerOrdenesDeRepartidorService,
  actualizarEstadoOrdenService,
  obtenerRepartidorPerfilService,
  actualizarEstadoRepartidorService,
  obtenerEstadisticasRepartidorService,
  actualizarDatosRepartidorService,
  obtenerRepartidoresActivosService
} = require('../services/domiciliosService');


// 🔹 Registrar repartidor
const registrarRepartidor = async (req, res) => {
  try {
    const datos = {
      ...req.body,
      usuario_id: req.usuario.id // Asume que requireAuth añade req.usuario
    };

    const resultado = await registrarRepartidorService(datos);
    res.status(201).json({ ok: true, mensaje: 'Repartidor registrado', repartidor: resultado });
  } catch (error) {
    console.error('Error al registrar repartidor:', error);
    res.status(500).json({ ok: false, error: 'Error interno al registrar repartidor' });
  }
};

// 🔹 Crear nueva orden de domicilio
const crearOrdenDomicilio = async (req, res) => {
  try {
    const datos = req.body;
    const resultado = await crearOrdenDomicilioService(datos);
    res.status(201).json({ ok: true, mensaje: 'Orden creada', orden: resultado });
  } catch (error) {
    console.error('Error al crear orden de domicilio:', error);
    res.status(500).json({ ok: false, error: 'Error al crear la orden' });
  }
};

// 🔹 Obtener órdenes de domicilio de un negocio
const obtenerOrdenesPorNegocio = async (req, res) => {
  const { negocioId } = req.params;
  try {
    const ordenes = await obtenerOrdenesPorNegocioService(negocioId);
    res.status(200).json({ ok: true, ordenes });
  } catch (error) {
    console.error('Error al obtener órdenes de domicilio:', error);
    res.status(500).json({ ok: false, error: 'No se pudieron obtener las órdenes' });
  }
};

// 🔹 Asignar repartidor a una orden
const asignarRepartidor = async (req, res) => {
  const { ordenId } = req.params;
  const { repartidor_id } = req.body;
  const negocio_id = req.usuario?.id;

  try {
    const resultado = await asignarRepartidorService({ ordenId, repartidor_id, negocio_id });
    res.status(200).json({ ok: true, mensaje: 'Repartidor asignado', orden: resultado });
  } catch (error) {
    console.error('Error al asignar repartidor:', error);
    res.status(400).json({ ok: false, error: error.message });
  }
};

// 🔹 Obtener órdenes asignadas a un repartidor
const obtenerOrdenesDeRepartidor = async (req, res) => {
  const { repartidorId } = req.params;

  try {
    const ordenes = await obtenerOrdenesDeRepartidorService(repartidorId);
    res.status(200).json({ ok: true, ordenes });
  } catch (error) {
    console.error('Error al obtener órdenes del repartidor:', error);
    res.status(500).json({ ok: false, error: 'No se pudieron obtener las órdenes' });
  }
};

// 🔹 Cambiar estado de una orden
const actualizarEstadoOrden = async (req, res) => {
  const { ordenId } = req.params;
  const { nuevo_estado } = req.body;

  try {
    const resultado = await actualizarEstadoOrdenService(ordenId, nuevo_estado);
    res.status(200).json({ ok: true, mensaje: 'Estado actualizado', orden: resultado });
  } catch (error) {
    console.error('Error al actualizar estado de la orden:', error);
    res.status(400).json({ ok: false, error: error.message });
  }
};

// 🔹 Obtener perfil del repartidor
const obtenerRepartidorPerfil = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;
    const perfil = await obtenerRepartidorPerfilService(usuario_id);

    if (!perfil) {
      return res.status(404).json({ mensaje: 'Perfil no encontrado' });
    }

    res.json(perfil);
  } catch (error) {
    console.error('Error al obtener perfil repartidor:', error);
    res.status(500).json({ error: 'Error al obtener perfil del repartidor' });
  }
};


// 🔹 Actualizar estado activo/inactivo del repartidor
const actualizarEstadoRepartidor = async (req, res) => {
  const usuario_id = req.usuario.id;
  const { activo } = req.body;

  try {
    // Use the aliased service function
    const actualizado = await actualizarEstadoRepartidorService(usuario_id, activo);
    res.json({ mensaje: 'Estado actualizado', actualizado });
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    res.status(500).json({ error: 'Error al actualizar disponibilidad' });
  }
};

// 🔹 Obtener estadísticas del repartidor
const obtenerEstadisticasRepartidor = async (req, res) => {
  const usuario_id = req.usuario.id;

  try {
    // Use the aliased service function
    const estadisticas = await obtenerEstadisticasRepartidorService(usuario_id);
    res.json(estadisticas);
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
};

// 🔹 Actualizar datos del repartidor
const actualizarDatosRepartidor = async (req, res) => {
  const usuario_id = req.usuario.id;
  const { transporte, comentarios } = req.body;

  try {
    // Use the aliased service function
    const actualizado = await actualizarDatosRepartidorService(usuario_id, transporte, comentarios);
    res.json({ mensaje: 'Información actualizada', actualizado });
  } catch (error) {
    console.error('Error al actualizar repartidor:', error);
    res.status(500).json({ error: 'Error al actualizar información' });
  }
};

const obtenerRepartidoresActivos = async (req, res) => {
  try {
    const { provincia, municipio } = req.query;

    if (!provincia || !municipio) {
      return res.status(400).json({ error: 'Faltan parámetros de ubicación' });
    }

    const repartidores = await obtenerRepartidoresActivosService(provincia, municipio);
    res.json(repartidores);
  } catch (error) {
    console.error('Error al obtener repartidores activos:', error);
    res.status(500).json({ error: 'Error al obtener repartidores activos' });
  }
};


module.exports = {
  registrarRepartidor,
  crearOrdenDomicilio,
  obtenerOrdenesPorNegocio,
  asignarRepartidor,
  obtenerOrdenesDeRepartidor,
  actualizarEstadoOrden,
  obtenerRepartidorPerfil, // Export the controller function name
  actualizarEstadoRepartidor,
  obtenerEstadisticasRepartidor,
  actualizarDatosRepartidor,
  obtenerRepartidoresActivos
};