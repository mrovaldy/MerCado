import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function MisProveedores() {
  const [proveedores, setProveedores] = useState([]);

  const obtenerProveedores = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/perfil/mis-proveedores', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setProveedores(data);
    } catch (err) {
      toast.error('Error al cargar proveedores');
    }
  };

  const dejarDeSerCliente = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/perfil/cliente/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (res.ok) {
        toast.success('Ya no eres cliente de esta cuenta');
        setProveedores(proveedores.filter((p) => p.id !== id));
      } else {
        toast.error('Error al dejar de ser cliente');
      }
    } catch (err) {
      toast.error('Error de red');
    }
  };
  
  useEffect(() => {
    obtenerProveedores();
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">Mis proveedores</h2>
      {proveedores.length === 0 ? (
        <p className="text-sm text-gray-500">Aún no eres cliente de ningún negocio.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {proveedores.map((prov) => (
            <div key={prov.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <p className="font-semibold text-violet-700">{prov.nombreNegocio}</p>
                <p className="text-sm text-gray-600">{prov.provincia}, {prov.municipio}</p>
              </div>
              <button
                onClick={() => dejarDeSerCliente(prov.id)}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Dejar de ser cliente
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
