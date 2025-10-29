import { useState } from 'react';
import { toast } from 'sonner';

export default function BloqueNotificarme({ tipoCuenta }) {
  const [termino, setTermino] = useState('');
  const [cargando, setCargando] = useState(false);

  const esCuentaPagada = tipoCuenta === 'cuenta_basica_pagada' || tipoCuenta === 'cuenta_comercial';

  const guardarProductoPendiente = async () => {
    if (!termino.trim()) return toast.error('Por favor escribe el producto que deseas encontrar.');

    try {
      setCargando(true);
      const res = await fetch('http://localhost:5000/api/productos-pendientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ termino }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.mensaje || 'Guardado con éxito');
        setTermino('');
      } else {
        toast.error(data.error || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error al guardar:', error);
      toast.error('Error de conexión con el servidor');
    } finally {
      setCargando(false);
    }
  };

  if (!esCuentaPagada) return null;

  return (
    <div className="mt-8 bg-white shadow-md border border-gray-200 p-4 rounded-xl">
      <h3 className="text-lg font-semibold mb-2">¿No encontraste lo que buscas?</h3>
      <p className="text-sm text-gray-600 mb-4">
        Escribe el producto que deseas y te notificaremos cuando esté disponible en la plataforma.
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
          placeholder="Ej: nevera pequeña"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
        />
        <button
          onClick={guardarProductoPendiente}
          disabled={cargando}
          className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          {cargando ? 'Guardando...' : 'Notificarme'}
        </button>
      </div>
    </div>
  );
}
