const pool = require('../db/database');

// Crear una nueva oferta
exports.crearOferta = async (req, res) => {
  const negocioid = req.usuario.id;
  const {
    titulo, descripcion, requisitos, provincia, municipio,
    horario, tipoContrato, salario, contacto
  } = req.body;

  try {
    const { rows } = await pool.query(
      `INSERT INTO ofertas_empleo (
        negocio_id, titulo, descripcion, requisitos, provincia, municipio, horario, tipo_contrato, salario, contacto
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [negocioid, titulo, descripcion, requisitos, provincia, municipio, horario, tipoContrato, salario, contacto]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear la oferta', error });
  }
};

// Obtener ofertas del negocio actual
exports.obtenerMisOfertas = async (req, res) => {
  const negocioid = req.usuario.id;

  try {
    const { rows } = await pool.query(
      'SELECT * FROM ofertas_empleo WHERE negocio_id = $1 ORDER BY fecha DESC',
      [negocioid]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las ofertas', error });
  }
};

// Obtener todas las ofertas públicas
exports.obtenerOfertasPublicas = async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT o.*, u.nombreNegocio, u.provincia AS provincia_negocio, u.municipio AS municipio_negocio
      FROM ofertas_empleo o
      JOIN usuarios u ON o.negocio_id = u.id
      ORDER BY o.fecha DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al cargar ofertas públicas', error });
  }
};

// Eliminar oferta
exports.eliminarOferta = async (req, res) => {
  const ofertaId = req.params.id;
  const negocioid = req.usuario.id;

  try {
    const result = await pool.query(
      'DELETE FROM ofertas_empleo WHERE id = $1 AND negocio_id = $2 RETURNING *',
      [ofertaId, negocioid]
    );

    if (result.rowCount === 0) {
      return res.status(403).json({ mensaje: 'No autorizado o no encontrada' });
    }

    res.json({ mensaje: 'Oferta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar oferta', error });
  }
};

// (Opcional) Editar oferta
exports.editarOferta = async (req, res) => {
  const ofertaId = req.params.id;
  const negocioid = req.usuario.id;
  const {
    titulo, descripcion, requisitos, provincia, municipio,
    horario, tipoContrato, salario, contacto
  } = req.body;

  try {
    const result = await pool.query(
      `UPDATE ofertas_empleo SET
        titulo=$1, descripcion=$2, requisitos=$3, provincia=$4, municipio=$5,
        horario=$6, tipo_contrato=$7, salario=$8, contacto=$9
      WHERE id=$10 AND negocio_id=$11 RETURNING *`,
      [titulo, descripcion, requisitos, provincia, municipio,
       horario, tipoContrato, salario, contacto, ofertaId, negocioid]
    );

    if (result.rowCount === 0) {
      return res.status(403).json({ mensaje: 'No autorizado o no encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al editar oferta', error });
  }
};
