import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusIcon } from '@heroicons/react/24/solid';

export default function BotonFlotante({ onAbrirModal }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
       <motion.button
        onClick={onAbrirModal}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="backdrop-blur-lg bg-white/30 border border-white/50 text-violet-700 p-4 rounded-full shadow-xl transition duration-300 hover:shadow-[0_0_15px_rgba(139,92,246,0.6)]"
      >
        <PlusIcon className="h-6 w-6" />
      </motion.button>
    </div>
  );
}
