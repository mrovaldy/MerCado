import { motion } from 'framer-motion';

export default function TarjetaContenido({ pub }) {
  return (
    <>
      <div className="flex justify-between items-center">
        <span className={`text-xs px-3 py-1 font-semibold rounded-full ${
          pub.tipopublicacion === 'vendo'
            ? 'bg-green-100 text-green-700'
            : pub.tipopublicacion === 'busco'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-gray-100 text-gray-700'
        }`}>
          {pub.tipopublicacion?.toUpperCase()}
        </span>

        {pub.es_promocion && (
          <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
            PROMOCIÓN
          </span>
        )}
      </div>

      <div className="space-y-4">
        {pub.items?.map((item, i) => (
          <div key={i} className={`pt-3 ${i > 0 ? 'border-t border-gray-100 mt-3' : ''}`}>
            <h3 className="text-xl font-bold text-gray-900">{item.titulo}</h3>
            <p className="text-gray-600 mt-2 leading-relaxed">{item.descripcion}</p>

            {item.imagen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-3 rounded-xl overflow-hidden border border-gray-100 shadow-sm"
              >
                <img
                  src={`http://localhost:5000/${item.imagen.replace(/^\/+/, '')}`}
                  alt={item.titulo}
                  className="w-full h-auto max-h-80 object-cover"
                  loading="lazy"
                />
              </motion.div>
            )}

            {item.precio && (
              <p className="text-2xl font-bold text-purple-600 mt-3">
                {Number(item.precio).toLocaleString('es-CU', {
                  style: 'currency',
                  currency: 'CUP',
                  minimumFractionDigits: 0
                })}
              </p>
            )}
          </div>
        ))}
      </div>

      {pub.direccion && (
        <div className="text-sm text-gray-500 mt-2">
          <p className="text-xs text-gray-400 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {pub.direccion}
          </p>
        </div>
      )}
    </>
  );
}