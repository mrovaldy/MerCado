import React, { useEffect, useState } from 'react';
import useUsuario from '../../hooks/useUsuario';

export default function ListaRepartidores({ repartidores = [], provincia, municipio }) {
  const { usuario } = useUsuario();
  const [afiliados, setAfiliados] = useState([]);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    setToken(storedToken);
    if (!storedToken) return;

    const fetchAfiliaciones = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/afiliaciones/mis-afiliaciones', {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });
        const result = await res.json();
        console.log('Respuesta del backend afiliaciones:', result);

        // 🛠 Verificamos si 'result.data' es un array y lo convertimos a lista de IDs
        if (Array.isArray(result.data)) {
          const afiliadosIds = result.data.map(a => a.repartidor_id);
          setAfiliados(afiliadosIds);
        } else {
          console.warn('⚠️ El campo data no es un array válido:', result.data);
          setAfiliados([]); // fallback vacío
        }
      } catch (err) {
        console.error('Error cargando afiliaciones', err);
      }
    };

    fetchAfiliaciones();
  }, []);


  const toggleAfiliacion = async (repartidorId) => {
    if (!token) return;

    const yaAfiliado = afiliados.includes(repartidorId);

    try {
      if (yaAfiliado) {
        await fetch(`http://localhost:5000/api/afiliaciones/eliminar/${repartidorId}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAfiliados((prev) => prev.filter((id) => id !== repartidorId));
      } else {
        await fetch(`http://localhost:5000/api/afiliaciones/afiliarse`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ repartidor_id: repartidorId }),
        });
        setAfiliados((prev) => [...prev, repartidorId]);
      }
    } catch (err) {
      console.error('Error al cambiar afiliación:', err);
    }
  };

  // --- Start of the corrected section ---
  const locationParts = [];
  if (municipio) {
    locationParts.push(municipio);
  }
  if (provincia) {
    locationParts.push(provincia);
  }
  const locationString = locationParts.join(', '); // Join with ', ' only if both exist
  // --- End of the corrected section ---

  return (
    <div className="bg-white bg-opacity-30 backdrop-blur-lg p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-3 text-violet-700">
        Repartidores activos en {locationString}
      </h3>
      <ul className="space-y-3">
        {repartidores.map((r) => (
          <li key={r.id} className="flex justify-between items-center border rounded-md p-3 hover:bg-violet-50">
            <div>
              <p className="font-medium text-gray-800">{r.nombre}</p>
              <p className="text-sm text-gray-600">
                {/* This line is also corrected to avoid trailing commas */}
                {[r.municipio, r.provincia].filter(Boolean).join(', ')}
              </p>
            </div>
            <button
              onClick={() => toggleAfiliacion(r.id)}
              className={`text-sm font-medium px-4 py-1 rounded-md transition ${
                afiliados.includes(r.id)
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
              }`}
            >
              {afiliados.includes(r.id) ? 'Desafiliarse' : 'Afiliarse'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}