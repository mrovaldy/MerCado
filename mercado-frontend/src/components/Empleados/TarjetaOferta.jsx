import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { toast } from 'sonner';
import ModalSolicitudesPorOferta from './ModalSolicitudesPorOferta';
import { useState } from 'react';

export default function TarjetaOferta({ oferta, onEditar, onEliminar }) {
  const {
    id,
    titulo,
    descripcion,
    provincia,
    municipio,
    horario,
    tipo_contrato,
    salario
  } = oferta;

  const [mostrarModal, setMostrarModal] = useState(false);

  const handleEliminar = async () => {
    const confirmar = confirm('¿Deseas eliminar esta oferta?');
    if (!confirmar) return;

    try {
      const res = await fetch(`http://localhost:5000/api/ofertas-empleo/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.mensaje || 'Error al eliminar la oferta');
      }

      toast.success('Oferta eliminada correctamente');
      if (onEliminar) onEliminar(id);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-violet-700">{titulo}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEditar(oferta)}
            className="p-1 hover:text-violet-700"
            title="Editar"
          >
            <PencilIcon className="h-5 w-5" />
          </button>
          <button
            onClick={handleEliminar}
            className="p-1 hover:text-red-600"
            title="Eliminar"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <p className="text-gray-700 mb-1">{descripcion}</p>
      <p className="text-sm text-gray-500">
        {provincia}, {municipio} • {horario || 'Horario no especificado'}
      </p>
      {tipo_contrato && <p className="text-sm text-gray-500">Contrato: {tipo_contrato}</p>}
      {salario && <p className="text-sm text-gray-500">Salario: {salario}</p>}

      <div className="mt-3">
        <button
          onClick={() => setMostrarModal(true)}
          className="text-sm text-violet-700 hover:underline"
        >
          Ver postulaciones
        </button>
      </div>

      <ModalSolicitudesPorOferta
        ofertaId={id}
        isOpen={mostrarModal}
        onClose={() => setMostrarModal(false)}
      />
    </div>
  );
}
