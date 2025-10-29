import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function HistorialNotificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarHistorial = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notificaciones', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setNotificaciones(data);
    } catch (error) {
      console.error('Error al cargar historial:', error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarHistorial();
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4">
      <h1 className="text-2xl font-bold text-violet-700 mb-4">Historial de Notificaciones</h1>

      {cargando ? (
        <p className="text-sm text-gray-500">Cargando notificaciones...</p>
      ) : notificaciones.length === 0 ? (
        <p className="text-sm text-gray-500">No tienes notificaciones aún.</p>
      ) : (
        <ul className="divide-y border rounded shadow bg-white">
          {notificaciones.map((n) => (
            <li key={n.id} className="p-4 hover:bg-gray-50">
              {n.referencia_id ? (
                <Link to={`/publicacion/${n.referencia_id}`} className="text-violet-700 hover:underline">
                  {n.mensaje}
                </Link>
              ) : (
                <span className="text-gray-700">{n.mensaje}</span>
              )}
              <p className="text-xs text-gray-400 mt-1">{new Date(n.fecha).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
