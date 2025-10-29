console.log('Loading ListasSeguidores component');
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function ListaSeguidores() {
  const [seguidores, setSeguidores] = useState([]);

  useEffect(() => {
    const obtenerSeguidores = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/clientes/seguidores', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await res.json();
        setSeguidores(data);
      } catch (error) {
        toast.error('Error al cargar los seguidores');
      }
    };

    obtenerSeguidores();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4">Seguidores</h2>

      {seguidores.length === 0 ? (
        <p className="text-gray-500">Aún no tienes seguidores.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="p-2">Nombre</th>
                <th className="p-2">Email</th>
              </tr>
            </thead>
            <tbody>
              {seguidores.map((seguidor) => (
                <tr key={seguidor.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{seguidor.nombre}</td>
                  <td className="p-2">{seguidor.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
