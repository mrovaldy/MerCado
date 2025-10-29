const { validationResult } = require('express-validator');
const inventarioService = require('../services/inventarioService');

exports.crearProducto = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const negocioid = req.usuario.id;
  const { nombre, categoria, cantidad, precio, unidad, descripcion } = req.body;
  const imagen = req.file ? req.file.filename : null;

  try {
    const nuevoId = await inventarioService.insertarProducto({
      negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, imagen
    });
    res.json({ id: nuevoId, mensaje: 'Producto creado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al guardar producto' });
  }
};

exports.obtenerInventario = async (req, res) => {
  const negocioid = req.usuario.id;
  try {
    const productos = await inventarioService.obtenerPorNegocio(negocioid);
    res.json(productos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener inventario' });
  }
};



// Obtener inventario público para perfil
exports.obtenerInventarioPublico = async (req, res) => {
    try {
      const { id } = req.params; // puede ser nombreusuario o nombrenegocio
      const { page = 1, q = '' } = req.query;
  
      // Buscar ID interno desde identificador público
      const usuario = await inventarioService.buscarUsuarioPorIdentificador(id);
      if (!usuario) {
        return res.status(404).json({ error: 'Cuenta no encontrada' });
      }
  
      // Parsear página como entero
      const paginaNumero = parseInt(page);
      const inventario = await inventarioService.obtenerInventarioPorUsuario(usuario.id, paginaNumero, 10, q);
  
      res.json({ items: inventario });
    } catch (error) {
      console.error('Error al obtener inventario público:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  };
  


exports.eliminarProducto = async (req, res) => {
  const negocioid = req.usuario.id;
  const id = req.params.id;

  try {
    const eliminado = await inventarioService.eliminarProducto(id, negocioid);
    if (!eliminado) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};

exports.editarProducto = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const negocioid = req.usuario.id;
  const id = req.params.id;
  const { nombre, categoria, cantidad, precio, unidad, descripcion } = req.body;
  const imagen = req.file ? req.file.filename : null;

  try {
    const actualizado = await inventarioService.actualizarProducto({
      id, negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, imagen
    });

    if (!actualizado) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ mensaje: 'Producto actualizado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
};
