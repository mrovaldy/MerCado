import { useEffect, useState } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'sonner';
import TarjetaInventario from './TarjetaInventario';

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 20;
  const [valorTotal, setValorTotal] = useState(0);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [productoEnEdicion, setProductoEnEdicion] = useState(null);
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '', categoria: '', cantidad: 0, precio: '', unidad: '', descripcion: '', imagen: null
  });
  

  const token = localStorage.getItem('token');

  const calcularValorTotal = (productosCalculados) => {
    const total = productosCalculados.reduce((acc, p) => {
      const precio = parseFloat(p.precio) || 0;
      const cantidad = parseInt(p.cantidad) || 0;
      return acc + (precio * cantidad);
    }, 0);
    setValorTotal(total);
  };

  const obtenerInventario = async () => {
    try {
      const respuesta = await axios.get('http://localhost:5000/api/inventario', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProductos(respuesta.data);
      calcularValorTotal(respuesta.data);
    } catch (error) {
      console.error('Error al obtener el inventario:', error);
      toast.error('Error al cargar el inventario.');
    }
  };

  useEffect(() => { obtenerInventario(); }, []);

  const handleChange = (e) => {
    setNuevoProducto({ ...nuevoProducto, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('nombre', nuevoProducto.nombre);
      formData.append('categoria', nuevoProducto.categoria);
      formData.append('cantidad', nuevoProducto.cantidad);
      formData.append('precio', nuevoProducto.precio);
      formData.append('unidad', nuevoProducto.unidad);
      formData.append('descripcion', nuevoProducto.descripcion);
      if (nuevoProducto.imagen) {
        formData.append('imagen', nuevoProducto.imagen);
      }
  
      if (productoEnEdicion) {
        await axios.put(
          `http://localhost:5000/api/inventario/${productoEnEdicion.id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data'
            }
          }
        );
        toast.success('Producto actualizado correctamente.');
      } else {
        await axios.post(
          'http://localhost:5000/api/inventario/crear',
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data'
            }
          }
        );
        toast.success('Producto agregado correctamente.');
      }
  
      setNuevoProducto({
        nombre: '', categoria: '', cantidad: 0, precio: '', unidad: '', descripcion: '', imagen: null
      });
      
      setMostrarFormulario(false);
      setProductoEnEdicion(null);
      await obtenerInventario();
    } catch (error) {
      console.error('Error al guardar producto:', error.response?.data || error.message);
      toast.error('Error al guardar el producto.');
    }
  };
  

  const eliminarProducto = async (id) => {
    toast.warning('¿Estás seguro de que quieres eliminar este producto?', {
      action: {
        label: 'Eliminar',
        onClick: async () => {
          try {
            await axios.delete(`http://localhost:5000/api/inventario/${id}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            await obtenerInventario();
            toast.success('Producto eliminado correctamente.');
          } catch (error) {
            console.error('Error al eliminar producto:', error.response?.data || error.message);
            toast.error('Error al eliminar el producto.');
          }
        },
      },
      cancel: {
        label: 'Cancelar',
        onClick: () => toast.info('Eliminación cancelada.'),
      }
    });
  };

  const toggleSeleccion = (id) => {
    setProductosSeleccionados(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const publicarInventario = async (esPromocion = false) => {
    const items = productos.filter(p => productosSeleccionados.includes(p.id)).map(p => ({
      titulo: p.nombre,
      descripcion: p.descripcion,
      precio: p.precio
    }));

    if (items.length === 0) {
      toast.info('Selecciona al menos un producto para publicar.');
      return;
    }

    const tieneDescripcionVacia = items.some(item => !item.descripcion || item.descripcion.trim() === '');
    if (tieneDescripcionVacia) {
      toast.error('Error al crear la publicación. Asegúrate de que la descripción no esté vacía y vuelve a intentar.');
      return;
    }

    const formData = new FormData();
    formData.append('tipopublicacion', 'vendo');
    formData.append('items', JSON.stringify(items));
    if (esPromocion) formData.append('es_promocion', true);

    try {
      await axios.post('http://localhost:5000/api/publicaciones', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProductosSeleccionados([]);
      toast.success('Publicación creada correctamente.');
    } catch (err) {
      console.error('Error al publicar:', err);
      toast.error('Error al crear la publicación.');
    }
  };

  const productosFiltrados = productos.filter((p) =>
    (p.nombre + p.categoria).toLowerCase().includes(busqueda.toLowerCase())
  );
  const indiceInicio = (paginaActual - 1) * productosPorPagina;
  const productosPagina = productosFiltrados.slice(indiceInicio, indiceInicio + productosPorPagina);
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

  return (
    <div className="p-4">
      <Toaster richColors position="top-right" />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <h1 className="text-2xl font-bold text-violet-700">Inventario</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => publicarInventario(false)} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Publicar como publicación</button>
          <button onClick={() => publicarInventario(true)} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Publicar como promoción</button>
          <button onClick={() => {
            setMostrarFormulario(!mostrarFormulario);
            setProductoEnEdicion(null);
            setNuevoProducto({ nombre: '', categoria: '', cantidad: 0, precio: '', unidad: '', descripcion: '' });
          }} className="bg-violet-700 text-white px-3 py-1 rounded hover:bg-violet-800">
            {mostrarFormulario ? 'Cancelar' : '+ Agregar producto'}
          </button>
        </div>
      </div>

      <input type="text" placeholder="Buscar por nombre o categoría..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="mb-4 p-2 border border-gray-300 rounded-md w-full md:w-1/2" />

      {mostrarFormulario && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg mb-6 grid gap-4 md:grid-cols-2">
          <input type="text" name="nombre" placeholder="Nombre" value={nuevoProducto.nombre} onChange={handleChange} required className="border border-gray-300 p-2 rounded-md" />
          <input type="text" name="categoria" placeholder="Categoría" value={nuevoProducto.categoria} onChange={handleChange} className="border border-gray-300 p-2 rounded-md" />
          <input type="number" name="cantidad" placeholder="Cantidad" value={nuevoProducto.cantidad} onChange={handleChange} min="0" className="border border-gray-300 p-2 rounded-md" />
          <input type="number" name="precio" placeholder="Precio" value={nuevoProducto.precio} onChange={handleChange} required step="0.01" className="border border-gray-300 p-2 rounded-md" />
          <input type="text" name="unidad" placeholder="Unidad" value={nuevoProducto.unidad} onChange={handleChange} className="border border-gray-300 p-2 rounded-md" />
          <textarea name="descripcion" placeholder="Descripción" value={nuevoProducto.descripcion} onChange={handleChange} className="border border-gray-300 p-2 rounded-md col-span-2 min-h-[80px]" />
         <input
  type="file"
  accept="image/*"
  name="imagen"
  onChange={async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Convertir HEIC a JPEG si es necesario
    if (file.type === 'image/heic' || file.name.endsWith('.HEIC')) {
      toast.error('Formato HEIC no soportado. Por favor convierte tu imagen a JPG o PNG.');
      return;
    }

    setNuevoProducto(prev => ({ ...prev, imagen: file }));
  }}
/>


          <button type="submit" className="bg-violet-600 text-white py-2 rounded-md col-span-2 hover:bg-violet-800">Guardar producto</button>
        </form>
      )}

      <div className="text-right mb-4 text-violet-800 font-semibold text-lg">
        Valor total del inventario: <span className="text-2xl">${valorTotal.toLocaleString()}</span>
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="text-center text-gray-600 py-8">No hay productos en el inventario o no se encontraron resultados para tu búsqueda.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-md">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-violet-100 text-violet-700 uppercase tracking-wider">
              <tr>
                <th className="py-2 px-4 text-center w-[4%]"></th>
                <th className="py-2 px-4 text-left w-[5%]">#</th>
                <th className="py-2 px-4 text-left w-[25%]">Nombre</th>
                <th className="py-2 px-4 text-left w-[15%]">Categoría</th>
                <th className="py-2 px-4 text-left w-[10%]">Cantidad</th>
                <th className="py-2 px-4 text-left w-[15%]">Precio</th>
                <th className="py-2 px-4 text-left w-[10%]">Unidad</th>
                <th className="py-2 px-4 text-center w-[16%]">Acciones</th>
              </tr>
            </thead>
            <tbody className="align-middle">
              {productosPagina.map((producto, index) => (
                <TarjetaInventario
                  key={producto.id}
                  producto={producto}
                  index={index}
                  indiceInicio={indiceInicio}
                  productosSeleccionados={productosSeleccionados}
                  toggleSeleccion={toggleSeleccion}
                  setProductoEnEdicion={setProductoEnEdicion}
                  setMostrarFormulario={setMostrarFormulario}
                  setNuevoProducto={setNuevoProducto}
                  eliminarProducto={eliminarProducto}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-center items-center mt-8 space-x-3">
        <button
          disabled={paginaActual === 1}
          onClick={() => setPaginaActual(paginaActual - 1)}
          className="px-4 py-2 rounded-md bg-violet-200 text-violet-800 hover:bg-violet-300 disabled:opacity-50"
        >
          Anterior
        </button>
        <span className="px-3 py-1 font-semibold text-gray-700">
          Página {paginaActual} de {totalPaginas}
        </span>
        <button
          disabled={paginaActual === totalPaginas}
          onClick={() => setPaginaActual(paginaActual + 1)}
          className="px-4 py-2 rounded-md bg-violet-200 text-violet-800 hover:bg-violet-300 disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
