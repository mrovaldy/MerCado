import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import useUsuario from '@/hooks/useUsuario';
import {
  fetchRepartidoresAfiliados,
  desafiliarRepartidor
} from '@/api/afiliacionesApi';

export default function RepartidoresAfiliados() {
  const { usuario } = useUsuario();
  const [afiliados, setAfiliados] = useState([]);
  const [cargando, setCargando] = useState(true);

  const obtenerAfiliados = async () => {
    try {
      const data = await fetchRepartidoresAfiliados(usuario.token);
      setAfiliados(data);
    } catch (error) {
      toast.error('No se pudieron cargar los repartidores afiliados');
    } finally {
      setCargando(false);
    }
  };

  const eliminarAfiliacion = async (repartidorId) => {
    try {
      await desafiliarRepartidor(repartidorId, usuario.token);
      setAfiliados((prev) => prev.filter((r) => r.repartidor_id !== repartidorId));
      toast.success('Afiliación eliminada');
    } catch (error) {
      toast.error('Error al eliminar afiliación');
    }
  };

  useEffect(() => {
    if (usuario?.token) {
      obtenerAfiliados();
    }
  }, [usuario?.token]);

  if (cargando) {
    return <p className="text-center py-6">Cargando repartidores afiliados...</p>;
  }

  if (afiliados.length === 0) {
    return <p className="text-center py-6 text-gray-500">No tienes repartidores afiliados.</p>;
  }

  return (
    <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-xl shadow p-6">
      <h2 className="text-xl font-bold text-violet-700 mb-4">Tus repartidores afiliados</h2>
      <ul className="space-y-4">
        {afiliados.map((r) => (
          <li
            key={r.repartidor_id}
            className="flex justify-between items-center bg-white bg-opacity-60 p-4 rounded shadow-sm"
          >
            <div>
              <p className="font-medium text-gray-800">
                {r.nombrenegocio || r.nombre || 'Nombre no disponible'}
              </p>
              <p className="text-sm text-gray-600">
                {r.municipio}, {r.provincia}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to={`/perfil/${r.usuario_id}`}
                className="text-violet-600 hover:underline text-sm"
              >
                Ver perfil
              </Link>
              <button
                onClick={() => eliminarAfiliacion(r.repartidor_id)}
                className="text-red-600 hover:underline text-sm"
              >
                Desafiliar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
