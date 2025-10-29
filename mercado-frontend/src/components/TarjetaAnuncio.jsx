import { MegaphoneIcon } from '@heroicons/react/24/outline';

export default function TarjetaAnuncio({ anuncio, index }) {
  return (
    <div
      className={`min-w-full bg-gradient-to-br from-violet-600 to-violet-500 text-white p-5 rounded-3xl shadow-md snap-start transition-all duration-300`}
    >
      <h2 className="font-semibold text-lg flex items-center gap-2">
        <MegaphoneIcon className="w-5 h-5" />
        {anuncio?.titulo || `Anuncio #${index + 1}`}
      </h2>
      <p className="text-sm mt-1">
        {anuncio?.descripcion || `Contenido destacado ${index + 1}`}
      </p>
    </div>
  );
}
