// src/components/Divisas/FormularioDivisaModal.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function FormularioDivisaModal({ divisa, onClose, onGuardar }) {
  const [formulario, setFormulario] = useState({
    tipo: 'venta',
    moneda: '',
    tasa: '',
    cantidad: '',
    provincia: '',
    municipio: '',
    contacto: ''
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (divisa) {
      setFormulario(divisa);
    } else {
      setFormulario({
        tipo: 'venta',
        moneda: '',
        tasa: '',
        cantidad: '',
        provincia: '',
        municipio: '',
        contacto: ''
      });
    }
  }, [divisa]);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = divisa
      ? `http://localhost:5000/api/divisas/${divisa.id}`
      : 'http://localhost:5000/api/divisas';

    const metodo = divisa ? 'put' : 'post';

    try {
      await axios[metodo](url, formulario, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (onGuardar) onGuardar();
      onClose();
    } catch (error) {
      console.error('Error al guardar divisa:', error);
    }
  };

  const handleEliminar = async () => {
    if (!divisa) return;

    const confirmar = window.confirm('¿Estás seguro de eliminar esta publicación?');
    if (!confirmar) return;

    try {
      await axios.delete(`http://localhost:5000/api/divisas/${divisa.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (onGuardar) onGuardar();
      onClose();
    } catch (error) {
      console.error('Error al eliminar publicación:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg relative">
        <h2 className="text-lg font-bold mb-4">
          {divisa ? 'Editar publicación' : 'Nueva publicación'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            name="tipo"
            value={formulario.tipo}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="venta">Venta</option>
            <option value="compra">Compra</option>
          </select>

          <input
            type="text"
            name="moneda"
            placeholder="Moneda (USD, EUR...)"
            value={formulario.moneda}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <input
            type="number"
            name="tasa"
            placeholder="Tasa de cambio"
            value={formulario.tasa}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <input
            type="number"
            name="cantidad"
            placeholder="Cantidad disponible"
            value={formulario.cantidad}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <input
            type="text"
            name="provincia"
            placeholder="Provincia"
            value={formulario.provincia}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="municipio"
            placeholder="Municipio"
            value={formulario.municipio}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <div className="mb-4">
  <label htmlFor="contacto" className="block text-sm font-medium text-gray-700">
    Información de contacto (WhatsApp, email, etc.)
  </label>
  <input
    type="text"
    name="contacto"
    id="contacto"
    value={formulario.contacto}
    onChange={handleChange}
    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-violet-500 focus:ring-violet-500 sm:text-sm"
    placeholder="Ej: +53 55555555 o usuario@correo.com"
  />
</div>


          <div className="flex justify-between mt-6">
            {divisa && (
              <button
                type="button"
                onClick={handleEliminar}
                className="text-red-500 hover:underline"
              >
                Eliminar
              </button>
            )}
            <div className="space-x-3 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="text-gray-500 hover:underline"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
              >
                Guardar
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
