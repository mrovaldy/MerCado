import { useEffect, useState } from 'react';
import { CajaResumen } from '../../components/Caja/CajaResumen';
import { MovimientosCaja } from '../../components/Caja/MovimientosCaja';
import { FormularioMovimiento } from '../../components/Caja/FormularioMovimiento';

export default function Caja() {
  const [movimientos, setMovimientos] = useState([]);
  const [saldo, setSaldo] = useState(0);
  const [refrescarResumen, setRefrescarResumen] = useState(0); // 👈

  const token = localStorage.getItem('token');

  const obtenerMovimientos = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/movimientos', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      const { movimientos, saldo } = data;
      setMovimientos(movimientos);
      setSaldo(saldo);

      setRefrescarResumen((prev) => prev + 1); // 👈 fuerza actualización del resumen
    } catch (error) {
      console.error('Error al cargar movimientos:', error);
    }
  };

  useEffect(() => {
    obtenerMovimientos();
  }, []);

  return (
    <div className="space-y-8">
      <CajaResumen actualizar={refrescarResumen} />
      <FormularioMovimiento onNuevoMovimiento={obtenerMovimientos} />
      <MovimientosCaja movimientos={movimientos} />
    </div>
  );
}
