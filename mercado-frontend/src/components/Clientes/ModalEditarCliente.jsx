import { useState } from 'react';
import { toast } from 'sonner';

export default function ModalEditarCliente({ cliente, cerrar, onActualizar }) {
  const [etiqueta, setEtiqueta] = useState(cliente.etiqueta || 'Normal');
  const [notas, setNotas] = useState(cliente.notas || '');

  const handleGuardar = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/clientes/gestionar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          clienteId: cliente.cliente_id,
          etiqueta,
          notas,
        }),
      });

      if (!res.ok) throw new Error('Error al actualizar');

      toast.success('Cliente actualizado');
      onActualizar({ ...cliente, etiqueta, notas });
    } catch (error) {
      toast.error('No se pudo actualizar el cliente');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl p-6 w-[90%] max-w-md">
        <h3 className="text-lg font-semibold mb-4">Editar cliente</h3>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Etiqueta</label>
          <select
            value={etiqueta}
            onChange={(e) => setEtiqueta(e.target.value)}
            className="w-full border rounded-md p-2"
          >
            <option value="Normal">Normal</option>
            <option value="VIP">VIP</option>
            <option value="Frecuente">Frecuente</option>
            <option value="Bloqueado">Bloqueado</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Notas</label>
          <textarea
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            className="w-full border rounded-md p-2"
            rows={3}
            placeholder="Ej. compra todos los meses, preferencia por productos X..."
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={cerrar}
            className="px-4 py-2 rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Cancelar
          </button>
          <button
            onClick={handleGuardar}
            className="px-4 py-2 rounded bg-violet-600 text-white hover:bg-violet-700"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}
