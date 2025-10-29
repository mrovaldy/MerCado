import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  HandCoins,
  BriefcaseBusiness,
  Search,
  LayoutDashboard,
  LogIn,
  UserPlus,
  Menu,
  X,
  Heart,
} from 'lucide-react';
import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useUsuario from '../hooks/useUsuario';
import PanelBusqueda from './PanelBusqueda';
import BotonProponerServicio from './Servicios/BotonProponerServicio';

const IconoMensajesHeader = lazy(() => import('./IconoMensajesHeader'));
const NotificacionesHeader = lazy(() => import('@/components/NotificacionesHeader'));

export default function HeaderGeneral() {
  const location = useLocation();
  const [mostrarBusqueda, setMostrarBusqueda] = useState(false);
  const [mostrarMenuMobile, setMostrarMenuMobile] = useState(false);
  const [rutaDashboard, setRutaDashboard] = useState(null);
  const [nuevosMensajes, setNuevosMensajes] = useState(0);
  const [tipoSeleccionado, setTipoSeleccionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  const token = localStorage.getItem('token');
  const { usuario } = useUsuario();
  const mostrarIrAlPanel = token && !location.pathname.includes('/dashboard') && rutaDashboard;

  useEffect(() => {
    if (token && usuario) {
      const tipo = usuario.tipo;
      setRutaDashboard(tipo === 'cuenta_comercial' ? '/dashboard-negocio' : '/dashboard-usuario');
    } else {
      setRutaDashboard(null);
    }
  }, [location, token, usuario]);

  const commonLinkClasses = "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200";
  const hoverTextClasses = "hover:text-violet-600 hover:bg-white/20";
  const primaryButtonClasses = "bg-white text-violet-600 hover:bg-white/90 shadow-sm";
  const secondaryButtonClasses = "border border-white text-white hover:bg-white/10";

  return (
    <>
      <div className="relative">
        {/* Contenido del header */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-2">
  <div className="h-16 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent"
              >
                MerCado
              </motion.div>
            </Link>

            {/* Navegación escritorio */}
            <nav className="hidden lg:flex items-center gap-2 text-sm font-medium">
              <Link to="/" className={`${commonLinkClasses} text-violet-700 ${hoverTextClasses}`}>
                <Home size={18} />
                <span>Inicio</span>
              </Link>
              <Link to="/cambio-divisas-publico" className={`${commonLinkClasses} text-violet-700 ${hoverTextClasses}`}>
                <HandCoins size={18} />
                <span>Divisas</span>
              </Link>
              <Link to="/ofertas-empleo" className={`${commonLinkClasses} text-violet-700 ${hoverTextClasses}`}>
                <BriefcaseBusiness size={18} />
                <span>Empleo</span>
              </Link>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMostrarBusqueda(true)}
                className={`${commonLinkClasses} text-violet-700 ${hoverTextClasses}`}
              >
                <Search size={18} />
                <span>Buscar</span>
              </motion.button>

              {token ? (
                <>
                  <Link to="/mis-intereses" className={`${commonLinkClasses} text-violet-700 ${hoverTextClasses}`}>
                    <Heart size={18} />
                    <span>Favoritos</span>
                  </Link>
                  
                  <div className="flex items-center gap-2 ml-2">
                    <Suspense fallback={
                      <div className="w-8 h-8 rounded-full bg-white/20 animate-pulse" />
                    }>
                      <IconoMensajesHeader glassMode />
                    </Suspense>
                    
                    <Suspense fallback={
                      <div className="w-8 h-8 rounded-full bg-white/20 animate-pulse" />
                    }>
                      <NotificacionesHeader glassMode />
                    </Suspense>
                  </div>

                  <BotonProponerServicio
                    onSeleccion={(tipo) => {
                      setTipoSeleccionado(tipo);
                      setMostrarModal(true);
                    }}
                    className={`${primaryButtonClasses} ${commonLinkClasses} px-4 font-medium`}
                  />
                  
                  {mostrarIrAlPanel && (
                    <Link
                      to={rutaDashboard}
                      className={`${primaryButtonClasses} ${commonLinkClasses} px-4 font-medium`}
                    >
                      <LayoutDashboard size={18} />
                      <span>Panel</span>
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className={`${secondaryButtonClasses} ${commonLinkClasses} px-4`}
                  >
                    <LogIn size={18} />
                    <span>Ingresar</span>
                  </Link>
                  <Link
                    to="/registro"
                    className={`${primaryButtonClasses} ${commonLinkClasses} px-4 font-medium`}
                  >
                    <UserPlus size={18} />
                    <span>Registro</span>
                  </Link>
                </>
              )}
            </nav>

            {/* Navegación móvil */}
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={() => setMostrarBusqueda(true)}
                className="p-2 text-violet-700 hover:bg-white/20 rounded-full transition-colors"
              >
                <Search size={20} />
              </button>

              {token && (
                <div className="flex items-center gap-1">
                  <Suspense fallback={
                    <div className="w-8 h-8 rounded-full bg-white/20 animate-pulse" />
                  }>
                    <IconoMensajesHeader glassMode mobile />
                  </Suspense>
                  
                  <Suspense fallback={
                    <div className="w-8 h-8 rounded-full bg-white/20 animate-pulse" />
                  }>
                    <NotificacionesHeader glassMode mobile />
                  </Suspense>
                </div>
              )}

              <button
                onClick={() => setMostrarMenuMobile(prev => !prev)}
                className="p-2 text-violet-700 hover:bg-white/20 rounded-full transition-colors"
              >
                {mostrarMenuMobile ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        <AnimatePresence>
          {mostrarMenuMobile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white/90 backdrop-blur-lg border-t border-white/20 shadow-lg overflow-hidden"
            >
              <div className="px-4 py-3 space-y-2">
                <Link 
                  to="/" 
                  className={`${commonLinkClasses} text-violet-700 hover:bg-white/20 justify-start`} 
                  onClick={() => setMostrarMenuMobile(false)}
                >
                  <Home size={20} />
                  <span>Inicio</span>
                </Link>
                
                <Link 
                  to="/cambio-divisas-publico" 
                  className={`${commonLinkClasses} text-violet-700 hover:bg-white/20 justify-start`} 
                  onClick={() => setMostrarMenuMobile(false)}
                >
                  <HandCoins size={20} />
                  <span>Divisas</span>
                </Link>
                
                <Link 
                  to="/ofertas-empleo" 
                  className={`${commonLinkClasses} text-violet-700 hover:bg-white/20 justify-start`} 
                  onClick={() => setMostrarMenuMobile(false)}
                >
                  <BriefcaseBusiness size={20} />
                  <span>Empleo</span>
                </Link>
                
                {token && (
                  <>
                    <Link
                      to="/mis-intereses"
                      className={`${commonLinkClasses} text-violet-700 hover:bg-white/20 justify-start`}
                      onClick={() => setMostrarMenuMobile(false)}
                    >
                      <Heart size={20} />
                      <span>Favoritos</span>
                    </Link>
                    
                    <BotonProponerServicio
                      onSeleccion={(tipo) => {
                        setTipoSeleccionado(tipo);
                        setMostrarModal(true);
                        setMostrarMenuMobile(false);
                      }}
                      className={`${primaryButtonClasses} ${commonLinkClasses} w-full justify-center font-medium`}
                      mobile
                    />
                    
                    {mostrarIrAlPanel && (
                      <Link
                        to={rutaDashboard}
                        className={`${primaryButtonClasses} ${commonLinkClasses} w-full justify-center font-medium`}
                        onClick={() => setMostrarMenuMobile(false)}
                      >
                        <LayoutDashboard size={20} />
                        <span>Ir al Panel</span>
                      </Link>
                    )}
                  </>
                )}
                
                {!token && (
                  <div className="pt-2 space-y-2">
                    <Link
                      to="/login"
                      className={`${secondaryButtonClasses} ${commonLinkClasses} w-full justify-center`}
                      onClick={() => setMostrarMenuMobile(false)}
                    >
                      <LogIn size={20} />
                      <span>Iniciar sesión</span>
                    </Link>
                    <Link
                      to="/registro"
                      className={`${primaryButtonClasses} ${commonLinkClasses} w-full justify-center font-medium`}
                      onClick={() => setMostrarMenuMobile(false)}
                    >
                      <UserPlus size={20} />
                      <span>Registrarse</span>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <PanelBusqueda abierto={mostrarBusqueda} cerrar={() => setMostrarBusqueda(false)} />
    </>
  );
}