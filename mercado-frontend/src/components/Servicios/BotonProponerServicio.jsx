import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  TruckIcon,
  ArrowRightCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/solid';

export default function BotonProponerServicio() {
  const [abierto, setAbierto] = useState(false);
  const navigate = useNavigate();

  const manejarSeleccion = (tipo) => {
    navigate(`/registro-servicio?tipo=${tipo}`);
    setAbierto(false);
  };

  return (
    <div className="relative">
      {/* Botón principal */}
      <button
        onClick={() => setAbierto(!abierto)}
        className="bg-violet-600 hover:bg-violet-700 text-white px-3 py-2 rounded-md text-sm flex items-center gap-2 transition-all duration-200"
      >
        <PlusIcon className="w-4 h-4" />
        <span className="hidden md:inline-flex">Proponer servicio</span>
      </button>

      {/* Menú desplegable */}
      <AnimatePresence>
        {abierto && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-xl z-50"
          >
            <button
              onClick={() => manejarSeleccion('domicilio')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-violet-100 w-full rounded-t-xl"
            >
              <TruckIcon className="w-5 h-5 text-violet-600" />
              Entrega a domicilio
            </button>
            <button
              onClick={() => manejarSeleccion('transporte')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:bg-violet-100 w-full rounded-b-xl"
            >
              <ArrowRightCircleIcon className="w-5 h-5 text-violet-600" />
              Transporte
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
