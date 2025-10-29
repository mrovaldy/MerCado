import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react';
import { 
  MegaphoneIcon, 
  SparklesIcon, 
  DocumentMagnifyingGlassIcon,
  FunnelIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { 
  FireIcon,
  ShoppingBagIcon,
  HandRaisedIcon
} from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';
import { useUsuario } from '../context/AuthProvider';
import BotonFlotante from '@/components/BotonFlotante';

// Componentes lazy-loaded
const TarjetaPublicacion = lazy(() => import('../components/publicaciones/TarjetaPublicacion'));
const TarjetaAnuncio = lazy(() => import('../components/TarjetaAnuncio'));
const ModalNuevaPublicacion = lazy(() => import('../components/ModalNuevaPublicacion'));

// --- Componentes de UI Reutilizables ---
const LoadingSpinner = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex justify-center items-center py-20"
  >
    <div className="w-12 h-12 border-4 border-slate-200 border-t-violet-600 rounded-full animate-spin"></div>
  </motion.div>
);

const EmptyFeed = ({ onRefresh }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center bg-white p-8 rounded-2xl shadow-sm border border-dashed border-gray-200 mt-6"
  >
    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-full flex items-center justify-center">
      <DocumentMagnifyingGlassIcon className="w-8 h-8 text-purple-500" />
    </div>
    <h3 className="mt-5 text-xl font-bold text-slate-800">No hay publicaciones</h3>
    <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
      Parece que no hay nada nuevo por aquí. ¡Sé el primero en publicar algo o intenta refrescar!
    </p>
    <button
      onClick={onRefresh}
      className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-gray-50 transition-colors"
    >
      <ArrowPathIcon className="w-4 h-4" />
      Refrescar
    </button>
  </motion.div>
);

const FilterButton = ({ active, children, onClick, color }) => {
  const colors = {
    violet: 'bg-violet-600 text-white shadow-lg shadow-violet-100',
    green: 'bg-green-600 text-white shadow-lg shadow-green-100',
    amber: 'bg-amber-500 text-white shadow-lg shadow-amber-100',
    slate: 'bg-slate-800 text-white shadow-lg shadow-slate-100'
  };
  
  const inactiveColors = {
    violet: 'bg-white text-slate-700 hover:bg-violet-50 border border-gray-200',
    green: 'bg-white text-slate-700 hover:bg-green-50 border border-gray-200',
    amber: 'bg-white text-slate-700 hover:bg-amber-50 border border-gray-200',
    slate: 'bg-white text-slate-700 hover:bg-slate-50 border border-gray-200'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
        active ? colors[color] : inactiveColors[color]
      }`}
    >
      {children}
    </motion.button>
  );
};

export default function Home() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [hayMas, setHayMas] = useState(true);
  const mainRef = useRef(null);
  const observer = useRef();
  const { usuario } = useUsuario();

  // Función para cargar publicaciones con paginación
  const fetchPublicaciones = useCallback(async (pagina = 1, refrescar = false) => {
    try {
      const res = await fetch(`http://localhost:5000/api/publicaciones/feed/publico?pagina=${pagina}`);
      const data = await res.json();
      
      if (refrescar) {
        setPublicaciones(data);
      } else {
        setPublicaciones(prev => [...prev, ...data]);
      }
      
      setHayMas(data.length === 10); // Asumiendo 10 items por página
    } catch (error) {
      console.error('Error al cargar publicaciones:', error);
    } finally {
      setCargando(false);
      setRefreshing(false);
    }
  }, []);

  // Efecto para carga inicial y cambios de página
  useEffect(() => {
    setCargando(true);
    fetchPublicaciones(1, true);
  }, [fetchPublicaciones]);

  // Scroll infinito
  const ultimoElementoRef = useCallback(node => {
    if (cargando) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hayMas) {
        setPagina(prev => prev + 1);
        fetchPublicaciones(pagina + 1);
      }
    });
    
    if (node) observer.current.observe(node);
  }, [cargando, hayMas, fetchPublicaciones, pagina]);

  const handleRefresh = () => {
    setRefreshing(true);
    setPagina(1);
    fetchPublicaciones(1, true);
  };

  const publicacionesFiltradas =
    filtro === 'todos'
      ? publicaciones
      : publicaciones.filter((pub) => pub.tipopublicacion === filtro);

  return (
    <div className="h-screen flex bg-gradient-to-br from-slate-50 to-gray-50">
      {/* --- Barra Lateral --- */}
      <aside className="hidden md:block w-64 h-full bg-white border-r border-slate-200 p-6 overflow-y-auto">
        <div className="sticky top-0 pt-2 space-y-6">
          <div className="bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <MegaphoneIcon className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-lg">Anuncio Especial</h2>
            </div>
            <p className="mt-3 text-sm opacity-90">¡Promoción exclusiva! Hasta 50% de descuento en envíos nacionales este mes.</p>
            <button className="mt-4 w-full text-center text-xs font-medium bg-white/20 py-1.5 rounded-lg hover:bg-white/30 transition-colors">
              Ver detalles
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <FunnelIcon className="w-4 h-4 text-slate-500" />
              Filtros avanzados
            </h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" id="promociones" className="rounded text-violet-600" />
                <label htmlFor="promociones">Solo promociones</label>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" id="cercanos" className="rounded text-violet-600" />
                <label htmlFor="cercanos">Cercanos a mí</label>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* --- Contenido Principal --- */}
      <main ref={mainRef} className="flex-1 h-full overflow-y-auto">
        <div className="max-w-3xl mx-auto p-4 sm:p-6">
          {/* --- Header --- */}
          <div className="sticky top-0 z-20 pt-6 pb-4 bg-gradient-to-b from-white via-white/90 to-transparent backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-violet-100 rounded-xl">
                  <SparklesIcon className="w-6 h-6 text-violet-600" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Explorar Publicaciones</h1>
              </div>
              
              {usuario?.plan && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full">
                  Plan: <span className="text-violet-700 capitalize">{usuario.plan}</span>
                </span>
              )}
            </div>
            
            {/* --- Filtros --- */}
            <motion.div 
              className="flex gap-3 pt-6 pb-2 overflow-x-auto scrollbar-hide"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <FilterButton 
                active={filtro === 'todos'} 
                onClick={() => setFiltro('todos')}
                color="violet"
              >
                <FireIcon className="w-4 h-4" />
                Todos
              </FilterButton>
              
              <FilterButton 
                active={filtro === 'vendo'} 
                onClick={() => setFiltro('vendo')}
                color="green"
              >
                <ShoppingBagIcon className="w-4 h-4" />
                Vendo
              </FilterButton>
              
              <FilterButton 
                active={filtro === 'busco'} 
                onClick={() => setFiltro('busco')}
                color="amber"
              >
                <HandRaisedIcon className="w-4 h-4" />
                Busco
              </FilterButton>
            </motion.div>
          </div>

          {/* --- Lista de Publicaciones --- */}
          <div className="mt-4 flex flex-col gap-6 pb-24">
            {cargando ? (
              <LoadingSpinner />
            ) : publicacionesFiltradas.length === 0 ? (
              <EmptyFeed onRefresh={handleRefresh} />
            ) : (
              <AnimatePresence>
                {publicacionesFiltradas.map((pub, index) => (
                  <motion.div
                    key={pub.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    ref={index === publicacionesFiltradas.length - 1 ? ultimoElementoRef : null}
                  >
                    <Suspense fallback={
                      <div className="bg-white rounded-xl p-4 h-40 animate-pulse"></div>
                    }>
                      {pub.tipopublicacion === 'anuncio' ? (
                        <TarjetaAnuncio key={pub.id} data={pub} />
                      ) : (
                        <TarjetaPublicacion key={pub.id} pub={pub} />
                      )}
                    </Suspense>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* --- Botón Flotante y Modal --- */}
        <BotonFlotante onAbrirModal={() => setModalAbierto(true)} />
        
        <Suspense fallback={null}>
          {modalAbierto && (
            <ModalNuevaPublicacion
              visible={modalAbierto}
              onClose={() => setModalAbierto(false)}
              onPublicar={(nueva) => {
                setPublicaciones((prev) => [nueva, ...prev]);
                setModalAbierto(false);
              }}
            />
          )}
        </Suspense>
      </main>
    </div>
  );
}