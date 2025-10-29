import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { TrashIcon, ChatBubbleLeftIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

export default function SolicitudesRecibidas() {
  const [solicitudes, setSolicitudes] = useState([]);

  useEffect(() => {
    const fetchSolicitudes = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/solicitudes-empleo/recibidas', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await res.json();
        setSolicitudes(data);
      } catch (error) {
        toast.error('Error al cargar las solicitudes');
      }
    };

    fetchSolicitudes();
  }, []);

  const eliminarSolicitud = async (id) => {
    const confirmar = confirm('¿Eliminar esta solicitud?');
    if (!confirmar) return;

    try {
      const res = await fetch(`http://localhost:5000/api/solicitudes-empleo/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!res.ok) throw new Error('No se pudo eliminar');
      setSolicitudes(solicitudes.filter((s) => s.id !== id));
      toast.success('Solicitud eliminada');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4">Solicitudes Recibidas</h3>

      {solicitudes.length === 0 ? (
        <p className="text-gray-500">Aún no has recibido solicitudes.</p>
      ) : (
        <ul className="space-y-4">
          {solicitudes.map((solicitud) => (
            <li
              key={solicitud.id}
              className="bg-white border rounded-lg p-4 shadow-sm relative"
            >
              {/* Ícono eliminar */}
              <button
                onClick={() => eliminarSolicitud(solicitud.id)}
                className="absolute top-3 right-3 text-red-600 hover:text-red-800"
                title="Eliminar solicitud"
              >
                <TrashIcon className="h-5 w-5" />
              </button>

              {/* Info del postulante */}
              <p className="text-violet-700 font-semibold mb-1">
                {solicitud.titulo}
              </p>
              <p className="text-sm text-gray-600">
                <Link
                  to={`/perfil/${solicitud.usuario_id}`}
                  className="text-violet-600 hover:underline"
                >
                  {solicitud.nombre}
                </Link>{' '}
                • {solicitud.email}
              </p>
              <p className="text-gray-700 mt-2">{solicitud.mensaje || 'Sin mensaje adjunto.'}</p>
              <p className="text-sm text-gray-400 mt-1">
                {new Date(solicitud.fecha).toLocaleString()}
              </p>

              {/* Acciones */}
              <div className="flex gap-3 mt-4">
                <button className="flex items-center gap-1 text-sm text-violet-700 hover:underline">
                  <ChatBubbleLeftIcon className="h-4 w-4" />
                  Mandar mensaje
                </button>
                <button className="flex items-center gap-1 text-sm text-violet-700 hover:underline">
                  <EnvelopeIcon className="h-4 w-4" />
                  Contactar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}