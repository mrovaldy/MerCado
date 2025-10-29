import { useEffect, useState, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MagnifyingGlassIcon as SearchIcon,
  UserIcon,
  ShoppingBagIcon,
  CubeIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  TagIcon,
  SparklesIcon,
  HandRaisedIcon
} from '@heroicons/react/24/outline';
import BloqueNotificarme from '@/components/BloqueNotificarme';

export default function Resultados() {
  const location = useLocation();
  const contenedorRef = useRef(null);
  const [usuario, setUsuario] = useState(null);
  const [resultados, setResultados] = useState({
    cuentas: [],
    publicaciones: [],
    inventario: [],
  });
  const [activeTab, setActiveTab] = useState('publicaciones');

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('usuario'));
    setUsuario(u);

    if (location.state && location.state.resultados) {
      setResultados(location.state.resultados);
    } else {
      const datos = localStorage.getItem('resultadosBusqueda');
      if (datos) {
        setResultados(JSON.parse(datos));
        localStorage.removeItem('resultadosBusqueda');
      }
    }
  }, [location]);

  const { cuentas, publicaciones, inventario } = resultados;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-20 bg-white/80 backdrop-blur-md shadow-sm px-4 sm:px-6 py-4 border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SearchIcon className="h-6 w-6 text-violet-600" />
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Resultados de búsqueda
            </h1>
          </div>
          
          <div className="hidden md:flex items-center gap-1 text-sm">
            <span className="bg-violet-100 text-violet-800 px-3 py-1 rounded-full">
              {cuentas.length + publicaciones.length + inventario.length} resultados
            </span>
          </div>
        </div>
      </motion.div>

      {/* Tabs móviles */}
      <div className="md:hidden sticky top-16 z-10 bg-white border-b border-gray-200 px-4">
        <div className="flex overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('publicaciones')}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
              activeTab === 'publicaciones' 
                ? 'border-violet-600 text-violet-700' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <ShoppingBagIcon className="w-5 h-5 mx-auto mb-1" />
            Publicaciones
          </button>
          <button
            onClick={() => setActiveTab('cuentas')}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
              activeTab === 'cuentas' 
                ? 'border-violet-600 text-violet-700' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <UserIcon className="w-5 h-5 mx-auto mb-1" />
            Cuentas
          </button>
          <button
            onClick={() => setActiveTab('inventario')}
            className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
              activeTab === 'inventario' 
                ? 'border-violet-600 text-violet-700' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <CubeIcon className="w-5 h-5 mx-auto mb-1" />
            Inventario
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-6" ref={contenedorRef}>
          {/* CUENTAS */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-violet-50 to-indigo-50 px-5 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-violet-600" />
                Cuentas
                <span className="ml-auto bg-white text-violet-700 text-xs font-medium px-2 py-1 rounded-full">
                  {cuentas.length}
                </span>
              </h2>
            </div>
            
            <div className="divide-y divide-gray-200 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {cuentas.length ? (
                cuentas.map((c) => (
                  <motion.div 
                    key={c.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 transition-colors hover:bg-gray-50"
                  >
                    <Link to={`/perfil/${c.id}`} className="block">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-r from-violet-400 to-indigo-500 flex items-center justify-center text-white font-semibold">
                          {(c.nombreNegocio || c.nombre).charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 hover:text-violet-600 transition-colors">
                            {c.nombreNegocio || c.nombre}
                          </h3>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <MapPinIcon className="w-3 h-3 mr-1" />
                            <span>{c.direccion ? `${c.direccion}, ` : ''}{c.municipio}, {c.provincia}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="p-6 text-center">
                  <div className="mx-auto h-12 w-12 text-gray-400">
                    <UserIcon className="w-full h-full" />
                  </div>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No se encontraron cuentas</h3>
                  <p className="mt-1 text-sm text-gray-500">Prueba con otros términos de búsqueda</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* PUBLICACIONES */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-violet-50 to-indigo-50 px-5 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <ShoppingBagIcon className="h-5 w-5 text-violet-600" />
                Publicaciones
                <span className="ml-auto bg-white text-violet-700 text-xs font-medium px-2 py-1 rounded-full">
                  {publicaciones.length}
                </span>
              </h2>
            </div>
            
            <div className="divide-y divide-gray-200 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {publicaciones.length ? (
                publicaciones.map((p) => (
                  <motion.div 
                    key={p.id}
                    whileHover={{ scale: 1.01 }}
                    className={`p-4 transition-colors hover:bg-gray-50 ${
                      p.es_promocion ? 'bg-amber-50 hover:bg-amber-100' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-full ${
                        p.tipopublicacion === 'vendo'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {p.tipopublicacion === 'vendo' ? (
                          <TagIcon className="w-3 h-3 mr-1" />
                        ) : (
                          <HandRaisedIcon className="w-3 h-3 mr-1" />
                        )}
                        {p.tipopublicacion?.toUpperCase()}
                      </span>
                      
                      <Link
                        to={`/perfil/${p.nombrenegocio || p.nombreUsuario || 'cuenta'}`}
                        className="text-xs text-violet-700 hover:underline flex items-center"
                      >
                        <span className="truncate max-w-[100px]">
                          {p.nombrenegocio || p.nombreUsuario || 'Cuenta'}
                        </span>
                      </Link>
                    </div>

                    {Array.isArray(p.items) && p.items.length > 0 ? (
                      p.items.map((item, i) => (
                        <div key={i} className="mt-3 pt-3 border-t border-gray-100 first:border-t-0 first:mt-0 first:pt-0">
                          <h3 className="font-bold text-gray-900">{item.titulo}</h3>
                          <p className="text-sm text-gray-600 mt-1">{item.descripcion}</p>
                          
                          {item.precio && (
                            <div className="flex items-center mt-2 text-violet-700 font-semibold">
                              <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                              <span>
                                {Number(item.precio).toLocaleString('es-CU', {
                                  style: 'currency',
                                  currency: 'CUP',
                                  minimumFractionDigits: 0,
                                })}
                              </span>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500 italic mt-2">Sin productos listados</p>
                    )}

                    <div className="flex items-center text-xs text-gray-500 mt-3">
                      <MapPinIcon className="w-3 h-3 mr-1 flex-shrink-0" />
                      <span className="truncate">
                        {p.direccion ? `${p.direccion}, ` : ''}{p.municipio}, {p.provincia}
                      </span>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-6 text-center">
                  <div className="mx-auto h-12 w-12 text-gray-400">
                    <ShoppingBagIcon className="w-full h-full" />
                  </div>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No se encontraron publicaciones</h3>
                  <p className="mt-1 text-sm text-gray-500">Prueba con otros términos de búsqueda</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* INVENTARIO */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-violet-50 to-indigo-50 px-5 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <CubeIcon className="h-5 w-5 text-violet-600" />
                Lo tienen
                <span className="ml-auto bg-white text-violet-700 text-xs font-medium px-2 py-1 rounded-full">
                  {inventario.length}
                </span>
              </h2>
            </div>
            
            <div className="divide-y divide-gray-200 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {inventario.length ? (
                inventario.map((i) => (
                  <motion.div 
                    key={i.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 transition-colors hover:bg-gray-50"
                  >
                    <h3 className="font-bold text-gray-900">{i.nombre}</h3>
                    <p className="text-sm text-gray-600 mt-1">{i.descripcion}</p>
                    
                    <div className="flex items-center mt-2 text-violet-700 font-semibold">
                      <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                      <span>
                        {Number(i.precio).toLocaleString('es-CU', {
                          style: 'currency',
                          currency: 'CUP',
                          minimumFractionDigits: 0,
                        })}
                      </span>
                    </div>
                    
                    {i.nombrenegocio && (
                      <Link 
                        to={`/perfil/${i.id}`}
                        className="mt-2 inline-block text-sm text-violet-700 hover:underline"
                      >
                        {i.nombrenegocio}
                      </Link>
                    )}
                    
                    <div className="flex items-center text-xs text-gray-500 mt-2">
                      <MapPinIcon className="w-3 h-3 mr-1" />
                      <span>{i.direccion ? `${i.direccion}, ` : ''}{i.municipio}, {i.provincia}</span>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-6 text-center">
                  <div className="mx-auto h-12 w-12 text-gray-400">
                    <CubeIcon className="w-full h-full" />
                  </div>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No se encontraron productos</h3>
                  <p className="mt-1 text-sm text-gray-500">Prueba con otros términos de búsqueda</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>


{/* Mobile Tabs Content */}
<div className="md:hidden space-y-6">
  <AnimatePresence mode="wait">
    {activeTab === 'publicaciones' && (
      <motion.div
        key="publicaciones"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="px-5 py-4 border-b border-gray-200 bg-gradient-to-r from-violet-50 to-indigo-50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <ShoppingBagIcon className="h-5 w-5 text-violet-600" />
            Publicaciones
            <span className="ml-auto bg-white text-violet-700 text-xs font-medium px-2 py-1 rounded-full">
              {publicaciones.length}
            </span>
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200 max-h-[60vh] overflow-y-auto">
          {publicaciones.length ? (
            publicaciones.map((p) => (
              <motion.div 
                key={p.id}
                whileHover={{ scale: 1.01 }}
                className={`p-4 transition-colors hover:bg-gray-50 ${
                  p.es_promocion ? 'bg-amber-50 hover:bg-amber-100' : ''
                }`}
              >
                {/* Contenido igual que en desktop */}
                <div className="flex justify-between items-start mb-2">
                  <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-full ${
                    p.tipopublicacion === 'vendo'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {p.tipopublicacion === 'vendo' ? (
                      <TagIcon className="w-3 h-3 mr-1" />
                    ) : (
                      <HandRaisedIcon className="w-3 h-3 mr-1" />
                    )}
                    {p.tipopublicacion?.toUpperCase()}
                  </span>
                  
                  <Link
                    to={`/perfil/${p.nombrenegocio || p.nombreUsuario || 'cuenta'}`}
                    className="text-xs text-violet-700 hover:underline flex items-center"
                  >
                    <span className="truncate max-w-[100px]">
                      {p.nombrenegocio || p.nombreUsuario || 'Cuenta'}
                    </span>
                  </Link>
                </div>

                {Array.isArray(p.items) && p.items.length > 0 ? (
                  p.items.map((item, i) => (
                    <div key={i} className="mt-3 pt-3 border-t border-gray-100 first:border-t-0 first:mt-0 first:pt-0">
                      <h3 className="font-bold text-gray-900">{item.titulo}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.descripcion}</p>
                      
                      {item.precio && (
                        <div className="flex items-center mt-2 text-violet-700 font-semibold">
                          <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                          <span>
                            {Number(item.precio).toLocaleString('es-CU', {
                              style: 'currency',
                              currency: 'CUP',
                              minimumFractionDigits: 0,
                            })}
                          </span>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 italic mt-2">Sin productos listados</p>
                )}

                <div className="flex items-center text-xs text-gray-500 mt-3">
                  <MapPinIcon className="w-3 h-3 mr-1 flex-shrink-0" />
                  <span className="truncate">
                    {p.direccion ? `${p.direccion}, ` : ''}{p.municipio}, {p.provincia}
                  </span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="p-6 text-center">
              <div className="mx-auto h-12 w-12 text-gray-400">
                <ShoppingBagIcon className="w-full h-full" />
              </div>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No se encontraron publicaciones</h3>
              <p className="mt-1 text-sm text-gray-500">Prueba con otros términos de búsqueda</p>
            </div>
          )}
        </div>
      </motion.div>
    )}
    
    {activeTab === 'cuentas' && (
      <motion.div
        key="cuentas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="px-5 py-4 border-b border-gray-200 bg-gradient-to-r from-violet-50 to-indigo-50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <UserIcon className="h-5 w-5 text-violet-600" />
            Cuentas
            <span className="ml-auto bg-white text-violet-700 text-xs font-medium px-2 py-1 rounded-full">
              {cuentas.length}
            </span>
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200 max-h-[60vh] overflow-y-auto">
          {cuentas.length ? (
            cuentas.map((c) => (
              <motion.div 
                key={c.id}
                whileHover={{ scale: 1.01 }}
                className="p-4 transition-colors hover:bg-gray-50"
              >
                <Link to={`/perfil/${c.id}`} className="block">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-r from-violet-400 to-indigo-500 flex items-center justify-center text-white font-semibold">
                      {(c.nombreNegocio || c.nombre).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 hover:text-violet-600 transition-colors">
                        {c.nombreNegocio || c.nombre}
                      </h3>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <MapPinIcon className="w-3 h-3 mr-1" />
                        <span>{c.direccion ? `${c.direccion}, ` : ''}{c.municipio}, {c.provincia}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="p-6 text-center">
              <div className="mx-auto h-12 w-12 text-gray-400">
                <UserIcon className="w-full h-full" />
              </div>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No se encontraron cuentas</h3>
              <p className="mt-1 text-sm text-gray-500">Prueba con otros términos de búsqueda</p>
            </div>
          )}
        </div>
      </motion.div>
    )}
    
    {activeTab === 'inventario' && (
      <motion.div
        key="inventario"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="px-5 py-4 border-b border-gray-200 bg-gradient-to-r from-violet-50 to-indigo-50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <CubeIcon className="h-5 w-5 text-violet-600" />
            Lo tienen
            <span className="ml-auto bg-white text-violet-700 text-xs font-medium px-2 py-1 rounded-full">
              {inventario.length}
            </span>
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200 max-h-[60vh] overflow-y-auto">
          {inventario.length ? (
            inventario.map((i) => (
              <motion.div 
                key={i.id}
                whileHover={{ scale: 1.01 }}
                className="p-4 transition-colors hover:bg-gray-50"
              >
                <h3 className="font-bold text-gray-900">{i.nombre}</h3>
                <p className="text-sm text-gray-600 mt-1">{i.descripcion}</p>
                
                <div className="flex items-center mt-2 text-violet-700 font-semibold">
                  <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                  <span>
                    {Number(i.precio).toLocaleString('es-CU', {
                      style: 'currency',
                      currency: 'CUP',
                      minimumFractionDigits: 0,
                    })}
                  </span>
                </div>
                
                {i.nombrenegocio && (
                  <Link 
                    to={`/perfil/${i.id}`}
                    className="mt-2 inline-block text-sm text-violet-700 hover:underline"
                  >
                    {i.nombrenegocio}
                  </Link>
                )}
                
                <div className="flex items-center text-xs text-gray-500 mt-2">
                  <MapPinIcon className="w-3 h-3 mr-1" />
                  <span>{i.direccion ? `${i.direccion}, ` : ''}{i.municipio}, {i.provincia}</span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="p-6 text-center">
              <div className="mx-auto h-12 w-12 text-gray-400">
                <CubeIcon className="w-full h-full" />
              </div>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No se encontraron productos</h3>
              <p className="mt-1 text-sm text-gray-500">Prueba con otros términos de búsqueda</p>
            </div>
          )}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</div>

        {/* BLOQUE NOTIFICARME */}
        {usuario?.plan === 'premium' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <BloqueNotificarme tipoCuenta="cuenta_basica_pagada" />
          </motion.div>
        )}
      </div>
    </div>
  );
}