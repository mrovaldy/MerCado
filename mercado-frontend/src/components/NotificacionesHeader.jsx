import { useEffect, useRef, useState } from 'react';
import { BellIcon } from '@heroicons/react/24/outline';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';
import { jwtDecode } from 'jwt-decode';

const socket = io('http://localhost:5000');

export default function NotificacionesHeader() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [contador, setContador] = useState(0);
  const [abierto, setAbierto] = useState(false);
  const refCaja = useRef(null);

  // Obtener el ID del usuario desde el token
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = jwtDecode(token);
      const usuarioId = decoded.id;

      socket.emit('unirse', usuarioId); // Unirse a su sala personal

      socket.on('contador_notificaciones_actualizado', () => {
        cargarContador();
      });
    }

    return () => {
      socket.off('contador_notificaciones_actualizado');
    };
  }, []);

  const cargarContador = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notificaciones/nuevas', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setContador(data.nuevas);
    } catch (err) {
      console.error('❌ Error al obtener contador de notificaciones:', err);
    }
  };

  const cargarNotificaciones = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notificaciones', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setNotificaciones(data);
    } catch (err) {
      toast.error('Error al cargar notificaciones');
    }
  };

  const marcarComoLeidas = async () => {
    try {
      await fetch('http://localhost:5000/api/notificaciones/marcar-leidas', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setContador(0);
    } catch (err) {
      console.error('❌ Error al marcar como leídas:', err);
    }
  };

  const manejarClick = async () => {
    if (!abierto) {
      await cargarNotificaciones();
      await marcarComoLeidas();
    }
    setAbierto(!abierto);
  };

  useEffect(() => {
    cargarContador();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (refCaja.current && !refCaja.current.contains(event.target)) {
        setAbierto(false);
      }
    };

    if (abierto) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [abierto]);

  return (
    <div className="relative" ref={refCaja}>
      <button onClick={manejarClick} className="relative">
        <BellIcon className="w-6 h-6 text-gray-700" />
        {contador > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs px-1.5 rounded-full">
            {contador}
          </span>
        )}
      </button>

      <div
        className={`absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto border border-gray-200 rounded-lg shadow-xl z-50
        bg-white/70 backdrop-blur-md transition-all duration-300 transform ${
          abierto ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-3 border-b text-sm font-semibold text-violet-700">Notificaciones</div>
        {notificaciones.length === 0 ? (
          <div className="p-4 text-sm text-gray-500">No tienes notificaciones nuevas.</div>
        ) : (
          <ul className="divide-y">
            {notificaciones.map((n) => (
              <li key={n.id} className="p-3 text-sm text-gray-700 hover:bg-gray-50 transition">
                {n.referencia_id ? (
                  <Link to={`/publicacion/${n.referencia_id}`} className="hover:underline text-violet-700">
                    {n.mensaje}
                  </Link>
                ) : (
                  <span>{n.mensaje}</span>
                )}
                <p className="text-xs text-gray-400">{new Date(n.fecha).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
