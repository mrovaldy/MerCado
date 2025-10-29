// src/components/Caja/FormularioMovimiento.jsx
import { useState } from 'react';
import axios from 'axios';

export function FormularioMovimiento({ onNuevoMovimiento }) {
  const [tipo, setTipo] = useState('ingreso');
  const [descripcion, setDescripcion] = useState('');
  const [monto, setMonto] = useState('');
  const [enviando, setEnviando] = useState(false);
  const token = localStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!descripcion.trim() || !monto) return;

    setEnviando(true); // bloquea botón
    try {
      const res = await axios.post('http://localhost:5000/api/movimientos', {
        tipo,
        descripcion,
        monto: parseFloat(monto)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.status === 201) {
        setDescripcion('');
        setMonto('');
        setTipo('ingreso');
        if (onNuevoMovimiento) onNuevoMovimiento();
        console.log('✅ Movimiento guardado con éxito');
      }
    } catch (error) {
      console.error('❌ Error al guardar movimiento:', error.response?.data || error.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md space-y-4 mt-6">
      <h2 className="text-xl font-bold text-violet-700">Registrar movimiento</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="border rounded p-2"
        >
          <option value="ingreso">Ingreso</option>
          <option value="egreso">Egreso</option>
        </select>

        <input
          type="number"
          placeholder="Monto"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          className="border rounded p-2"
          required
          min="0"
        />
      </div>

      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        className="border rounded p-2 w-full"
        rows={2}
        required
      />

      <button
        type="submit"
        disabled={enviando}
        className={`py-2 px-4 rounded text-white ${enviando ? 'bg-gray-400' : 'bg-violet-600 hover:bg-violet-700'}`}
      >
        {enviando ? 'Guardando...' : 'Guardar movimiento'}
      </button>
    </form>
  );
}
