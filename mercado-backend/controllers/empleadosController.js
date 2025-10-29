const pool = require('../db/database');

// Obtener empleados del negocio actual
exports.obtenerEmpleados = async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows } = await pool.query(
      'SELECT * FROM empleados WHERE negocio_id = $1 ORDER BY fecha DESC',
      [negocioid]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener empleados', error });
  }
};

// Agregar nuevo empleado
exports.agregarEmpleado = async (req, res) => {
  const negocioid = req.usuario.id;
  const { nombre, cargo, fecha, contacto } = req.body;

  if (!nombre || !cargo || !fecha) {
    return res.status(400).json({ mensaje: 'Campos obligatorios faltantes' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO empleados (negocio_id, nombre, cargo, fecha, contacto)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [negocioid, nombre, cargo, fecha, contacto]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar empleado', error });
  }
};

// Eliminar empleado
exports.eliminarEmpleado = async (req, res) => {
  const negocioid = req.usuario.id;
  const empleadoId = req.params.id;

  try {
    const result = await pool.query(
      'DELETE FROM empleados WHERE id = $1 AND negocio_id = $2 RETURNING *',
      [empleadoId, negocioid]
    );

    if (result.rowCount === 0) {
      return res.status(403).json({ mensaje: 'No autorizado o no encontrado' });
    }

    res.json({ mensaje: 'Empleado eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar empleado', error });
  }
};
