import { useEffect, useState, useCallback } from 'react';
import { useUsuario } from '../../../context/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  HeartIcon as HeartSolid, 
  HeartIcon as HeartOutline,
  ShoppingCartIcon,
  TruckIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function TarjetaInventarioPublico({ producto, index = 0 }) {
  const { token, usuario } = useUsuario();
  const navigate = useNavigate();
  const [interesado, setInteresado] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const urlImagen = producto.imagen
    ? `http://localhost:5000/uploads/inventario/${producto.imagen}`
    : null;

  const verificarInteres = useCallback(async () => {
    if (!usuario || !producto.id) return;
    try {
      const res = await fetch(`http://localhost:5000/api/interacciones-inventario/verificar/${producto.id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setInteresado(data.meInteresa || false);
    } catch (error) {
      console.error('Error al verificar interés:', error);
    }
  }, [producto.id, usuario, token]);

  useEffect(() => {
    verificarInteres();
  }, [verificarInteres]);

  const manejarToggleInteres = async () => {
    if (!token || !usuario) return navigate('/login');

    const url = 'http://localhost:5000/api/interacciones-inventario';
    const method = interesado ? 'DELETE' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ item_id: producto.id })
      });

      if (res.ok) {
        setInteresado(!interesado);
        toast.success(interesado ? 'Interés retirado' : '¡Producto guardado en tus intereses!');
      } else {
        toast.error('Error al actualizar interés');
      }
    } catch (error) {
      toast.error('Error de conexión');
      console.error(error);
    }
  };

  const handlePedirDomicilio = () => {
    toast.info('Pronto podrás solicitar este producto a domicilio', {
      description: 'Estamos trabajando en esta funcionalidad'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200"
    >
      <div className="p-4 flex flex-col sm:flex-row gap-4">
        {/* Imagen del producto */}
        <div className="relative w-full sm:w-32 h-32 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
          {urlImagen ? (
            <img 
              src={urlImagen} 
              alt={producto.nombre} 
              className="w-full h-full object-cover transition-transform duration-300"
              style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
            />
          ) : (
            <div className="flex flex-col items-center text-gray-400">
              <PhotoIcon className="w-8 h-8" />
              <span className="text-xs mt-1">Sin imagen</span>
            </div>
          )}
        </div>

        {/* Detalles del producto */}
        <div className="flex-1 flex flex-col">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{producto.nombre}</h3>
              <p className="text-sm text-gray-500 mt-1">{producto.descripcion}</p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              #{index + 1}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            <div>
              <p className="text-gray-500">Cantidad</p>
              <p className="font-medium">{producto.cantidad ?? '-'}</p>
            </div>
            <div>
              <p className="text-gray-500">Precio</p>
              <p className="font-medium text-violet-700">
                ${parseFloat(producto.precio).toLocaleString('es-ES', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Unidad</p>
              <p className="font-medium">{producto.unidad || '-'}</p>
            </div>
          </div>

          {/* Acciones */}
          <div className="mt-4 flex gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={manejarToggleInteres}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                interesado 
                  ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {interesado ? (
                <HeartSolid className="w-5 h-5 text-red-500" />
              ) : (
                <HeartOutline className="w-5 h-5" />
              )}
              {interesado ? 'Quitar' : 'Interesado'}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handlePedirDomicilio}
              className="flex items-center gap-1 px-3 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-sm font-medium"
            >
              <TruckIcon className="w-5 h-5" />
              Pedir
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}