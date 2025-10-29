const pool = require('../db/database');

const obtenerMiPerfil = async (req, res) => {
  try {
    const { id } = req.usuario; // el id viene del token JWT

    const resultado = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Perfil no encontrado' });
    }

    res.json({ usuario: resultado.rows[0] }); // aquí devolvemos al frontend
  } catch (error) {
    console.error('❌ Error al obtener perfil desde token:', error);
    res.status(500).json({ error: 'Error al obtener perfil.' });
  }
};



const seguirCuenta = async (req, res) => {
  const seguidorId = req.usuario.id;
  const { seguidoId } = req.body;

  try {
    await pool.query(
      `INSERT INTO seguimientos (seguidor_id, seguido_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [seguidorId, seguidoId]
    );

    const result = await pool.query('SELECT nombre FROM usuarios WHERE id = $1', [seguidorId]);
    const nombreUsuario = result.rows[0]?.nombre || 'Un usuario';

    await pool.query(
      `INSERT INTO notificaciones (usuario_id, tipo, mensaje)
       VALUES ($1, 'seguimiento', $2)`,
      [seguidoId, `¡${nombreUsuario} comenzó a seguirte!`]
    );

    res.json({ mensaje: 'Siguiendo con éxito' });
  } catch (error) {
    console.error('Error al seguir:', error);
    res.status(500).json({ mensaje: 'Error al seguir' });
  }
};

const dejarDeSeguir = async (req, res) => {
  const seguidorId = req.usuario.id;
  const { seguidoId } = req.params;

  try {
    await pool.query(
      `DELETE FROM seguimientos WHERE seguidor_id = $1 AND seguido_id = $2`,
      [seguidorId, seguidoId]
    );
    res.json({ mensaje: 'Has dejado de seguir esta cuenta' });
  } catch (error) {
    console.error('Error al dejar de seguir:', error);
    res.status(500).json({ mensaje: 'Error al dejar de seguir' });
  }
};

const declararseCliente = async (req, res) => {
  const clienteId = req.usuario.id;
  const { negocioid } = req.body;

  try {
    await pool.query(
      `INSERT INTO clientes_comerciales (cliente_id, negocio_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [clienteId, negocioid]
    );

    const result = await pool.query('SELECT nombre FROM usuarios WHERE id = $1', [clienteId]);
    const nombreCliente = result.rows[0]?.nombre || 'Un usuario';

    await pool.query(
      `INSERT INTO notificaciones (usuario_id, tipo, mensaje)
       VALUES ($1, 'cliente', $2)`,
      [negocioid, `¡${nombreCliente} se ha declarado cliente habitual de tu negocio!`]
    );

    res.json({ mensaje: 'Ahora eres cliente habitual' });
  } catch (error) {
    console.error('Error cliente:', error);
    res.status(500).json({ mensaje: 'Error al declararse cliente' });
  }
};

const cancelarCliente = async (req, res) => {
  const clienteId = req.usuario.id;
  const { negocioid } = req.params;

  try {
    await pool.query(
      `DELETE FROM clientes_comerciales WHERE cliente_id = $1 AND negocio_id = $2`,
      [clienteId, negocioid]
    );
    res.json({ mensaje: 'Ya no eres cliente de esta cuenta' });
  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    res.status(500).json({ mensaje: 'Error al cancelar la relación' });
  }
};

const obtenerCuentasSeguidas = async (req, res) => {
  const usuarioId = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT u.id, u.nombre, u.nombreNegocio, u.tipo, u.provincia, u.municipio
      FROM seguimientos s
      JOIN usuarios u ON s.seguido_id = u.id
      WHERE s.seguidor_id = $1
    `, [usuarioId]);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener cuentas seguidas:', error);
    res.status(500).json({ mensaje: 'Error al cargar las cuentas seguidas' });
  }
};

const obtenerProveedores = async (req, res) => {
  const usuarioId = req.usuario.id;

  try {
    const { rows } = await pool.query(`
      SELECT u.id, u.nombreNegocio, u.nombre, u.tipo, u.provincia, u.municipio
      FROM clientes_comerciales c
      JOIN usuarios u ON c.negocio_id = u.id
      WHERE c.cliente_id = $1
    `, [usuarioId]);

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener proveedores:', error);
    res.status(500).json({ mensaje: 'Error al cargar proveedores' });
  }
};

const obtenerPerfil = async (req, res) => {
    const { identificador } = req.params;
    const usuarioLogueado = req.usuario?.id;
  
    try {
      const esNumero = /^\d+$/.test(identificador);
  
      const queryUsuario = esNumero
        ? `SELECT id, nombre, tipo, nombreNegocio, tipoNegocio, provincia, municipio, descripcion, direccion
             FROM usuarios
             WHERE id = $1`
        : `SELECT id, nombre, tipo, nombreNegocio, tipoNegocio, provincia, municipio, descripcion, direccion
             FROM usuarios
             WHERE LOWER(nombre) = LOWER($1) OR LOWER(nombreNegocio) = LOWER($1)`;
  
      const resultUsuario = await pool.query(queryUsuario, [identificador]);
  
      if (resultUsuario.rows.length === 0) {
        return res.status(404).json({ error: 'Perfil no encontrado' });
      }
  
      const perfil = resultUsuario.rows[0];
  
      // 🔹 Obtener las últimas 5 publicaciones con sus ítems
      const resultPublicaciones = await pool.query(
        `SELECT p.id AS publicacion_id, p.fecha, p.es_promocion, p.es_anuncio
         FROM publicaciones p
         WHERE p.negocioid = $1
         ORDER BY p.fecha DESC
         LIMIT 5`,
        [perfil.id]
      );
  
      const publicaciones = [];
  
      for (const pub of resultPublicaciones.rows) {
        const resultItems = await pool.query(
          `SELECT titulo, descripcion, precio, imagen
           FROM items_publicacion
           WHERE publicacion_id = $1`,
          [pub.publicacion_id]
        );
  
        publicaciones.push({
          id: pub.publicacion_id,
          fecha: pub.fecha,
          es_promocion: pub.es_promocion,
          es_anuncio: pub.es_anuncio,
          items: resultItems.rows,
        });
      }
  
      // 🔹 Verificar si el usuario actual sigue o es cliente
      let siguiendo = false;
      let esCliente = false;
  
      if (usuarioLogueado && usuarioLogueado !== perfil.id) {
        const resSeg = await pool.query(
          'SELECT 1 FROM seguimientos WHERE seguidor_id = $1 AND seguido_id = $2',
          [usuarioLogueado, perfil.id]
        );
        siguiendo = resSeg.rowCount > 0;
  
        const resCli = await pool.query(
          'SELECT 1 FROM clientes_comerciales WHERE cliente_id = $1 AND negocio_id = $2',
          [usuarioLogueado, perfil.id]
        );
        esCliente = resCli.rowCount > 0;
      }
  
      // 🔹 Contadores
      const { rows: totalSeguidores } = await pool.query(
        'SELECT COUNT(*) FROM seguimientos WHERE seguido_id = $1',
        [perfil.id]
      );
  
      const { rows: totalClientes } = await pool.query(
        'SELECT COUNT(*) FROM clientes_comerciales WHERE negocio_id = $1',
        [perfil.id]
      );
  
      res.json({
        ...perfil,
        publicaciones,
        siguiendo,
        esCliente,
        totalSeguidores: parseInt(totalSeguidores[0].count),
        totalClientes: parseInt(totalClientes[0].count),
      });
  
    } catch (error) {
      console.error('Error al obtener perfil:', error);
      res.status(500).json({ error: 'Error en el servidor' });
    }
  };

  const obtenerCuentaPorNombre = async (req, res) => {
    const { nombre } = req.params;
  
    try {
      const resultado = await pool.query(
        `SELECT id, nombre, nombrenegocio, tipo FROM usuarios 
         WHERE LOWER(nombre) = LOWER($1) OR LOWER(nombrenegocio) = LOWER($1) 
         LIMIT 1`,
        [nombre]
      );
  
      if (resultado.rows.length === 0) {
        return res.status(404).json({ error: 'Cuenta no encontrada' });
      }
  
      return res.json({ usuario: resultado.rows[0] });
    } catch (error) {
      console.error('Error al obtener cuenta por nombre:', error);
      return res.status(500).json({ error: 'Error al buscar la cuenta' });
    }
  };
  
  
  
module.exports = {
  obtenerMiPerfil,
  seguirCuenta,
  dejarDeSeguir,
  declararseCliente,
  cancelarCliente,
  obtenerCuentasSeguidas,
  obtenerProveedores,
  obtenerPerfil,
  obtenerCuentaPorNombre
};
