// src/components/Divisas/ListaDivisas.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import FormularioDivisaModal from './FormularioDivisaModal';

export default function ListaDivisas() {
  const [divisas, setDivisas] = useState([]);
  const [misOfertas, setMisOfertas] = useState([]);
  const [otrasOfertas, setOtrasOfertas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [divisaEnEdicion, setDivisaEnEdicion] = useState(null);

  const token = localStorage.getItem('token');
  const usuarioId = parseInt(localStorage.getItem('usuarioId'));

  const obtenerDivisas = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/divisas', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDivisas(res.data);
      setMisOfertas(res.data.filter((d) => d.usuarioId === usuarioId));
      setOtrasOfertas(res.data.filter((d) => d.usuarioId !== usuarioId));
    } catch (err) {
      console.error('Error al obtener divisas:', err);
    }
  };

  const eliminarDivisa = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta oferta?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/divisas/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      obtenerDivisas();
    } catch (err) {
      console.error('Error al eliminar divisa:', err);
    }
  };

  useEffect(() => {
    obtenerDivisas();
  }, []);

  const abrirModal = (divisa = null) => {
    setDivisaEnEdicion(divisa);
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setDivisaEnEdicion(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-violet-700">Cambio de Divisas</h1>
        <button
          onClick={() => abrirModal()}
          className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
        >
          + Nueva Oferta
        </button>
      </div>

      {/* Sección: Mis Ofertas */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-violet-700 mb-4">Mis ofertas</h2>
        {misOfertas.length === 0 ? (
          <p className="text-gray-500">No has publicado ofertas todavía.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {misOfertas.map((oferta) => (
              <div key={oferta.id} className="p-4 border rounded shadow-sm bg-white">
                <p><strong>{oferta.tipo.toUpperCase()}</strong> {oferta.cantidad} {oferta.moneda} a {oferta.tasa} CUP</p>
                <p>{oferta.municipio}, {oferta.provincia}</p>
                <p>Contacto: {oferta.contacto}</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => abrirModal(oferta)} className="text-blue-600 hover:underline">Editar</button>
                  <button onClick={() => eliminarDivisa(oferta.id)} className="text-red-600 hover:underline">Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sección: Otras Ofertas */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Otras ofertas</h2>
        {otrasOfertas.length === 0 ? (
          <p className="text-gray-500">No hay ofertas de otros usuarios por ahora.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {otrasOfertas.map((oferta) => (
              <div key={oferta.id} className="p-4 border rounded shadow-sm bg-gray-50">
                <p><strong>{oferta.tipo.toUpperCase()}</strong> {oferta.cantidad} {oferta.moneda} a {oferta.tasa} CUP</p>
                <p>{oferta.municipio}, {oferta.provincia}</p>
                <p>Contacto: {oferta.contacto}</p>
                <p className="text-sm text-gray-600">Publicado por: {oferta.nombreCuenta || 'Nombre no disponible'}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {mostrarModal && (
        <FormularioDivisaModal
          divisa={divisaEnEdicion}
          onClose={cerrarModal}
          onGuardar={obtenerDivisas}
        />
      )}
    </div>
  );
}
