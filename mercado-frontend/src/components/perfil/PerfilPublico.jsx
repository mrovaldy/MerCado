import { useParams } from 'react-router-dom';
import { useEffect, useState, lazy, Suspense } from 'react';
import { 
  DocumentMagnifyingGlassIcon, 
  CubeIcon, 
  NewspaperIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

// Componentes lazy-loaded
const DescripcionPerfil = lazy(() => import('./DescripcionPerfil'));
const TarjetaPublicacion = lazy(() => import('../../components/publicaciones/TarjetaPublicacion'));
const TarjetaInventarioPublico = lazy(() => import('../../pages/negocio/inventario/TarjetaInventarioPublico'));

// --- Componente Reutilizable para Estado Vacío ---
const EmptyState = ({ icon, message, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center bg-white p-8 rounded-xl shadow-sm border border-dashed border-gray-200"
  >
    <div className="mx-auto w-14 h-14 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-full flex items-center justify-center">
      {icon}
    </div>
    <h3 className="mt-5 text-lg font-semibold text-gray-800">{message}</h3>
    <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">{description}</p>
  </motion.div>
);

// --- Componente Reutilizable para Spinner ---
const Spinner = () => (
  <div className="flex justify-center items-center p-10">
    <div className="w-10 h-10 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
  </div>
);

const PerfilPublico = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('publicaciones');
  
  // Estados para Publicaciones
  const [publicaciones, setPublicaciones] = useState([]);
  const [paginaPubs, setPaginaPubs] = useState(1);
  const [hayMasPubs, setHayMasPubs] = useState(true);
  const [cargandoPubs, setCargandoPubs] = useState(false);

  // Estados para Inventario
  const [inventario, setInventario] = useState([]);
  const [paginaInv, setPaginaInv] = useState(1);
  const [hayMasInv, setHayMasInv] = useState(true);
  const [cargandoInv, setCargandoInv] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  
  // Estado general
  const [cuentaId, setCuentaId] = useState(null);

  useEffect(() => {
    if (id) {
      const obtenerCuentaPorNombre = async (nombre) => {
        try {
          const res = await fetch(`http://localhost:5000/api/perfil/por-nombre/${encodeURIComponent(nombre)}`);
          const data = await res.json();
          if (data?.usuario?.id) {
            setCuentaId(data.usuario.id);
          }
        } catch (error) {
          console.error('Error al obtener cuenta por nombre:', error);
        }
      };
      obtenerCuentaPorNombre(id);
    }
  }, [id]);

  useEffect(() => {
    if (cuentaId) {
      cargarPublicaciones(true);
    }
  }, [cuentaId]);
  
  const cargarPublicaciones = async (esReset = false) => {
    if (cargandoPubs || (!hayMasPubs && !esReset)) return;
    setCargandoPubs(true);
    
    const currentPage = esReset ? 1 : paginaPubs;

    try {
      const url = `http://localhost:5000/api/publicaciones/por-cuenta/${cuentaId}?page=${currentPage}`;
      const res = await fetch(url);
      const data = await res.json();
      const pubsRecibidas = data?.publicaciones || [];

      if (pubsRecibidas.length > 0) {
        setPublicaciones(prev => esReset ? pubsRecibidas : [...prev, ...pubsRecibidas]);
        setPaginaPubs(prev => prev + 1);
      } else {
        setHayMasPubs(false);
        if (esReset) setPublicaciones([]);
      }
    } catch (error) {
      console.error('Error al cargar publicaciones:', error);
    } finally {
      setCargandoPubs(false);
    }
  };

  const cargarInventario = async (esReset = false) => {
    if (cargandoInv || (!hayMasInv && !esReset)) return;
    setCargandoInv(true);

    const currentPage = esReset ? 1 : paginaInv;
    const query = busqueda;

    try {
      const url = `http://localhost:5000/api/inventario/por-cuenta/${encodeURIComponent(id)}?page=${currentPage}&q=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      const data = await res.json();
      const itemsRecibidos = data.items || [];
  
      if (itemsRecibidos.length > 0) {
        setInventario(prev => esReset ? itemsRecibidos : [...prev, ...itemsRecibidos]);
        setPaginaInv(prev => prev + 1);
        setHayMasInv(true);
      } else {
        setHayMasInv(false);
        if (esReset) setInventario([]);
      }
    } catch (error) {
      console.error('Error al cargar inventario:', error);
    } finally {
      setCargandoInv(false);
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === 'inventario' && inventario.length === 0) {
      cargarInventario(true);
    }
    if (tab === 'publicaciones' && publicaciones.length === 0) {
      cargarPublicaciones(true);
    }
  };

  const handleSearchChange = (e) => {
    setBusqueda(e.target.value);
    setPaginaInv(1);
    setHayMasInv(true);
    cargarInventario(true);
  };

  const isLoading = activeTab === 'publicaciones' ? cargandoPubs : cargandoInv;
  const hasMore = activeTab === 'publicaciones' ? hayMasPubs : hayMasInv;
  const loadMoreAction = activeTab === 'publicaciones' ? cargarPublicaciones : cargarInventario;

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        <Suspense fallback={<Spinner />}>
          <DescripcionPerfil />
        </Suspense>

        {/* --- Pestañas de Navegación --- */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex gap-6" aria-label="Tabs">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTabClick('publicaciones')}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'publicaciones' 
                  ? 'border-violet-600 text-violet-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <NewspaperIcon className="w-5 h-5" />
              Publicaciones
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTabClick('inventario')}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'inventario' 
                  ? 'border-violet-600 text-violet-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <CubeIcon className="w-5 h-5" />
              Inventario
            </motion.button>
          </nav>
        </div>

        {/* --- Contenido de las Pestañas --- */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'publicaciones' && (
              <motion.div
                key="publicaciones"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                {!cargandoPubs && publicaciones.length === 0 && (
                  <EmptyState 
                    icon={<NewspaperIcon className="w-7 h-7 text-gray-400"/>} 
                    message="Sin publicaciones" 
                    description="Esta cuenta todavía no ha compartido ninguna publicación." 
                  />
                )}
                
                <Suspense fallback={<Spinner />}>
                  {publicaciones.map((pub, index) => (
                    <motion.div
                      key={pub.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <TarjetaPublicacion pub={pub} />
                    </motion.div>
                  ))}
                </Suspense>
              </motion.div>
            )}

            {activeTab === 'inventario' && (
              <motion.div
                key="inventario"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                <div className="flex justify-end">
                  <div className="relative w-full md:w-1/3">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Buscar en inventario..."
                      value={busqueda}
                      onChange={handleSearchChange}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {!cargandoInv && inventario.length === 0 && (
                  <EmptyState 
                    icon={<CubeIcon className="w-7 h-7 text-gray-400"/>} 
                    message="Inventario vacío" 
                    description="No se encontraron productos en el inventario de esta cuenta." 
                  />
                )}

                <Suspense fallback={<Spinner />}>
                  {inventario.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {inventario.map((producto, index) => (
                        <motion.div
                          key={producto.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <TarjetaInventarioPublico producto={producto} index={index} />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading && <Spinner />}
        </div>
        
        {/* --- Botón Cargar Más --- */}
        {hasMore && !isLoading && (
          <div className="text-center mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => loadMoreAction()}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium rounded-lg hover:from-violet-700 hover:to-indigo-700 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500"
            >
              <ArrowPathIcon className="w-5 h-5" />
              {isLoading ? 'Cargando...' : 'Cargar más'}
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerfilPublico;