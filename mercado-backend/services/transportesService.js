const pool = require('../db/database');
const { crearNotificacion } = require('./notificacionesService');

// 🔹 1. Registrar conductor
const registrarConductorService = async ({ usuario_id, transporte, cobertura, disponibilidad, comentarios }) => {
  if (!usuario_id || !transporte || !cobertura || cobertura.length === 0) {
    throw new Error('Datos obligatorios faltantes');
  }

  const resultado = await pool.query(
    `INSERT INTO conductores (
      usuario_id, transporte, cobertura, disponibilidad, comentarios, activo, viajes_exitosos, viajes_cancelados, calificacion_promedio, creado_en
    ) VALUES ($1, $2, $3, $4, $5, true, 0, 0, 0.0, CURRENT_TIMESTAMP)
    RETURNING *`,
    [usuario_id, transporte, cobertura, disponibilidad || [], comentarios || null]
  );

  return resultado.rows[0];
};

// 🔹 2. Crear viaje
const crearViajeService = async ({ cliente_id, origen, destino, precio_estimado, conductor_id }) => {
  if (!cliente_id || !origen || !destino || !conductor_id) {
    throw new Error('Datos obligatorios faltantes');
  }

  const resultado = await pool.query(
    `INSERT INTO viajes_transporte
      (cliente_id, conductor_id, origen, destino, precio_estimado, estado, creado_en)
     VALUES ($1, $2, $3, $4, $5, 'pendiente', CURRENT_TIMESTAMP)
     RETURNING *`,
    [cliente_id, conductor_id, origen, destino, precio_estimado]
  );

  // Notificar al conductor (si usas socket, pasa io también)
  await crearNotificacion({
    usuario_id: conductor_id,
    tipo: 'transporte',
    mensaje: 'Un nuevo viaje ha sido solicitado',
    referencia_id: resultado.rows[0].id
  });

  return resultado.rows[0];
};

// 🔹 3. Obtener viajes de un conductor
const obtenerViajesDelConductorService = async (conductor_id) => {
  const resultado = await pool.query(
    `SELECT vt.*, u.nombre AS nombre_cliente
     FROM viajes_transporte vt
     JOIN usuarios u ON u.id = vt.cliente_id
     WHERE vt.conductor_id = $1
     ORDER BY vt.creado_en DESC`,
    [conductor_id]
  );

  return resultado.rows;
};

// 🔹 4. Actualizar estado del viaje
const estadosPermitidos = ['pendiente', 'en_camino', 'finalizado', 'cancelado'];

const actualizarEstadoViajeService = async (viaje_id, nuevo_estado) => {
  if (!estadosPermitidos.includes(nuevo_estado)) {
    throw new Error('Estado inválido');
  }

  const viajeRes = await pool.query(
    `SELECT * FROM viajes_transporte WHERE id = $1`,
    [viaje_id]
  );

  const viaje = viajeRes.rows[0];
  if (!viaje) throw new Error('Viaje no encontrado');

  const updateRes = await pool.query(
    `UPDATE viajes_transporte
     SET estado = $1, actualizado_en = CURRENT_TIMESTAMP
     WHERE id = $2
     RETURNING *`,
    [nuevo_estado, viaje_id]
  );

  // Notificación al cliente cuando cambia el estado
  let mensaje;
  switch (nuevo_estado) {
    case 'en_camino':
      mensaje = 'Tu conductor está en camino';
      break;
    case 'finalizado':
      mensaje = 'Tu viaje ha sido finalizado';
      break;
    case 'cancelado':
      mensaje = 'Tu viaje fue cancelado';
      break;
    default:
      mensaje = null;
  }

  if (mensaje) {
    await crearNotificacion({
      usuario_id: viaje.cliente_id,
      tipo: 'transporte',
      mensaje,
      referencia_id: viaje.id
    });
  }

  return updateRes.rows[0];
};

module.exports = {
  registrarConductorService,
  crearViajeService,
  obtenerViajesDelConductorService,
  actualizarEstadoViajeService
};
