import { useState, useEffect } from 'react';
import { BriefcaseIcon } from '@heroicons/react/24/solid';
import { toast } from 'sonner';

export default function OfertasPublicas() {
  const [ofertas, setOfertas] = useState([]);

  useEffect(() => {
    const fetchOfertas = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/ofertas-empleo');
        const data = await res.json();
        setOfertas(data);
      } catch (error) {
        toast.error('Error al cargar las ofertas públicas');
      }
    };

    fetchOfertas();
  }, []);

  const postularme = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/solicitudes-empleo/${id}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!res.ok) throw new Error('No se pudo postular');
      toast.success('¡Postulación enviada!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Ofertas de Empleo Disponibles</h2>

      {ofertas.length === 0 ? (
        <p className="text-gray-500">No hay ofertas disponibles por el momento.</p>
      ) : (
        <div className="grid gap-4">
          {ofertas.map((oferta) => (
            <div
              key={oferta.id}
              className="border border-violet-300 bg-violet-50 p-4 rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-2 mb-1">
                <BriefcaseIcon className="h-5 w-5 text-violet-700" />
                <h3 className="text-lg font-bold text-violet-800">{oferta.titulo}</h3>
              </div>
              <p className="text-sm text-gray-700 mb-1">{oferta.descripcion}</p>
              <p className="text-sm text-gray-600">
                {oferta.provincia}, {oferta.municipio} • {oferta.horario || 'Horario no especificado'}
              </p>
              {oferta.tipo_contrato && <p className="text-sm text-gray-600">Contrato: {oferta.tipo_contrato}</p>}
              {oferta.salario && <p className="text-sm text-gray-600">Salario: {oferta.salario}</p>}
              {oferta.contacto && <p className="text-sm text-gray-500">Contacto: {oferta.contacto}</p>}

              <button
                onClick={() => postularme(oferta.id)}
                className="mt-3 bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
              >
                Postularme
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
