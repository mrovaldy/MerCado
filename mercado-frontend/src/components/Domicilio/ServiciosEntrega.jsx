import React, { useEffect, useState } from 'react';
import PanelDomicilios from './PanelDomicilios';
import ListaRepartidores from './ListaRepartidores';
import useUsuario from '../../hooks/useUsuario';
import RepartidoresAfiliados from './RepartidoresAfiliados'; // Ensure this import is correct
import { obtenerRepartidoresActivos } from '../../api/domiciliosApi'; // Ensure this path is correct

export default function ServiciosDeEntrega() {
  const contexto = useUsuario();
  const usuario = contexto?.usuario;
  const [repartidoresZona, setRepartidoresZona] = useState([]);
  const [loadingZona, setLoadingZona] = useState(true);

  useEffect(() => {
    const cargarRepartidoresZona = async () => {
      setLoadingZona(true);
      try {
        if (usuario?.provincia && usuario?.municipio) {
          const repartidores = await obtenerRepartidoresActivos(
            usuario.provincia,
            usuario.municipio
          );
          setRepartidoresZona(repartidores);
        } else {
          // If no province/municipio, implicitly no active local drivers
          setRepartidoresZona([]);
        }
      } catch (err) {
        console.error('Error cargando repartidores de zona:', err);
        setRepartidoresZona([]);
      } finally {
        setLoadingZona(false);
      }
    };

    // Only attempt to load zone drivers if user ID is available
    if (usuario?.id) {
      cargarRepartidoresZona();
    } else {
      // If no user (or no ID), reset loading state and clear drivers
      setLoadingZona(false);
      setRepartidoresZona([]);
    }
  }, [usuario]); // Depend on 'usuario' to refetch if user data changes

  // Pantalla de carga inicial para todo el servicio (when user data is still loading)
  // This loader shows if there's no user object yet AND we're still trying to load zone drivers.
  if (!usuario && loadingZona) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="flex flex-col items-center space-y-4 p-8 bg-white rounded-2xl shadow-xl animate-pulse w-full max-w-4xl">
          <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xl text-gray-700 font-semibold">Cargando tus servicios y repartidores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12"> {/* Uniform width for both main containers */}

        {/* Panel de Gestión de Servicios (PanelDomicilios) */}
        {usuario?.id ? (
          <PanelDomicilios />
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-200">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 pb-4 border-b-2 border-indigo-100 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-600">
                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a8.75 8.75 0 00.215-.105 1.68 1.68 0 00.34-.24l.05-.034c.114-.076.23-.157.35-.24L21 12.825V8.7c0-.204-.028-.407-.083-.602l-1.071-4.034A1.875 1.875 0 0017.716 3H6.284a1.875 1.875 0 00-1.892 1.064L3.083 8.098A1.97 1.97 0 003 8.7v4.125l9.75 8.275zM12 14.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
              </svg>
              <span>Accede a tus servicios</span>
            </h2>
            <p className="text-xl text-gray-700 font-medium leading-relaxed mt-4">
              <span className="text-indigo-600 font-bold">¡Hola!</span> Para gestionar tus servicios de entrega o transporte, por favor, <strong className="text-indigo-700">inicia sesión</strong>.
            </p>
          </div>
        )}

        {/* Sección de Repartidores en tu Zona */}
        {usuario?.id && ( // Only show if user is logged in
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 pb-4 border-b-2 border-indigo-100 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-600">
                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a8.75 8.75 0 00.215-.105 1.68 1.68 0 00.34-.24l.05-.034c.114-.076.23-.157.35-.24L21 12.825V8.7c0-.204-.028-.407-.083-.602l-1.071-4.034A1.875 1.875 0 0017.716 3H6.284a1.875 1.875 0 00-1.892 1.064L3.083 8.098A1.97 1.97 0 003 8.7v4.125l9.75 8.275zM12 14.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
              </svg>
              <span>
                {usuario?.municipio && usuario?.provincia
                  ? `Repartidores Activos en ${usuario.municipio}, ${usuario.provincia}`
                  : 'Repartidores Activos Cerca de Ti'}
              </span>
            </h2>

            {loadingZona ? (
              <div className="text-center py-8">
                <div className="flex flex-col items-center space-y-4">
                  <svg className="animate-spin h-8 w-8 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="text-lg text-gray-600">Buscando repartidores en tu zona...</p>
                </div>
              </div>
            ) : (
              <>
                {repartidoresZona.length > 0 ? (
                  <ListaRepartidores
                    repartidores={repartidoresZona}
                    provincia={usuario?.provincia}
                    municipio={usuario?.municipio}
                  />
                ) : (
                  <div className="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <p className="text-xl text-gray-600 font-medium">
                      Actualmente no se encontraron repartidores activos en tu zona.
                    </p>
                    <p className="text-md text-gray-500 mt-2">
                      Vuelve a intentarlo más tarde o verifica tu ubicación.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Sección de Repartidores Afiliados - Moverla a su propia sección */}
        {usuario?.id && ( // Only show if user is logged in
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 pb-4 border-b-2 border-indigo-100 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-600">
                <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
              </svg>
              <span>Tus Repartidores Afiliados</span>
            </h2>
            <RepartidoresAfiliados />
          </div>
        )}
      </div>
    </div>
  );
}