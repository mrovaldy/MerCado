import { motion, AnimatePresence } from 'framer-motion';

export default function TarjetaComentarios({
  mostrarComentarios,
  comentarios,
  nuevoComentario,
  setNuevoComentario,
  enviarComentario,
  estaAutenticado
}) {
  return (
    <AnimatePresence>
      {mostrarComentarios && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 space-y-4 pt-4 border-t border-gray-100"
        >
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Escribe un comentario..."
                value={nuevoComentario}
                onChange={(e) => setNuevoComentario(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && enviarComentario(e)}
                className="w-full border border-gray-200 p-3 pr-12 rounded-xl text-sm focus:ring-2 focus:ring-purple-300 focus:border-transparent"
                disabled={!estaAutenticado}
              />
              <button
                onClick={enviarComentario}
                disabled={!nuevoComentario.trim()}
                className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full ${nuevoComentario.trim() ? 'text-purple-600 hover:bg-purple-50' : 'text-gray-400'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {comentarios.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-gray-500 text-sm italic">Sé el primero en comentar.</p>
              </div>
            ) : (
              comentarios.map((comentario, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-gray-50 rounded-xl px-4 py-3 text-sm border border-gray-100"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-gray-800 font-semibold">{comentario.nombre}</p>
                    <span className="text-xs text-gray-500">
                      {new Date(comentario.fecha).toLocaleString('es-ES', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="text-gray-700 mt-1">{comentario.texto}</p>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}