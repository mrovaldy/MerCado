console.log('Loading ListaClientes component');
import { useEffect, useState } from 'react';
import { Pencil } from 'lucide-react';
import { toast } from 'sonner';
import ModalEditarCliente from './ModalEditarCliente';

export default function ListaClientes() {
  const [clientes, setClientes] = useState([]);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  const obtenerClientes = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/clientes/mis-clientes', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setClientes(data);
    } catch (error) {
      toast.error('Error al cargar los clientes');
    }
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  const abrirModal = (cliente) => {
    setClienteEditando(cliente);
    setMostrarModal(true);
  };

  const actualizarCliente = (actualizado) => {
    setClientes((prev) =>
      prev.map((c) => (c.cliente_id === actualizado.cliente_id ? actualizado : c))
    );
    setMostrarModal(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4">Mis Clientes</h2>

      {clientes.length === 0 ? (
        <p className="text-gray-500">No tienes clientes registrados aún.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="p-2">Nombre</th>
                <th className="p-2">Email</th>
                <th className="p-2">Etiqueta</th>
                <th className="p-2">Notas</th>
                <th className="p-2">Acción</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.cliente_id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{cliente.nombre}</td>
                  <td className="p-2">{cliente.email}</td>
                  <td className="p-2">{cliente.etiqueta}</td>
                  <td className="p-2">{cliente.notas || '-'}</td>
                  <td className="p-2">
                    <button
                      onClick={() => abrirModal(cliente)}
                      className="text-violet-600 hover:text-violet-800"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {mostrarModal && (
        <ModalEditarCliente
          cliente={clienteEditando}
          cerrar={() => setMostrarModal(false)}
          onActualizar={actualizarCliente}
        />
      )}
    </div>
  );
}
