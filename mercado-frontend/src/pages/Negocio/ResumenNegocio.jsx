// src/pages/Negocio/ResumenNegocio.jsx
import {
    ChartBarIcon,
    EyeIcon,
    DocumentTextIcon,
    PlusCircleIcon,
  } from '@heroicons/react/24/outline';
  
  export default function ResumenNegocio() {
    const tarjetas = [
      {
        titulo: 'Publicaciones',
        valor: 12,
        icono: <DocumentTextIcon className="h-8 w-8 text-violet-600" />,
      },
      {
        titulo: 'Visitas',
        valor: 340,
        icono: <EyeIcon className="h-8 w-8 text-violet-600" />,
      },
      {
        titulo: 'Nuevos seguidores',
        valor: 45,
        icono: <PlusCircleIcon className="h-8 w-8 text-violet-600" />,
      },
      {
        titulo: 'Estadísticas',
        valor: 'Ver',
        icono: <ChartBarIcon className="h-8 w-8 text-violet-600" />,
      },
    ];
  
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Resumen del negocio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tarjetas.map((card, index) => (
            <div key={index} className="bg-white rounded shadow p-4 flex items-center space-x-4">
              <div className="bg-violet-100 p-2 rounded-full">
                {card.icono}
              </div>
              <div>
                <p className="text-sm text-gray-600">{card.titulo}</p>
                <p className="text-xl font-semibold">{card.valor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  