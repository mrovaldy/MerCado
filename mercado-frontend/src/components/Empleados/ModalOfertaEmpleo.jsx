import { useState } from 'react';
import { toast } from 'sonner';

export default function ModalOfertaEmpleo({ isOpen, onClose, onPublicar }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [requisitos, setRequisitos] = useState('');
  const [provincia, setProvincia] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [horario, setHorario] = useState('');
  const [tipoContrato, setTipoContrato] = useState('');
  const [salario, setSalario] = useState('');
  const [contacto, setContacto] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titulo || !descripcion || !provincia || !municipio) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    const nuevaOferta = {
      titulo,
      descripcion,
      requisitos,
      provincia,
      municipio,
      horario,
      tipoContrato,
      salario,
      contacto
    };

    try {
      const res = await fetch('http://localhost:5000/api/ofertas-empleo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(nuevaOferta),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.mensaje || 'Error al crear la oferta');
      }

      onPublicar(data);
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-6 w-full max-w-xl shadow-xl">
        <h3 className="text-xl font-semibold mb-4">Nueva Oferta de Empleo</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Título del puesto *"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <textarea
            placeholder="Descripción *"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <textarea
            placeholder="Requisitos"
            value={requisitos}
            onChange={(e) => setRequisitos(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Provincia *"
            value={provincia}
            onChange={(e) => setProvincia(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Municipio *"
            value={municipio}
            onChange={(e) => setMunicipio(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Horario"
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Tipo de contrato"
            value={tipoContrato}
            onChange={(e) => setTipoContrato(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Salario (opcional)"
            value={salario}
            onChange={(e) => setSalario(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Contacto fuera de MerCado"
            value={contacto}
            onChange={(e) => setContacto(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
            >
              Publicar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
