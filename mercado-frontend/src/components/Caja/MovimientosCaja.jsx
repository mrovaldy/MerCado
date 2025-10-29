// src/components/Caja/MovimientosCaja.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

export function MovimientosCaja() {
  const [movimientos, setMovimientos] = useState([]);
  const [filtroTexto, setFiltroTexto] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');
  const [modoEdicion, setModoEdicion] = useState(null);
  const [formEdicion, setFormEdicion] = useState({
    descripcion: '',
    monto: '',
    tipo: 'ingreso',
  });

  const token = localStorage.getItem('token');

  const cargarMovimientos = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/movimientos', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMovimientos(res.data.movimientos);
    } catch (error) {
      console.error('Error al cargar movimientos:', error);
    }
  };

  useEffect(() => {
    cargarMovimientos();
  }, []);

  const movimientosFiltrados = movimientos.filter((mov) => {
    const coincideTexto = mov.descripcion
      .toLowerCase()
      .includes(filtroTexto.toLowerCase());
    const coincideTipo = filtroTipo ? mov.tipo === filtroTipo : true;
    return coincideTexto && coincideTipo;
  });

  const comenzarEdicion = (mov) => {
    setModoEdicion(mov.id);
    setFormEdicion({
      descripcion: mov.descripcion,
      monto: mov.monto,
      tipo: mov.tipo,
    });
  };

  const guardarEdicion = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/movimientos/${id}`,
        formEdicion,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setModoEdicion(null);
      cargarMovimientos();
    } catch (error) {
      console.error('Error al guardar edición:', error);
    }
  };

  const eliminarMovimiento = async (id) => {
    const confirmar = window.confirm('¿Eliminar este movimiento?');
    if (!confirmar) return;

    try {
      await axios.delete(`http://localhost:5000/api/movimientos/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      cargarMovimientos();
    } catch (error) {
      console.error('Error al eliminar movimiento:', error);
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold text-violet-700 mb-4">Movimientos recientes</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Buscar por descripción"
          value={filtroTexto}
          onChange={(e) => setFiltroTexto(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Todos</option>
          <option value="ingreso">Ingresos</option>
          <option value="egreso">Egresos</option>
        </select>
      </div>

      {movimientosFiltrados.length === 0 ? (
        <p className="text-gray-500">No hay movimientos registrados.</p>
      ) : (
        <ul className="space-y-3">
          {movimientosFiltrados.map((mov) => (
            <li
              key={mov.id}
              className="bg-white p-4 rounded shadow border-l-4"
              style={{ borderColor: mov.tipo === 'ingreso' ? '#10b981' : '#ef4444' }}
            >
              {modoEdicion === mov.id ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={formEdicion.descripcion}
                    onChange={(e) =>
                      setFormEdicion({ ...formEdicion, descripcion: e.target.value })
                    }
                    className="border p-1 w-full rounded"
                  />
                  <input
                    type="number"
                    value={formEdicion.monto}
                    onChange={(e) =>
                      setFormEdicion({ ...formEdicion, monto: e.target.value })
                    }
                    className="border p-1 w-full rounded"
                  />
                  <select
                    value={formEdicion.tipo}
                    onChange={(e) =>
                      setFormEdicion({ ...formEdicion, tipo: e.target.value })
                    }
                    className="border p-1 w-full rounded"
                  >
                    <option value="ingreso">Ingreso</option>
                    <option value="egreso">Egreso</option>
                  </select>
                  <div className="flex gap-2">
                    <button
                      onClick={() => guardarEdicion(mov.id)}
                      className="text-green-600 hover:underline text-sm"
                    >
                      Guardar
                    </button>
                    <button
                      onClick={() => setModoEdicion(null)}
                      className="text-gray-500 hover:underline text-sm"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="font-medium">{mov.descripcion}</span>
                    <span
                      className={`font-bold ${
                        mov.tipo === 'ingreso' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {mov.tipo === 'ingreso' ? '+' : '-'}${mov.monto}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date(mov.fecha).toLocaleString()}
                  </p>
                  <div className="flex gap-2 mt-2 text-sm">
                    <button
                      onClick={() => comenzarEdicion(mov)}
                      className="text-blue-600 hover:underline"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => eliminarMovimiento(mov.id)}
                      className="text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}