import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutline, ChatBubbleLeftIcon, ShareIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function TarjetaAcciones({
  pub,
  contador,
  yaMarcadoInteres,
  mostrarComentarios,
  setMostrarComentarios,
  cargarComentarios,
  estaAutenticado,
  navigate,
  setContador,
  setYaMarcadoInteres,
  token,
  usuario
}) {
  const manejarToggleInteres = async (e) => {
    e.stopPropagation();
    if (!estaAutenticado) return navigate('/login');

    const cuerpo = { publicacionId: pub.id, tipo: 'interes', usuarioId: usuario?.id };

    try {
      const res = await fetch('http://localhost:5000/api/interacciones-global', {
        method: yaMarcadoInteres ? 'DELETE' : 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(cuerpo)
      });

      if (res.ok || res.status === 201) {
        setContador(prev => ({
          ...prev,
          interes: yaMarcadoInteres ? Math.max(0, prev.interes - 1) : prev.interes + 1
        }));
        setYaMarcadoInteres(!yaMarcadoInteres);
      }
    } catch (error) {
      console.error('Error al alternar "Me interesa":', error);
    }
  };

  const manejarToggleComentarios = (e) => {
    e.stopPropagation();
    if (!mostrarComentarios) cargarComentarios();
    setMostrarComentarios(!mostrarComentarios);
  };

  const manejarCompartir = async (e) => {
    e.stopPropagation();
    try {
      if (navigator.share) {
        await navigator.share({
          title: pub.items?.[0]?.titulo || 'Publicación',
          text: `Mira esta publicación en ${pub.nombrenegocio || pub.nombreusuario || 'Marketplace'}`,
          url: `${window.location.origin}/publicacion/${pub.id}`
        });
        setContador(prev => ({ ...prev, compartido: prev.compartido + 1 }));
      } else {
        navigator.clipboard.writeText(`${window.location.origin}/publicacion/${pub.id}`);
        alert('Enlace copiado al portapapeles');
      }
    } catch (err) {
      console.log('Error al compartir:', err);
    }
  };

  return (
    <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
      <div className="flex gap-x-4 text-gray-500">
        <button 
          onClick={manejarToggleInteres} 
          className="flex items-center gap-1 group transition-colors duration-200"
        >
          <motion.div whileTap={{ scale: 1.2 }}>
            {yaMarcadoInteres ? (
              <HeartSolid className="w-5 h-5 text-red-500" />
            ) : (
              <HeartOutline className="w-5 h-5 group-hover:text-red-500" />
            )}
          </motion.div>
          <span className="text-sm font-medium text-gray-700">{contador.interes}</span>
        </button>

        <button 
          onClick={manejarToggleComentarios} 
          className="flex items-center gap-1 group transition-colors duration-200"
        >
          <ChatBubbleLeftIcon className="w-5 h-5 group-hover:text-purple-500" />
          <span className="text-sm font-medium text-gray-700">{contador.comentario}</span>
        </button>

        <button 
          onClick={manejarCompartir} 
          className="flex items-center gap-1 group transition-colors duration-200"
        >
          <ShareIcon className="w-5 h-5 group-hover:text-purple-500" />
          <span className="text-sm font-medium text-gray-700">{contador.compartido}</span>
        </button>
      </div>

      <button
        onClick={() => navigate(`/publicacion/${pub.id}`)}
        className="text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors"
      >
        Ver detalles
      </button>
    </div>
  );
}