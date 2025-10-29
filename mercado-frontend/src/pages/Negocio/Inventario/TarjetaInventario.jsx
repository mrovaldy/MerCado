import { TrashIcon, PencilIcon } from '@heroicons/react/24/outline';
import { useUsuario } from '../../../context/AuthProvider'; // si usas contexto
import { toast } from 'sonner';

export default function TarjetaInventario({
  producto,
  index = 0,
  indiceInicio = 0,
  productosSeleccionados = [],
  toggleSeleccion,
  setProductoEnEdicion,
  setMostrarFormulario,
  setNuevoProducto,
  eliminarProducto,
  esPublico = false
}) {
  const urlImagen = producto.imagen
    ? `http://localhost:5000/uploads/inventario/${producto.imagen}`
    : null;

  const { token } = useUsuario(); // usar token si necesario

  const handleMeInteresa = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/interacciones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          tipo: 'me_interesa',
          itemInventarioId: producto.id
        })
      });
      if (res.ok) toast.success('Marcado como interesante');
      else toast.error('No se pudo marcar');
    } catch (err) {
      toast.error('Error de red');
    }
  };

  const handlePedirDomicilio = () => {
    toast.info('Lógica de pedir domicilio aún no implementada aquí');
  };

  return (
    <tr className="border-t border-gray-200 hover:bg-gray-50 transition-colors duration-150">
      {/* Checkbox (solo en modo dashboard) */}
      {!esPublico && (
        <td className="py-2 px-4 text-center">
          <input
            type="checkbox"
            checked={productosSeleccionados.includes(producto.id)}
            onChange={() => toggleSeleccion(producto.id)}
            className="form-checkbox h-4 w-4 text-violet-600 rounded focus:ring-violet-500"
          />
        </td>
      )}

      <td className="py-2 px-4">{indiceInicio + index + 1}</td>

      <td className="py-2 px-4 flex items-center gap-2">
        <div className="w-12 h-12 rounded overflow-hidden bg-gray-100 border border-gray-300 flex items-center justify-center">
          {urlImagen ? (
            <img src={urlImagen} alt="producto" className="object-cover w-full h-full" />
          ) : (
            <span className="text-gray-400 text-xs">Sin imagen</span>
          )}
        </div>
        <span className="font-medium text-gray-800">{producto.nombre}</span>
      </td>

      <td className="py-2 px-4 text-gray-600">{producto.categoria || '-'}</td>
      <td className="py-2 px-4">{producto.cantidad}</td>
      <td className="py-2 px-4 font-semibold text-gray-700">
        ${parseFloat(producto.precio).toLocaleString('es-ES', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}
      </td>
      <td className="py-2 px-4 text-gray-600">{producto.unidad || '-'}</td>

      {/* Acciones */}
      <td className="py-2 px-4 flex justify-center items-center gap-3">
        {esPublico ? (
          <>
            <button
              onClick={handleMeInteresa}
              className="text-sm text-violet-600 font-semibold hover:underline"
            >
              Me interesa
            </button>
            <button
              onClick={handlePedirDomicilio}
              className="text-sm text-green-600 font-semibold hover:underline"
            >
              Pedir domicilio
            </button>
          </>
        ) : (
          <>
            <PencilIcon
              onClick={() => {
                setProductoEnEdicion(producto);
                setMostrarFormulario(true);
                setNuevoProducto(producto);
              }}
              className="h-5 w-5 text-blue-600 cursor-pointer hover:text-blue-800 transition-colors duration-200"
              title="Editar producto"
            />
            <TrashIcon
              onClick={() => eliminarProducto(producto.id)}
              className="h-5 w-5 text-red-600 cursor-pointer hover:text-red-800 transition-colors duration-200"
              title="Eliminar producto"
            />
          </>
        )}
      </td>
    </tr>
  );
}
