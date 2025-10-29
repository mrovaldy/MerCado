import {
    DocumentTextIcon,
    EyeIcon,
    HeartIcon,
    PlusCircleIcon,
  } from '@heroicons/react/24/outline';
  
  export default function ResumenUsuario() {
    const tarjetas = [
      {
        titulo: 'Publicaciones',
        valor: 5, // puedes reemplazar por dato real
        icono: <DocumentTextIcon className="h-8 w-8 text-violet-600" />,
      },
      {
        titulo: 'Guardados',
        valor: 8, // puedes reemplazar por dato real
        icono: <HeartIcon className="h-8 w-8 text-violet-600" />,
      },
      {
        titulo: 'Intereses en divisas',
        valor: 2, // puedes reemplazar por dato real
        icono: <EyeIcon className="h-8 w-8 text-violet-600" />,
      },
      {
        titulo: 'Servicios propuestos',
        valor: 1, // puedes reemplazar por dato real
        icono: <PlusCircleIcon className="h-8 w-8 text-violet-600" />,
      },
    ];
  
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Resumen de tu cuenta</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tarjetas.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded shadow p-4 flex items-center space-x-4"
            >
              <div className="bg-violet-100 p-2 rounded-full">{card.icono}</div>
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
  