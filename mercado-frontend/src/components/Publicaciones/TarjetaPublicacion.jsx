import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUsuario } from '../../context/AuthProvider';
import TarjetaHeader from './TarjetaHeader';
import TarjetaContenido from './TarjetaContenido';
import TarjetaAcciones from './TarjetaAcciones';
import TarjetaComentarios from './TarjetaComentarios';

export default function TarjetaPublicacion({ pub }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { usuario, token } = useUsuario();

  const [contador, setContador] = useState({ interes: 0, comentario: 0, compartido: 0 });
  const [interaccionesUsuario, setInteraccionesUsuario] = useState({
    interes: false,
    comentario: false,
    compartido: false
  });
  const [guardado, setGuardado] = useState(false);
  const [mostrarComentarios, setMostrarComentarios] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [menuAbierto, setMenuAbierto] = useState(false);

  const estaAutenticado = !!token;

  useEffect(() => {
    if (usuario) obtenerDatosPublicacion();
  }, [pub.id, usuario?.id]);

  const obtenerDatosPublicacion = useCallback(async () => {
    try {
      const [resInteracciones, resGuardado, resInteraccionUsuario] = await Promise.all([
        fetch(`http://localhost:5000/api/interacciones-global/publicacion/${pub.id}`),
        fetch(`http://localhost:5000/api/interacciones-global/:publicacionId/usuario/:usuarioId`),
        fetch(`http://localhost:5000/api/interacciones-global/publicacion/${pub.id}/usuario/${usuario?.id}`)
      ]);
      
      setContador(await resInteracciones.json());
      setGuardado(await resGuardado.json());
      
      if (resInteraccionUsuario.ok) {
        const { interes } = await resInteraccionUsuario.json();
        setInteraccionesUsuario(prev => ({ ...prev, interes }));
      }
    } catch (err) {
      console.error('Error al obtener datos:', err);
    }
  }, [pub.id, usuario?.id]);

  const cargarComentarios = useCallback(async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/comentarios/publicacion/${pub.id}`);
      const data = await res.json();
      setComentarios(data);
    } catch (error) {
      console.error('Error al cargar comentarios:', error);
    }
  }, [pub.id]);

  const manejarGuardar = async (e) => {
    e.stopPropagation();
    if (!estaAutenticado) return navigate('/login');

    try {
      const res = await fetch('http://localhost:5000/api/guardados', {
        method: guardado ? 'DELETE' : 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          publicacionId: pub.id,
          usuarioId: usuario.id
        })
      });

      if (res.ok) setGuardado(!guardado);
    } catch (error) {
      console.error('Error al guardar:', error);
    }
  };

  const manejarInteraccion = async (tipo) => {
    if (!estaAutenticado) return navigate('/login');

    try {
      const url = `http://localhost:5000/api/interacciones-global/`;
      const method = interaccionesUsuario[tipo] ? 'DELETE' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          publicacionId: pub.id,
          usuarioId: usuario.id,
          tipo
        })
      });

      if (res.ok) {
        setInteraccionesUsuario(prev => ({
          ...prev,
          [tipo]: !prev[tipo]
        }));
        
        // Actualizar contadores
        const resContadores = await fetch(`http://localhost:5000/api/interacciones-global/publicacion/${pub.id}`);
        setContador(await resContadores.json());
        
        // Si es un comentario, recargar la lista
        if (tipo === 'comentario') {
          await cargarComentarios();
        }
      }
    } catch (error) {
      console.error(`Error al manejar interacción ${tipo}:`, error);
    }
  };

  const manejarCompartir = async () => {
    try {
      await manejarInteraccion('compartido');
      
      if (navigator.share) {
        await navigator.share({
          title: pub.items?.[0]?.titulo || 'Publicación',
          text: `Mira esta publicación en ${pub.nombrenegocio || pub.nombreusuario || 'Marketplace'}`,
          url: `${window.location.origin}/publicacion/${pub.id}`
        });
      } else {
        navigator.clipboard.writeText(`${window.location.origin}/publicacion/${pub.id}`);
        alert('Enlace copiado al portapapeles');
      }
    } catch (err) {
      console.log('Error al compartir:', err);
    }
  };

  const enviarComentario = async (e) => {
    e.stopPropagation();
    if (!estaAutenticado) return navigate('/login');
    if (!nuevoComentario.trim()) return;

    await manejarInteraccion('comentario');
    setNuevoComentario('');
  };

  const tarjetaEstilo = pub.es_promocion
    ? 'bg-gradient-to-br from-purple-50 to-indigo-50 border-l-4 border-purple-500 shadow-lg'
    : 'bg-white border border-gray-100 shadow-sm';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative flex flex-col gap-4 p-6 rounded-xl transition-all duration-300
                  ${tarjetaEstilo} hover:shadow-md transform hover:-translate-y-1 h-full`}
    >
      <TarjetaHeader 
        pub={pub} 
        menuAbierto={menuAbierto} 
        setMenuAbierto={setMenuAbierto}
        manejarGuardar={manejarGuardar}
        guardado={guardado}
      />

      <TarjetaContenido pub={pub} />

      <TarjetaAcciones 
        pub={pub}
        contador={contador}
        interaccionesUsuario={interaccionesUsuario}
        mostrarComentarios={mostrarComentarios}
        setMostrarComentarios={setMostrarComentarios}
        manejarInteraccion={manejarInteraccion}
        manejarCompartir={manejarCompartir}
        estaAutenticado={estaAutenticado}
      />

      <TarjetaComentarios 
        mostrarComentarios={mostrarComentarios}
        comentarios={comentarios}
        nuevoComentario={nuevoComentario}
        setNuevoComentario={setNuevoComentario}
        enviarComentario={enviarComentario}
        estaAutenticado={estaAutenticado}
      />
    </motion.div>
  );
}