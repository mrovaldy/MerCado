import { useEffect, useRef, useState, useCallback } from 'react';
import { PaperAirplaneIcon, ArrowLeftIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { io } from 'socket.io-client';
import useUsuario from '@/hooks/useUsuario'; // ✅ nuevo

const socket = io('http://localhost:5000');

export default function PanelMensajes({ conversacion, actualizarConversacion, volver }) {
  const [mensajes, setMensajes] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const mensajesEndRef = useRef(null);
  const { usuario } = useUsuario(); // ✅ usamos contexto
  const receptorId = conversacion?.otra_persona?.id;

  useEffect(() => {
    if (mensajesEndRef.current) {
      mensajesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [mensajes]);

  useEffect(() => {
    if (!socket || !receptorId) return;

    socket.on('nuevo_mensaje', (mensaje) => {
      if (mensaje.emisor_id === receptorId || mensaje.receptor_id === receptorId) {
        setMensajes(prev => [...prev, {
          ...mensaje,
          esPropio: mensaje.emisor_id === usuario.id
        }]);
      }
    });

    return () => {
      socket.off('nuevo_mensaje');
    };
  }, [receptorId, usuario?.id]);

  useEffect(() => {
    const obtenerMensajes = async () => {
      if (!receptorId) return;
      try {
        const res = await fetch(`http://localhost:5000/api/mensajes/conversacion/${receptorId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

        const data = await res.json();
        setMensajes(data.map(m => ({
          ...m,
          esPropio: m.emisor_id === usuario.id,
          editado: m.editado || false
        })));

        await fetch(`http://localhost:5000/api/mensajes/marcar-leido/${receptorId}`, {
          method: 'PUT',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
      } catch (error) {
        console.error('Error al cargar mensajes:', error);
      }
    };

    obtenerMensajes();
  }, [receptorId, usuario?.id]);

  const enviarMensaje = useCallback(async () => {
    if (!mensaje.trim() || !receptorId) return;
    try {
      await fetch('http://localhost:5000/api/mensajes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ receptorId, contenido: mensaje }),
      });

      socket.emit('mensaje_enviado', {
        emisor_id: usuario.id,
        receptor_id: receptorId,
        contenido: mensaje,
      });

      const nuevo = { id: Date.now(), contenido: mensaje, esPropio: true };
      setMensajes(prev => [...prev, nuevo]);
      setMensaje('');
      actualizarConversacion?.({ ...conversacion, id: conversacion.id || Date.now() }, true);
    } catch (err) {
      console.error('Error al enviar mensaje:', err);
    }
  }, [mensaje, receptorId, usuario?.id, actualizarConversacion, conversacion]);

  const eliminarMensaje = useCallback(async (id) => {
    if (!window.confirm('¿Eliminar este mensaje?')) return;
    try {
      await fetch(`http://localhost:5000/api/mensajes/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setMensajes(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      console.error('Error al eliminar mensaje:', err);
    }
  }, []);

  const editarMensaje = useCallback(async (id, contenidoActual) => {
    const nuevoContenido = prompt('Editar mensaje:', contenidoActual);
    if (!nuevoContenido || nuevoContenido === contenidoActual) return;
    try {
      await fetch(`http://localhost:5000/api/mensajes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ contenido: nuevoContenido }),
      });

      setMensajes(prev =>
        prev.map(m => m.id === id ? { ...m, contenido: nuevoContenido, editado: true } : m)
      );
    } catch (err) {
      console.error('Error al editar mensaje:', err);
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto relative bg-gradient-to-br from-white via-white/80 to-violet-100 backdrop-blur border border-violet-200 shadow">
      <div className="sticky top-0 z-20 bg-white/70 backdrop-blur px-4 py-3 border-b border-gray-300 shadow flex items-center gap-3">
        <button className="md:hidden text-violet-700 hover:text-violet-900" onClick={volver}>
          <ArrowLeftIcon className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-violet-700">
            {conversacion?.otra_persona?.nombrenegocio || conversacion?.otra_persona?.nombre || 'Usuario'}
          </h2>
          <p className="text-sm text-gray-500">
            {conversacion?.otra_persona?.municipio} {conversacion?.otra_persona?.provincia}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col p-3 space-y-2">
        {mensajes.map((m) => (
          <div
            key={m.id}
            className={clsx(
              'group relative max-w-[75%] px-4 py-3 rounded-lg',
              m.esPropio
                ? 'self-end bg-violet-600 text-white rounded-tl-none shadow-md'
                : 'self-start bg-white text-gray-800 border border-gray-300 rounded-tr-none shadow-sm'
            )}
          >
            <p>
              {m.contenido}
              {m.editado && <span className="text-xs italic opacity-70 ml-1">(editado)</span>}
            </p>
            {m.esPropio && (
              <span className="absolute bottom-1 right-2 text-[10px] text-gray-300">
                {m.leido ? 'Leído' : 'Enviado'}
              </span>
            )}
            {m.esPropio && (
              <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100">
                <PencilIcon
                  className="w-4 h-4 text-blue-200 hover:text-white cursor-pointer"
                  title="Editar"
                  onClick={() => editarMensaje(m.id, m.contenido)}
                />
                <TrashIcon
                  className="w-4 h-4 text-red-200 hover:text-white cursor-pointer"
                  title="Eliminar"
                  onClick={() => eliminarMensaje(m.id)}
                />
              </div>
            )}
          </div>
        ))}
        <div ref={mensajesEndRef} />
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); enviarMensaje(); }}
        className="p-4 border-t bg-white/60 backdrop-blur-md flex items-center gap-3 sticky bottom-0"
      >
        <input
          type="text"
          placeholder="Escribe tu mensaje..."
          className="flex-1 p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-violet-400"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
        <button
          type="submit"
          disabled={!mensaje.trim()}
          className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-md flex items-center gap-1 disabled:opacity-50"
        >
          <PaperAirplaneIcon className="w-5 h-5" />
          Enviar
        </button>
      </form>
    </div>
  );
}
