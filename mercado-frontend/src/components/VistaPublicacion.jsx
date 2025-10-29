import { useEffect, useState, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  HeartIcon as HeartSolid,
  ArrowLeftIcon,
  MapPinIcon,
  ShoppingBagIcon,
  HandRaisedIcon
} from '@heroicons/react/24/solid';
import { 
  HeartIcon as HeartOutline,
  ArrowLeftIcon as ArrowLeftOutline
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { useUsuario } from '../context/AuthProvider';

export default function VistaPublicacion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario, token } = useUsuario();

  const [publicacion, setPublicacion] = useState(null);
  const [interesados, setInteresados] = useState({});
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const fetchPublicacion = async () => {
      setCargando(true);
      try {
        const res = await fetch(`http://localhost:5000/api/publicaciones/${id}`);
        const data = await res.json();
        setPublicacion(data);
        if (usuario?.id) {
          await verificarIntereses(data.items || []);
        }
      } catch (error) {
        console.error('Error al cargar la publicación:', error);
      } finally {
        setCargando(false);
      }
    };

    fetchPublicacion();
  }, [id, usuario]);

  const verificarIntereses = useCallback(async (items) => {
    if (!usuario?.id) return;

    try {
      const interesesEstado = {};
      for (const item of items) {
        const res = await fetch(`http://localhost:5000/api/interacciones/item/${item.id}/usuario/${usuario.id}`);
        const data = await res.json();
        interesesEstado[item.id] = data.yaMarcado || false;
      }
      setInteresados(interesesEstado);
    } catch (error) {
      console.error('Error al verificar intereses:', error);
    }
  }, [usuario]);

  const manejarToggleInteres = async (itemId) => {
    if (!token || !usuario?.id) return navigate('/login');

    try {
      const res = await fetch('http://localhost:5000/api/interacciones', {
        method: interesados[itemId] ? 'DELETE' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ item_id: itemId })
      });

      if (res.ok || res.status === 201) {
        setInteresados((prev) => ({
          ...prev,
          [itemId]: !prev[itemId]
        }));
      }
    } catch (error) {
      console.error('Error al alternar interés:', error);
    }
  };

  const pedirDomicilio = (itemId) => {
    console.log('Pedir domicilio para el ítem', itemId);
  };

  if (cargando) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-12 h-12 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!publicacion) {
    return (
      <div className="max-w-md mx-auto px-4 py-10 text-center">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-dashed">
          <h3 className="text-lg font-semibold text-gray-800">Publicación no encontrada</h3>
          <p className="mt-2 text-gray-500">La publicación que buscas no existe o ha sido eliminada</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors"
          >
            <ArrowLeftOutline className="w-5 h-5" />
            Volver atrás
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      {/* Botón de volver */}
      <motion.button
        onClick={() => navigate(-1)}
        whileHover={{ x: -2 }}
        className="flex items-center gap-2 text-violet-600 hover:text-violet-800 mb-6"
      >
        <ArrowLeftIcon className="h-5 w-5" />
        <span className="font-medium">Volver</span>
      </motion.button>

      {/* Tarjeta principal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl bg-white/80 backdrop-blur-lg border border-white/30 shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`text-xs px-3 py-1 font-semibold rounded-full ${
                publicacion.tipopublicacion === 'vendo'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700'
              }`}>
                {publicacion.tipopublicacion === 'vendo' ? (
                  <ShoppingBagIcon className="w-4 h-4 inline mr-1" />
                ) : (
                  <HandRaisedIcon className="w-4 h-4 inline mr-1" />
                )}
                {publicacion.tipopublicacion?.toUpperCase()}
              </span>

              <Link
                to={`/perfil/${publicacion.nombrenegocio || publicacion.nombreusuario || 'cuenta'}`}
                className="flex items-center gap-2 group"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-400 to-indigo-500 flex items-center justify-center text-white font-semibold">
                  {(publicacion.nombrenegocio || publicacion.nombreusuario || 'CU').charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-violet-600">
                  {publicacion.nombrenegocio || publicacion.nombreusuario || 'Cuenta'}
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPinIcon className="w-4 h-4 text-gray-400" />
              <span>{publicacion.municipio}, {publicacion.provincia}</span>
            </div>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-5 sm:p-6 space-y-6">
          {publicacion.items?.map((item) => {
            const urlImagen = item.imagen
              ? `http://localhost:5000/${item.imagen.replace(/^\/+/, '')}`
              : null;

            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <h3 className="text-xl font-bold text-gray-900">{item.titulo}</h3>
                <p className="text-gray-600 mt-2">{item.descripcion}</p>

                {urlImagen && (
                  <div className="mt-3 rounded-lg overflow-hidden border border-gray-100">
                    <img
                      src={urlImagen}
                      alt={item.titulo}
                      className="w-full h-auto max-h-80 object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                {item.precio && (
                  <p className="text-2xl font-bold text-violet-600 mt-3">
                    {Number(item.precio).toLocaleString('es-CU', {
                      style: 'currency',
                      currency: 'CUP',
                      minimumFractionDigits: 0
                    })}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 mt-5">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => pedirDomicilio(item.id)}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-violet-700 transition-all"
                  >
                    Pedir domicilio
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => manejarToggleInteres(item.id)}
                    className={`flex-1 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
                      interesados[item.id]
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {interesados[item.id] ? (
                      <HeartSolid className="w-5 h-5 text-red-500" />
                    ) : (
                      <HeartOutline className="w-5 h-5" />
                    )}
                    <span>Me interesa</span>
                  </motion.button>
                </div>
              </motion.div>
            );
          })}

          {publicacion.direccion && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 text-gray-500" />
                Dirección
              </h4>
              <p className="text-gray-600 mt-1">{publicacion.direccion}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}