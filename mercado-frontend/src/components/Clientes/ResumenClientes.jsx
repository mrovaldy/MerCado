import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, UserPlus, Activity } from 'lucide-react';
import { toast } from 'sonner';

export default function ResumenClientes() {
  const [resumen, setResumen] = useState({
    totalClientes: 0,
    totalSeguidores: 0,
    nuevosClientesSemana: 0,
  });

  useEffect(() => {
    const obtenerResumen = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/clientes/resumen', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await res.json();
        setResumen(data);
      } catch (error) {
        toast.error('Error al cargar el resumen');
      }
    };

    obtenerResumen();
  }, []);

  const data = [
    { nombre: 'Clientes', valor: resumen.totalClientes },
    { nombre: 'Seguidores', valor: resumen.totalSeguidores },
    { nombre: 'Nuevos', valor: resumen.nuevosClientesSemana },
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4">Resumen de Comunidad</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="flex items-center gap-3 p-4 border rounded-xl">
          <Users className="text-violet-600 w-6 h-6" />
          <div>
            <p className="text-gray-500 text-sm">Clientes totales</p>
            <p className="text-lg font-bold">{resumen.totalClientes}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 border rounded-xl">
          <UserPlus className="text-violet-600 w-6 h-6" />
          <div>
            <p className="text-gray-500 text-sm">Seguidores totales</p>
            <p className="text-lg font-bold">{resumen.totalSeguidores}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 border rounded-xl">
          <Activity className="text-violet-600 w-6 h-6" />
          <div>
            <p className="text-gray-500 text-sm">Clientes nuevos</p>
            <p className="text-lg font-bold">{resumen.nuevosClientesSemana}</p>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="nombre" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="valor" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
