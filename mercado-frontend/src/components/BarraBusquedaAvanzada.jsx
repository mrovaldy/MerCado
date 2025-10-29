import { useState } from 'react';

function BarraBusquedaAvanzada({ onResultados }) {
  const [termino, setTermino] = useState('');

  const buscar = async () => {
    if (!termino.trim()) return;

    try {
      const url = `http://localhost:5000/api/busqueda?q=${encodeURIComponent(termino)}`;
      const respuesta = await fetch(url);
      const data = await respuesta.json();
      onResultados(data);
    } catch (error) {
      console.error('Error al buscar:', error);
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded mb-6">
      <div className="grid md:grid-cols-5 gap-4">
        <input
          type="text"
          placeholder="Buscar negocios, productos o servicios..."
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
          className="border p-2 rounded w-full col-span-4"
        />
        <button
          onClick={buscar}
          className="bg-violet-600 text-white p-2 rounded w-full"
        >
          Buscar
        </button>
      </div>
    </div>
  );
}

export default BarraBusquedaAvanzada;
