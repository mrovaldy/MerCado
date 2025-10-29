import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { Switch } from '@headlessui/react';
import useUsuario from '../../hooks/useUsuario';

const API = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
});

export default function PanelDomicilios() {
  const { usuario } = useUsuario();

  const [datos, setDatos] = useState(null); // Data for user's own service (repartidor/conductor)
  const [tipoServicio, setTipoServicio] = useState(null); // 'repartidor' or 'conductor'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDatos = async () => {
      let isServiceFound = false;
      try {
        const resRep = await API.get('/api/domicilios/perfil-repartidor');
        if (resRep?.data && Object.keys(resRep.data).length > 0) {
          setDatos(resRep.data);
          setTipoServicio('repartidor');
          isServiceFound = true;
        }
      } catch (error) {
        // console.warn('No repartidor profile found or error:', error); // For debugging
      }

      if (!isServiceFound) {
        try {
          const resCond = await API.get('/api/transporte/mis-datos');
          if (resCond?.data && Object.keys(resCond.data).length > 0) {
            setDatos(resCond.data);
            setTipoServicio('conductor');
            isServiceFound = true;
          }
        } catch (error2) {
          // console.warn('No conductor profile found or error:', error2); // For debugging
        }
      }

      setLoading(false); // Set loading to false after attempting both fetches
    };

    if (usuario?.id) {
      fetchDatos();
    } else {
      setLoading(false); // If no user, stop loading immediately
      setDatos(null);
      setTipoServicio(null);
    }
  }, [usuario]); // Depend on usuario to refetch if user changes

  const cambiarEstado = async (nuevoEstado) => {
    try {
      const endpoint =
        tipoServicio === 'repartidor'
          ? '/api/domicilios/estado-repartidor'
          : '/api/transporte/estado-conductor';

      await API.patch(endpoint, { activo: nuevoEstado });
      setDatos((prev) => ({ ...prev, activo: nuevoEstado }));
      toast.success('Estado actualizado con éxito.');
    } catch (error) {
      console.error(error);
      toast.error('Error al cambiar el estado.');
    }
  };

  // El componente se renderiza DENTRO del max-w-4xl mx-auto del padre (ServiciosDeEntrega)
  // Por lo tanto, no necesita su propio max-w-Xxl. Solo el estilo de la tarjeta.
  const cardClasses = "bg-white rounded-2xl shadow-xl p-8 border border-gray-200";

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className={`flex flex-col items-center space-y-4 p-8 animate-pulse w-full max-w-4xl ${cardClasses}`}>
          <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xl text-gray-700 font-semibold">Cargando tu panel de servicios...</p>
        </div>
      </div>
    );
  }

  // If not loading and no user logged in
  if (!usuario?.id) {
    return (
      // Este div se muestra directamente en lugar del PanelDomicilios, por lo que necesita el max-w-4xl
      // y las clases de estilo de tarjeta para ser uniforme.
      <div className="py-10 px-4 sm:px-6 lg:px-8"> {/* Remueve bg-gradient para no duplicar */}
        <div className={`max-w-4xl mx-auto text-center ${cardClasses}`}>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 pb-4 border-b-2 border-indigo-100 flex items-center justify-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-600">
              <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a8.75 8.75 0 00.215-.105 1.68 1.68 0 00.34-.24l.05-.034c.114-.076.23-.157.35-.24L21 12.825V8.7c0-.204-.028-.407-.083-.602l-1.071-4.034A1.875 1.875 0 0017.716 3H6.284a1.875 1.875 0 00-1.892 1.064L3.083 8.098A1.97 1.97 0 003 8.7v4.125l9.75 8.275zM12 14.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
            </svg>
            <span>Accede a tus servicios</span>
          </h2>
          <p className="text-xl text-gray-700 font-medium leading-relaxed mt-4">
            <span className="text-indigo-600 font-bold">¡Hola!</span> Para gestionar tus servicios de entrega o transporte, por favor, <strong className="text-indigo-700">inicia sesión</strong>.
          </p>
        </div>
      </div>
    );
  }

  // Display if data is found for the user's service
  if (datos) {
    return (
      // El contenedor principal de PanelDomicilios ahora usa las clases de estilo de tarjeta
      // para coincidir con la sección de repartidores.
      <div className={cardClasses}> {/* Aplica las clases de tarjeta aquí */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 pb-4 border-b-2 border-indigo-100 flex items-center justify-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-600">
            <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a8.75 8.75 0 00.215-.105 1.68 1.68 0 00.34-.24l.05-.034c.114-.076.23-.157.35-.24L21 12.825V8.7c0-.204-.028-.407-.083-.602l-1.071-4.034A1.875 1.875 0 0017.716 3H6.284a1.875 1.875 0 00-1.892 1.064L3.083 8.098A1.97 1.97 0 003 8.7v4.125l9.75 8.275zM12 14.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
          </svg>
          <span>Panel de {tipoServicio === 'repartidor' ? 'Domicilios' : 'Transporte'}</span>
        </h2>

        <div className="space-y-5 text-gray-800 text-lg">
          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <strong className="text-gray-700">Tipo de transporte:</strong>{' '}
            <span className="font-semibold capitalize">{datos.transporte || datos.tipo_transporte || 'No especificado'}</span>
          </div>
          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <strong className="text-gray-700">Área de cobertura:</strong>{' '}
            <span className="font-semibold">{Array.isArray(datos.cobertura) ? datos.cobertura.join(', ') : datos.cobertura || 'No especificada'}</span>
          </div>
          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <strong className="text-gray-700">Disponibilidad:</strong>{' '}
            <span className="font-semibold">{Array.isArray(datos.disponibilidad) && datos.disponibilidad.length > 0 ? datos.disponibilidad.join(', ') : 'No especificada'}</span>
          </div>
          {datos.comentarios && (
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <strong className="text-gray-700">Comentarios:</strong>{' '}
              <p className="mt-2 text-base">{Array.isArray(datos.comentarios) ? datos.comentarios.join(', ') : datos.comentarios}</p>
            </div>
          )}

          <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm">
            <strong className="text-gray-700">Estado:</strong>
            <div className="flex items-center gap-3">
              <Switch
                checked={datos.activo}
                onChange={cambiarEstado}
                className={`${datos.activo ? 'bg-green-600' : 'bg-red-400'} relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
              >
                <span className="sr-only">Activar/Desactivar servicio</span>
                <span className={`${datos.activo ? 'translate-x-8' : 'translate-x-1'} inline-block h-5 w-5 transform rounded-full bg-white transition-transform`} />
              </Switch>
              <span className={`font-bold ${datos.activo ? 'text-green-700' : 'text-red-600'}`}>{datos.activo ? 'Activo' : 'Inactivo'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-base">
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <strong className="text-gray-700">{tipoServicio === 'repartidor' ? 'Entregas exitosas:' : 'Viajes exitosos:'}</strong>{' '}
              <span className="font-semibold">{datos.entregas_exitosas || datos.viajes_exitosos || 0}</span>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <strong className="text-gray-700">{tipoServicio === 'repartidor' ? 'Entregas fallidas:' : 'Viajes cancelados:'}</strong>{' '}
              <span className="font-semibold">{datos.entregas_fallidas || datos.viajes_cancelados || 0}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If not loading, user is logged in, but no service profile is found
  return (
    // Este div se muestra directamente en lugar del PanelDomicilios, por lo que necesita el max-w-4xl
    // y las clases de estilo de tarjeta para ser uniforme.
    <div className="py-10 px-4 sm:px-6 lg:px-8"> {/* Remueve bg-gradient para no duplicar */}
      <div className={`max-w-4xl mx-auto text-center ${cardClasses}`}>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 pb-4 border-b-2 border-indigo-100 flex items-center justify-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-600">
            <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a8.75 8.75 0 00.215-.105 1.68 1.68 0 00.34-.24l.05-.034c.114-.076.23-.157.35-.24L21 12.825V8.7c0-.204-.028-.407-.083-.602l-1.071-4.034A1.875 1.875 0 0017.716 3H6.284a1.875 1.875 0 00-1.892 1.064L3.083 8.098A1.97 1.97 0 003 8.7v4.125l9.75 8.275zM12 14.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
          </svg>
          <span>Regístrate para empezar</span>
        </h2>
        <p className="text-xl text-gray-700 font-medium mt-4">
          No tienes un perfil de servicio activo. <strong className="text-indigo-700">¡Únete ahora!</strong>
        </p>
      </div>
    </div>
  );
}