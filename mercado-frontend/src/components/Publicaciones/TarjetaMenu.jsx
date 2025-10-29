import { motion } from 'framer-motion';
import { ShareIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolid } from '@heroicons/react/24/solid';
import { BookmarkIcon as BookmarkOutline } from '@heroicons/react/24/outline';

export default function TarjetaMenu({ manejarGuardar, guardado, setMenuAbierto, pub }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.1 }}
      className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="py-1">
        <button 
          onClick={manejarGuardar}
          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
        >
          {guardado ? (
            <>
              <BookmarkSolid className="w-4 h-4 mr-2 text-purple-500" />
              Quitar de guardados
            </>
          ) : (
            <>
              <BookmarkOutline className="w-4 h-4 mr-2" />
              Guardar publicación
            </>
          )}
        </button>
        <button 
          onClick={() => {
            navigator.clipboard.writeText(`${window.location.origin}/publicacion/${pub.id}`);
            setMenuAbierto(false);
          }}
          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
        >
          <ShareIcon className="w-4 h-4 mr-2" />
          Copiar enlace
        </button>
      </div>
    </motion.div>
  );
}