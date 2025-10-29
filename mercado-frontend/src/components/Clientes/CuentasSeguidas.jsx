import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function CuentasSeguidas() {
  const [seguidos, setSeguidos] = useState([]);

  const obtenerSeguidos = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/perfil/cuentas-seguidas', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setSeguidos(data);
    } catch (err) {
      toast.error('Error al cargar cuentas seguidas');
    }
  };

  const dejarDeSeguir = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/perfil/seguir/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (res.ok) {
        toast.success('Has dejado de seguir esta cuenta');
        setSeguidos(seguidos.filter((c) => c.id !== id));
      } else {
        toast.error('Error al dejar de seguir');
      }
    } catch (err) {
      toast.error('Error de red');
    }
  };
  

  useEffect(() => {
    obtenerSeguidos();
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">Cuentas que sigo</h2>
      {seguidos.length === 0 ? (
        <p className="text-sm text-gray-500">No sigues a ninguna cuenta.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {seguidos.map((cuenta) => (
            <div key={cuenta.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <p className="font-semibold text-violet-700">{cuenta.nombre}</p>
                <p className="text-sm text-gray-600">{cuenta.tipo === 'cuenta_comercial' ? 'Negocio' : 'Usuario'}</p>
              </div>
              <button
                onClick={() => dejarDeSeguir(cuenta.id)}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Dejar de seguir
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
