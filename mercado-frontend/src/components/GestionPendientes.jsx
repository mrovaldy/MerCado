import { useEffect, useState } from 'react';
import { TrashIcon } from '@heroicons/react/24/outline';
import { toast } from 'sonner';

export default function GestionPendientes() {
  const [pendientes, setPendientes] = useState([]);
  const [cargando, setCargando] = useState(true);

  const obtenerPendientes = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/productos-pendientes', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setPendientes(data);
    } catch (error) {
      console.error('Error al cargar pendientes:', error);
      toast.error('Error al cargar productos pendientes');
    } finally {
      setCargando(false);
    }
  };

  const eliminarPendiente = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/productos-pendientes/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (res.ok) {
        setPendientes(pendientes.filter((p) => p.id !== id));
        toast.success('Producto eliminado de la lista');
      } else {
        toast.error('Error al eliminar');
      }
    } catch (error) {
      console.error('Error al eliminar pendiente:', error);
      toast.error('No se pudo eliminar');
    }
  };

  useEffect(() => {
    obtenerPendientes();
  }, []);

  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-4 max-w-2xl mx-auto mt-8">
      <h2 className="text-lg font-semibold text-violet-700 mb-4">Mis productos pendientes</h2>

      {cargando ? (
        <p className="text-sm text-gray-500">Cargando...</p>
      ) : pendientes.length === 0 ? (
        <p className="text-sm text-gray-500">No tienes productos guardados por ahora.</p>
      ) : (
        <ul className="space-y-2">
          {pendientes.map((p) => (
            <li key={p.id} className="flex justify-between items-center bg-gray-50 border px-3 py-2 rounded">
              <span className="text-sm text-gray-800">{p.termino_busqueda}</span>
              <button
                onClick={() => eliminarPendiente(p.id)}
                className="text-red-600 hover:text-red-800"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
