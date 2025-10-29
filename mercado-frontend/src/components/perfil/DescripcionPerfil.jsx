// /components/perfil/DescripcionPerfil.jsx

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { UserGroupIcon, BuildingStorefrontIcon, PencilSquareIcon, MapPinIcon, PlusIcon, ChatBubbleLeftEllipsisIcon } from '@heroicons/react/24/outline';

export default function DescripcionPerfil() {
  const { id } = useParams();
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerPerfil = async () => {
      setCargando(true);
      try {
        const res = await fetch(`http://localhost:5000/api/perfil/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        const data = await res.json();
        setPerfil(data);
      } catch (err) {
        toast.error('Error al cargar el perfil.');
      } finally {
        setCargando(false);
      }
    };
    obtenerPerfil();
  }, [id]);

  const actualizarEstadoLocal = (campo, valor) => {
    setPerfil((prev) => ({ ...prev, [campo]: valor }));
    if (campo === 'siguiendo') {
      setPerfil((prev) => ({ ...prev, totalSeguidores: valor ? prev.totalSeguidores + 1 : prev.totalSeguidores - 1 }));
    }
    if (campo === 'esCliente') {
        setPerfil((prev) => ({ ...prev, totalClientes: valor ? prev.totalClientes + 1 : prev.totalClientes - 1 }));
      }
  };

  // --- Handlers de Acciones ---
  const handleSeguir = async () => {
    const esSeguidor = perfil.siguiendo;
    const metodo = esSeguidor ? 'DELETE' : 'POST';
    const url = esSeguidor ? `http://localhost:5000/api/perfil/seguir/${perfil.id}` : `http://localhost:5000/api/perfil/seguir`;

    try {
      const res = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        ...(metodo === 'POST' ? { body: JSON.stringify({ seguidoId: perfil.id }) } : {})
      });
      if (res.ok) {
        toast.success(esSeguidor ? 'Has dejado de seguir a esta cuenta.' : '¡Ahora sigues a esta cuenta!');
        actualizarEstadoLocal('siguiendo', !esSeguidor);
      } else {
        toast.error('No se pudo procesar la acción.');
      }
    } catch (error) {
      toast.error('Error de conexión.');
    }
  };

  const handleCliente = async () => {
    const esClienteActual = perfil.esCliente;
    const metodo = esClienteActual ? 'DELETE' : 'POST';
    const url = esClienteActual ? `http://localhost:5000/api/perfil/cliente/${perfil.id}` : `http://localhost:5000/api/perfil/cliente`;

    try {
        const res = await fetch(url, {
          method: metodo,
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
          ...(metodo === 'POST' ? { body: JSON.stringify({ negocioId: perfil.id }) } : {}),
        });
        if (res.ok) {
          toast.success(esClienteActual ? 'Ya no eres cliente de esta cuenta.' : '¡Ahora eres cliente habitual!');
          actualizarEstadoLocal('esCliente', !esClienteActual);
        } else {
          toast.error('No se pudo procesar la acción.');
        }
      } catch (error) {
        toast.error('Error de conexión.');
      }
  };


  if (cargando) return <div className="text-center p-10">Cargando perfil...</div>;
  if (!perfil) return <div className="text-center p-10 text-red-500">Perfil no encontrado.</div>;

  const inicial = perfil.nombre?.charAt(0) || perfil.nombrenegocio?.charAt(0) || 'U';

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden p-6 md:p-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center ring-4 ring-white shadow-lg">
            <span className="text-5xl font-bold text-white">{inicial.toUpperCase()}</span>
          </div>
        </div>

        {/* Info Principal y Estadísticas */}
        <div className="flex-grow text-center md:text-left">
          <h1 className="text-3xl font-bold text-slate-800">{perfil.nombrenegocio || perfil.nombre}</h1>
          <p className="text-md text-slate-500 capitalize mt-1">{perfil.tipo?.replace('_', ' ')}</p>
          
          <div className="flex justify-center md:justify-start gap-6 mt-4">
            <div className="text-center">
              <UserGroupIcon className="w-6 h-6 mx-auto text-slate-400"/>
              <p className="text-lg font-bold text-slate-700">{perfil.totalSeguidores ?? 0}</p>
              <p className="text-xs text-slate-500">Seguidores</p>
            </div>
            <div className="text-center">
              <BuildingStorefrontIcon className="w-6 h-6 mx-auto text-slate-400"/>
              <p className="text-lg font-bold text-slate-700">{perfil.totalClientes ?? 0}</p>
              <p className="text-xs text-slate-500">Clientes</p>
            </div>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
          <button onClick={handleSeguir} className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-transform transform hover:scale-105 ${perfil.siguiendo ? 'bg-slate-200 text-slate-800 hover:bg-slate-300' : 'bg-violet-600 text-white hover:bg-violet-700'}`}>
            <PlusIcon className={`w-5 h-5 ${perfil.siguiendo && 'hidden'}`}/>
            {perfil.siguiendo ? 'Dejar de seguir' : 'Seguir'}
          </button>
          <Link to={`/mensajes?usuarioId=${perfil.id}`} className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2 bg-white text-slate-700 rounded-lg text-sm font-semibold border border-slate-300 hover:bg-slate-100 transition-colors">
            <ChatBubbleLeftEllipsisIcon className="w-5 h-5"/>
            Mensaje
          </Link>
        </div>
      </div>

      {(perfil.descripcion || perfil.direccion) && <hr className="my-6" />}
      
      {/* Información Adicional */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {perfil.descripcion && (
          <div>
            <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-2"><PencilSquareIcon className="w-5 h-5 text-violet-500"/>Descripción</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{perfil.descripcion}</p>
          </div>
        )}
        {perfil.direccion && (
          <div>
            <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-2"><MapPinIcon className="w-5 h-5 text-violet-500"/>Dirección</h3>
            <p className="text-sm text-slate-600">{perfil.direccion}, {perfil.municipio}, {perfil.provincia}</p>
          </div>
        )}
      </div>
       {/* Botón Soy Cliente */}
        {perfil.tipo === 'cuenta_comercial' && (
             <div className="mt-6">
                <button onClick={handleCliente} className={`px-4 py-2 rounded-lg text-sm transition font-medium ${perfil.esCliente ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                {perfil.esCliente ? 'Cancelar subscripción de cliente' : 'Subscribirse como cliente'}
                </button>
            </div>
        )}
    </div>
  );
}