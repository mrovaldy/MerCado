const pool = require('../db/database'); // Make sure your PostgreSQL connection is configured
const { crearNotificacion } = require('./notificacionesService'); // Moved import to top


const registrarRepartidorService = async (datos) => {
  const {
    usuario_id,
    transporte,
    cobertura,
    disponibilidad,
    comentarios
  } = datos;

  // 1. Verificamos si ya está registrado como repartidor
  const existe = await pool.query(
    'SELECT id FROM repartidores WHERE usuario_id = $1',
    [usuario_id]
  );

  if (existe.rows.length > 0) {
    throw new Error('Ya estás registrado como repartidor');
  }

  // 2. Insertar el nuevo repartidor
  const query = `
    INSERT INTO repartidores (
      usuario_id, transporte, cobertura, disponibilidad, comentarios, activo
    ) VALUES ($1, $2, $3, $4, $5, true)
    RETURNING *
  `;

  const valores = [
    usuario_id,
    transporte,
    cobertura,
    disponibilidad,
    comentarios
  ];

  const { rows } = await pool.query(query, valores);
  return rows[0];
};


// 🔹 Crear orden de domicilio
const crearOrdenDomicilioService = async (datos) => {
  const {
    cliente_id,
    negocio_id,
    publicacion_id,
    items_publicacion_id,
    direccion_entrega,
    tipo_entrega,         // 'propia' o 'externa'
    repartidor_id = null, // optional, can be empty
    precio_entrega = null // optional, can be empty
  } = datos;

  try {
    const resultado = await pool.query(
      `INSERT INTO ordenes_domicilio
        (cliente_id, negocio_id, publicacion_id, items_publicacion_id, direccion_entrega, tipo_entrega, repartidor_id, precio_entrega)
       VALUES
        ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        cliente_id,
        negocio_id,
        publicacion_id,
        items_publicacion_id,
        direccion_entrega,
        tipo_entrega,
        repartidor_id,
        precio_entrega
      ]
    );
    return resultado.rows[0];
  } catch (error) {
    console.error('Error in crearOrdenDomicilioService:', error);
    throw new Error('Could not create the delivery order.');
  }
};

// 🔹 Obtener órdenes recibidas por un negocio
const obtenerOrdenesPorNegocioService = async (negocio_id) => {
  try {
    const resultado = await pool.query(
      `SELECT od.*, u.nombre AS nombre_cliente
       FROM ordenes_domicilio od
       JOIN usuarios u ON od.cliente_id = u.id
       WHERE od.negocio_id = $1
       ORDER BY od.creado_en DESC`,
      [negocio_id]
    );
    return resultado.rows;
  } catch (error) {
    console.error('Error in obtenerOrdenesPorNegocioService:', error);
    throw new Error('Could not retrieve orders for the business.');
  }
};

// 🔹 Asignar repartidor a una orden
const asignarRepartidorService = async ({ ordenId, repartidor_id, negocio_id }) => {
  try {
    // Verify that the order exists, belongs to the business, and is pending
    const ordenRes = await pool.query(
      `SELECT * FROM ordenes_domicilio WHERE id = $1 AND negocio_id = $2`,
      [ordenId, negocio_id]
    );

    const orden = ordenRes.rows[0];
    if (!orden) throw new Error('Order not found or does not belong to the business.');
    if (orden.tipo_entrega !== 'externa') throw new Error('Order does not allow assigning a delivery person.');
    if (orden.estado !== 'pendiente') throw new Error('Order has already been managed.');

    // Verify that the delivery person is active
    const repartidorRes = await pool.query(
      `SELECT * FROM repartidores WHERE id = $1 AND activo = true`,
      [repartidor_id]
    );

    if (repartidorRes.rows.length === 0) throw new Error('Delivery person is not available or does not exist.');

    // Assign the delivery person and update status
    const updateRes = await pool.query(
      `UPDATE ordenes_domicilio
       SET repartidor_id = $1, estado = 'aceptado', actualizado_en = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [repartidor_id, ordenId]
    );

    // Ensure crearNotificacion is available before calling it
    if (typeof crearNotificacion === 'function') {
      await crearNotificacion({
        // io, // Omitted, as 'io' is undefined here. Re-evaluate how 'io' is passed if needed for WebSockets.
        usuario_id: orden.cliente_id,
        tipo: 'domicilio',
        mensaje: 'Your order has been assigned to a delivery person',
        referencia_id: orden.id
      });
    } else {
      console.warn('`crearNotificacion` function is not available. Notification will not be sent.');
    }

    return updateRes.rows[0];
  } catch (error) {
    console.error('Error in asignarRepartidorService:', error);
    throw error; // Re-throw the specific error message from above
  }
};

// 🔹 Obtener órdenes asignadas
const obtenerOrdenesDeRepartidorService = async (repartidor_id) => {
  try {
    const resultado = await pool.query(
      `SELECT od.*, u.nombre AS nombre_cliente
       FROM ordenes_domicilio od
       JOIN usuarios u ON u.id = od.cliente_id
       WHERE od.repartidor_id = $1
       ORDER BY od.actualizado_en DESC`,
      [repartidor_id]
    );
    return resultado.rows;
  } catch (error) {
    console.error('Error in obtenerOrdenesDeRepartidorService:', error);
    throw new Error('Could not retrieve orders for the delivery person.');
  }
};

// 🔹 Actualizar estado de la orden
const estadosPermitidos = ['aceptado', 'en_camino', 'entregado', 'cancelado'];

const actualizarEstadoOrdenService = async (orden_id, nuevo_estado) => {
  try {
    if (!estadosPermitidos.includes(nuevo_estado)) {
      throw new Error('Invalid status.');
    }

    const ordenRes = await pool.query(
      `SELECT * FROM ordenes_domicilio WHERE id = $1`,
      [orden_id]
    );

    const orden = ordenRes.rows[0]; // Get the order object
    if (!orden) throw new Error('Order not found.');

    const updateRes = await pool.query(
      `UPDATE ordenes_domicilio
       SET estado = $1, actualizado_en = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [nuevo_estado, orden_id]
    );

    if (['en_camino', 'entregado'].includes(nuevo_estado)) {
      let mensaje = nuevo_estado === 'en_camino'
        ? 'Your order is on its way.'
        : 'Your order has been delivered.';

      // Ensure crearNotificacion is available before calling it
      if (typeof crearNotificacion === 'function') {
        await crearNotificacion({
          usuario_id: orden.cliente_id,
          tipo: 'domicilio',
          mensaje,
          referencia_id: orden.id
        });
      } else {
        console.warn('`crearNotificacion` function is not available. Notification will not be sent.');
      }
    }
    return updateRes.rows[0];
  } catch (error) {
    console.error('Error in actualizarEstadoOrdenService:', error);
    throw error; // Re-throw the specific error message from above
  }
};

// 🔹 Obtener perfil del repartidor (Renamed to match controller's alias)
const obtenerRepartidorPerfilService = async (usuario_id) => {
  try {
    const result = await pool.query(
      `SELECT * FROM repartidores WHERE usuario_id = $1`,
      [usuario_id]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error in obtenerRepartidorPerfil:', error);
    throw new Error('Could not retrieve the delivery person profile.');
  }
};

// 🔹 Actualizar disponibilidad (activo/inactivo) (Renamed to match controller's alias)
const actualizarEstadoRepartidorService = async (usuario_id, activo) => {
  try {
    const result = await pool.query(
      `UPDATE repartidores SET activo = $1 WHERE usuario_id = $2 RETURNING *`,
      [activo, usuario_id]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error in actualizarEstadoRepartidor:', error);
    throw new Error('Could not update delivery person availability.');
  }
};

// 🔹 Actualizar comentarios o transporte (Renamed to match controller's alias)
const actualizarDatosRepartidorService = async (usuario_id, transporte, comentarios) => {
  try {
    const result = await pool.query(
      `UPDATE repartidores SET transporte = $1, comentarios = $2, actualizado_en = CURRENT_TIMESTAMP WHERE usuario_id = $3 RETURNING *`,
      [transporte, comentarios, usuario_id]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error in actualizarDatosRepartidor:', error);
    throw new Error('Could not update delivery person information.');
  }
};

// 🔹 Obtener estadísticas (Renamed to match controller's alias)
const obtenerEstadisticasRepartidorService = async (usuario_id) => {
  try {
    const result = await pool.query(
      `SELECT entregas_exitosas, entregas_fallidas, calificacion_promedio FROM repartidores WHERE usuario_id = $1`,
      [usuario_id]
    );
    return result.rows[0];
  } catch (error) {
      console.error('Error in obtenerEstadisticasRepartidor:', error);
      throw new Error('Could not retrieve delivery person statistics.');
  }
};

const obtenerRepartidoresActivosService = async (provincia, municipio) => {
  const query = `
    SELECT r.*, u.nombre
    FROM repartidores r
    JOIN usuarios u ON u.id = r.usuario_id
    WHERE r.activo = true AND u.provincia = $1 AND u.municipio = $2
  `;
  const valores = [provincia, municipio];

  const { rows } = await pool.query(query, valores);
  return rows;
};



module.exports = {
  registrarRepartidorService,
  crearOrdenDomicilioService,
  obtenerOrdenesPorNegocioService,
  asignarRepartidorService,
  obtenerOrdenesDeRepartidorService,
  actualizarEstadoOrdenService,
  obtenerRepartidorPerfilService,      // Renamed for consistency
  actualizarEstadoRepartidorService,   // Renamed for consistency
  actualizarDatosRepartidorService,     // Renamed for consistency
  obtenerEstadisticasRepartidorService,
  obtenerRepartidoresActivosService // Renamed for consistency
};