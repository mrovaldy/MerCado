import { useState, useEffect } from 'react';
import ModalOfertaEmpleo from './ModalOfertaEmpleo';
import TarjetaOferta from './TarjetaOferta';
import { toast } from 'sonner';
import GestionEmpleados from './GestionEmpleados';
import SolicitudesRecibidas from './SolicitudesRecibidas';

export default function Empleados() {
  const [ofertas, setOfertas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [ofertaEditando, setOfertaEditando] = useState(null);

  useEffect(() => {
    const fetchOfertas = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/ofertas-empleo/mis-ofertas', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await res.json();
        setOfertas(data);
      } catch (error) {
        toast.error('Error al cargar las ofertas');
      }
    };

    fetchOfertas();
  }, []);

  const handlePublicar = (nuevaOferta) => {
    if (ofertaEditando) {
      setOfertas((prev) =>
        prev.map((of) => (of.id === nuevaOferta.id ? nuevaOferta : of))
      );
      toast.success('Oferta actualizada');
    } else {
      setOfertas([nuevaOferta, ...ofertas]);
      toast.success('Oferta publicada correctamente');
    }

    setOfertaEditando(null);
    setMostrarModal(false);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Gestión de Empleo</h2>
        <button
          className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700 transition"
          onClick={() => {
            setOfertaEditando(null);
            setMostrarModal(true);
          }}
        >
          Nueva Oferta de Empleo
        </button>
      </div>

      {ofertas.length === 0 ? (
        <p className="text-gray-500">No tienes ofertas activas aún.</p>
      ) : (
        <div className="grid gap-4 mb-6">
          {ofertas.map((oferta) => (
            <TarjetaOferta
              key={oferta.id}
              oferta={oferta}
              onEditar={(oferta) => {
                setOfertaEditando(oferta);
                setMostrarModal(true);
              }}
              onEliminar={(idEliminado) => {
                setOfertas(ofertas.filter((of) => of.id !== idEliminado));
              }}
            />
          ))}
        </div>
      )}

      <ModalOfertaEmpleo
        isOpen={mostrarModal}
        onClose={() => {
          setMostrarModal(false);
          setOfertaEditando(null);
        }}
        onPublicar={handlePublicar}
        ofertaEditar={ofertaEditando}
      />

      <GestionEmpleados />

      <SolicitudesRecibidas />
    </div>
  );
}
