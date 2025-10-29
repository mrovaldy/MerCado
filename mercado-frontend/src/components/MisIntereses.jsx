import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrashIcon } from '@heroicons/react/24/outline';
import useUsuario from '../hooks/useUsuario';

export default function MisIntereses() {
  const [intereses, setIntereses] = useState([]);
  const { token, usuario } = useUsuario();

  useEffect(() => {
    if (!token || !usuario) return;

    const fetchIntereses = async () => {
      try {
        // Fetch publicaciones
        const resPub = await fetch('http://localhost:5000/api/interacciones/usuario', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataPub = await resPub.json();
        const interesesPub = dataPub.map(item => ({ ...item, origen: 'publicacion' }));

        // Fetch inventario
        const resInv = await fetch('http://localhost:5000/api/interacciones-inventario//mis-interacciones', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataInv = await resInv.json();
        const interesesInv = dataInv.map(item => ({ ...item, origen: 'inventario' }));

        setIntereses([...interesesPub, ...interesesInv]);
      } catch (error) {
        console.error('Error al cargar intereses:', error);
      }
    };

    fetchIntereses();
  }, [token, usuario]);

  const quitarInteres = async (itemId, origen) => {
    try {
      const endpoint =
        origen === 'publicacion'
          ? 'http://localhost:5000/api/interacciones'
          : 'http://localhost:5000/api/interacciones-inventario';

      const res = await fetch(endpoint, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ item_id: itemId }),
      });

      if (res.ok) {
        setIntereses(prev => prev.filter(item => item.item_id !== itemId));
      }
    } catch (error) {
      console.error('Error al quitar interés:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Favoritos</h2>

      {intereses.length === 0 ? (
        <p className="text-gray-500 italic">Aún no has marcado ningún producto como “me interesa”.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {intereses.map((item) => (
            <div key={item.item_id} className="border rounded-xl p-4 bg-white/70 backdrop-blur shadow">
              {item.imagen && (
                <img
                  src={`http://localhost:5000/uploads/${item.imagen}`}
                  alt={item.titulo}
                  className="w-full rounded-md mb-3"
                />
              )}
              <h3 className="text-lg font-semibold text-gray-800">{item.titulo}</h3>
              <p className="text-sm text-gray-600">{item.descripcion}</p>
              {item.precio && (
                <p className="text-purple-700 font-semibold mt-2">
                  {Number(item.precio).toLocaleString('es-CU', {
                    style: 'currency',
                    currency: 'CUP',
                    minimumFractionDigits: 0
                  })}
                </p>
              )}

              <p className="text-sm text-gray-500 mt-2">
                Publicado por:{' '}
                <Link
                  to={`/perfil/${item.nombrenegocio || item.nombreusuario || 'cuenta'}`}
                  className="text-purple-600 hover:underline"
                >
                  {item.nombrenegocio || item.nombreusuario || 'Cuenta'}
                </Link>
              </p>

              <div className="flex justify-between items-center mt-4">
                {item.origen === 'publicacion' && item.publicacion_id ? (
                  <Link
                    to={`/publicacion/${item.publicacion_id}`}
                    className="text-sm text-indigo-600 hover:underline"
                  >
                    Ver publicación
                  </Link>
                ) : (
                  <Link
                    to={`/producto/${item.item_id}`}
                    className="text-sm text-indigo-600 hover:underline"
                  >
                    Ver producto
                  </Link>
                )}

                <button
                  onClick={() => quitarInteres(item.item_id, item.origen)}
                  className="text-red-500 hover:text-red-600 flex items-center gap-1 text-sm"
                >
                  <TrashIcon className="w-5 h-5" />
                  Quitar interés
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
