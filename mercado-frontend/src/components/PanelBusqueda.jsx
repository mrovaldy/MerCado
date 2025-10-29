import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PanelBusqueda({ abierto, cerrar }) {
  const [termino, setTermino] = useState('');
  const navigate = useNavigate();
  const [animando, setAnimando] = useState(false);

  useEffect(() => {
    if (abierto) {
      setTimeout(() => setAnimando(true), 10);
    } else {
      setAnimando(false);
    }
  }, [abierto]);

  const buscar = async () => {
    if (!termino.trim()) return;

    try {
      const url = `http://localhost:5000/api/busqueda?q=${encodeURIComponent(termino)}`;
      const respuesta = await fetch(url);
      const data = await respuesta.json();

      cerrar();
      navigate('/resultados', { state: { resultados: data } });
    } catch (error) {
      console.error('Error en la búsqueda desde el panel:', error);
    }
  };

  if (!abierto) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-sm transition-opacity duration-300">
      <div
        className={`w-full max-w-md h-full bg-white/80 backdrop-blur-xl shadow-2xl relative transform transition-transform duration-300 ease-in-out
        ${animando ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Botón cerrar */}
        <button
          onClick={cerrar}
          className="absolute top-4 right-4 text-gray-500 hover:text-violet-600 z-10"
        >
          <X size={24} />
        </button>

        <div className="p-6 h-full flex flex-col">
          <h2 className="text-xl font-semibold text-violet-700 mb-6">Buscar en MerCado</h2>

          <div className="flex flex-col gap-4 mt-4">
            <input
              type="text"
              placeholder="Buscar negocios, productos o servicios..."
              value={termino}
              onChange={(e) => setTermino(e.target.value)}
              className="border border-gray-300 p-3 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <button
              onClick={buscar}
              className="bg-violet-600 hover:bg-violet-700 text-white font-medium py-2 rounded transition"
            >
              Buscar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
