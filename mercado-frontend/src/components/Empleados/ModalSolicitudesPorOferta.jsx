import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function ModalSolicitudesPorOferta({ ofertaId, isOpen, onClose }) {
  const [solicitudes, setSolicitudes] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    const fetchSolicitudes = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/solicitudes-empleo/por-oferta/${ofertaId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        const data = await res.json();
        setSolicitudes(data);
      } catch (error) {
        toast.error('Error al cargar solicitudes');
      }
    };

    fetchSolicitudes();
  }, [isOpen, ofertaId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h3 className="text-xl font-bold mb-4">Postulaciones recibidas</h3>
        <button onClick={onClose} className="text-sm text-gray-500 absolute top-4 right-6 hover:text-gray-700">
          Cerrar
        </button>

        {solicitudes.length === 0 ? (
          <p className="text-gray-500">No hay postulaciones para esta oferta aún.</p>
        ) : (
          <ul className="space-y-3 mt-3">
            {solicitudes.map((sol) => (
              <li key={sol.id} className="border p-3 rounded">
                <p className="font-semibold text-violet-700">{sol.nombre} • {sol.email}</p>
                <p className="text-gray-700">{sol.mensaje || 'Sin mensaje.'}</p>
                <p className="text-sm text-gray-400">{new Date(sol.fecha).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
