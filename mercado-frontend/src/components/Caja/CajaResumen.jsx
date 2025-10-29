import { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowDownIcon, ArrowUpIcon, BanknotesIcon } from '@heroicons/react/24/solid';

export function CajaResumen() {
  const [resumen, setResumen] = useState({
    ingresos: 0,
    egresos: 0,
    saldo: 0,
    totalMovimientos: 0
  });

  const token = localStorage.getItem('token');

  const obtenerResumen = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/movimientos/resumen', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResumen(res.data);
    } catch (error) {
      console.error('Error al obtener resumen de caja:', error);
    }
  };

  useEffect(() => {
    obtenerResumen();
  }, []);

  return (
    <div className="grid md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white p-4 rounded shadow text-center border-l-4 border-green-500">
        <div className="flex items-center justify-center mb-2">
          <ArrowDownIcon className="w-6 h-6 text-green-500" />
        </div>
        <h3 className="text-gray-700 font-bold">Ingresos</h3>
        <p className="text-2xl text-green-600 font-semibold">${resumen.ingresos}</p>
      </div>

      <div className="bg-white p-4 rounded shadow text-center border-l-4 border-red-500">
        <div className="flex items-center justify-center mb-2">
          <ArrowUpIcon className="w-6 h-6 text-red-500" />
        </div>
        <h3 className="text-gray-700 font-bold">Egresos</h3>
        <p className="text-2xl text-red-600 font-semibold">${resumen.egresos}</p>
      </div>

      <div className="bg-white p-4 rounded shadow text-center border-l-4 border-violet-600">
        <div className="flex items-center justify-center mb-2">
          <BanknotesIcon className="w-6 h-6 text-violet-600" />
        </div>
        <h3 className="text-gray-700 font-bold">Saldo</h3>
        <p className="text-2xl text-violet-700 font-semibold">${resumen.saldo}</p>
      </div>

      <div className="bg-white p-4 rounded shadow text-center border-l-4 border-gray-500">
        <div className="flex items-center justify-center mb-2">
          <span className="text-xl text-gray-700 font-bold">#</span>
        </div>
        <h3 className="text-gray-700 font-bold">Movimientos</h3>
        <p className="text-2xl text-gray-600 font-semibold">{resumen.totalMovimientos}</p>
      </div>
    </div>
  );
}