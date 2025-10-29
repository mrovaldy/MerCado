import { Link } from 'react-router-dom';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolid } from '@heroicons/react/24/solid';
import { BookmarkIcon as BookmarkOutline } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import TarjetaMenu from './TarjetaMenu';

export default function TarjetaHeader({ pub, menuAbierto, setMenuAbierto, manejarGuardar, guardado }) {
  return (
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-3">
        <Link
          to={`/perfil/${pub.nombrenegocio || pub.nombreusuario || 'cuenta'}`}
          className="flex items-center gap-2 group"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 flex items-center justify-center text-white font-semibold">
            {(pub.nombrenegocio || pub.nombreusuario || 'CU').charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 group-hover:text-purple-600 transition-colors">
              {pub.nombrenegocio || pub.nombreusuario || 'Cuenta'}
            </p>
            <p className="text-xs text-gray-500">
              {pub.municipio}, {pub.provincia}
            </p>
          </div>
        </Link>
      </div>

      <div className="relative">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setMenuAbierto(!menuAbierto);
          }}
          className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700"
        >
          <EllipsisHorizontalIcon className="w-5 h-5" />
        </button>

        <AnimatePresence>
          {menuAbierto && (
            <TarjetaMenu 
              manejarGuardar={manejarGuardar}
              guardado={guardado}
              setMenuAbierto={setMenuAbierto}
              pub={pub}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}