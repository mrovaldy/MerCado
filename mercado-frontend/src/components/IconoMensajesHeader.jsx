import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function IconoMensajesHeader() {
  const [noLeidos, setNoLeidos] = useState(0);

  const usuario = JSON.parse(localStorage.getItem('usuario'));

  const obtenerNoLeidos = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/mensajes/no-leidos', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setNoLeidos(data.total || 0);
    } catch (error) {
      console.error('Error al obtener mensajes no leídos:', error);
    }
  };

  useEffect(() => {
    obtenerNoLeidos();

    if (usuario?.id) {
      socket.emit('unirse', usuario.id);
    }

    // Escuchar nuevos mensajes y actualizar el contador
    socket.on('nuevo_mensaje', () => {
      obtenerNoLeidos();
    });

    return () => {
      socket.off('nuevo_mensaje');
    };
  }, []);

  return (
    <Link
      to="/mensajes"
      className="relative hover:text-violet-600 flex items-center gap-1"
      title="Mensajes"
    >
      <MessageCircle size={20} />
      {noLeidos > 0 && (
        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full animate-bounce">
          {noLeidos}
        </span>
      )}
    </Link>
  );
}
