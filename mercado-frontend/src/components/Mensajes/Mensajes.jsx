import { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import useUsuario from '@/hooks/useUsuario'; // ✅ Hook del contexto AuthProvider

const ListaConversaciones = lazy(() => import('./ListaConversaciones'));
const PanelMensajes = lazy(() => import('./PanelMensajes'));

export default function Mensajes() {
  const [conversaciones, setConversaciones] = useState([]);
  const [conversacionActiva, setConversacionActiva] = useState(null);
  const [esMobile, setEsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();
  const { usuario } = useUsuario(); // ✅ ahora usamos el contexto

  useEffect(() => {
    const actualizarTamaño = () => setEsMobile(window.innerWidth < 768);
    window.addEventListener('resize', actualizarTamaño);
    return () => window.removeEventListener('resize', actualizarTamaño);
  }, []);

  const establecerConversacionActiva = useCallback((conv) => {
    setConversacionActiva(conv);
  }, []);

  useEffect(() => {
    if (!usuario) return; // ✅ Esperar a que el usuario esté cargado

    const params = new URLSearchParams(location.search);
    const usuarioId = params.get('usuarioId');

    const obtenerConversaciones = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/mensajes/conversaciones', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }, // puedes reemplazar esto por `usuario.token` si lo guardas en el contexto
        });

        const data = await res.json();

        const conversacionesFormateadas = data.map(c => ({
          id: c.id,
          otra_persona: {
            id: c.usuario_id,
            nombre: c.nombre,
            nombrenegocio: c.nombrenegocio,
            tipo: c.tipo,
            municipio: c.municipio,
            provincia: c.provincia
          },
          ultimo_mensaje: {
            contenido: c.contenido,
            creado_en: c.creado_en,
            leido: c.leido,
          },
          no_leidos: c.no_leidos || 0,
        }));

        setConversaciones(conversacionesFormateadas);

        if (usuarioId) {
          const existente = conversacionesFormateadas.find(c => c.otra_persona?.id === parseInt(usuarioId));
          if (existente) {
            setConversacionActiva(existente);
          } else {
            const resPerfil = await fetch(`http://localhost:5000/api/perfil/${usuarioId}`, {
              headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            let datosPerfil = { nombre: 'Usuario', nombrenegocio: null, tipo: null };
            if (resPerfil.ok) datosPerfil = await resPerfil.json();

            const nueva = {
              id: null,
              otra_persona: {
                id: parseInt(usuarioId),
                nombre: datosPerfil.nombre,
                nombrenegocio: datosPerfil.nombrenegocio,
                tipo: datosPerfil.tipo,
              },
              mensajes: [],
            };
            setConversaciones(prev => [nueva, ...prev]);
            setConversacionActiva(nueva);
          }
        }
      } catch (error) {
        console.error('Error al obtener conversaciones:', error);
      }
    };

    obtenerConversaciones();
  }, [location.search, usuario]);

  const layoutConversaciones = useMemo(() => (
    (!esMobile || !conversacionActiva) && (
      <aside className="w-full md:w-1/3 lg:w-1/4 border-r border-gray-200 bg-white/80 shadow-md rounded-md">
        <Suspense fallback={<div className="p-4">Cargando conversaciones...</div>}>
          <ListaConversaciones
            conversaciones={conversaciones}
            seleccionada={conversacionActiva}
            onSeleccionar={establecerConversacionActiva}
            setConversaciones={setConversaciones}
          />
        </Suspense>
      </aside>
    )
  ), [esMobile, conversacionActiva, conversaciones, establecerConversacionActiva]);

  const layoutPanel = useMemo(() => (
    (!esMobile || conversacionActiva) && (
      <main className="flex flex-col flex-1 bg-white/50 backdrop-blur-lg transition-all duration-300">
        {conversacionActiva ? (
          <Suspense fallback={<div className="p-4">Cargando panel...</div>}>
            <PanelMensajes
              conversacion={conversacionActiva}
              volver={() => esMobile ? setConversacionActiva(null) : null}
              actualizarConversacion={setConversacionActiva}
            />
          </Suspense>
        ) : (
          <div className="hidden md:flex items-center justify-center h-full text-gray-400">
            <p className="text-lg animate-fadeIn">Selecciona una conversación para empezar</p>
          </div>
        )}
      </main>
    )
  ), [esMobile, conversacionActiva]);

  if (!usuario) return null; // ✅ Evita errores antes de que se cargue el usuario

  return (
    <div className="flex h-screen bg-gradient-to-br from-white to-violet-50 transition-all duration-300">
      {layoutConversaciones}
      {layoutPanel}
    </div>
  );
}
