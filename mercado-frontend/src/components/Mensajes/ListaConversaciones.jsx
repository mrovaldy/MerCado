import { memo, useCallback } from 'react';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/ScrollArea';
import { toast } from 'sonner';
import useUsuario from '@/hooks/useUsuario'; // ✅ nuevo

const ListaConversaciones = ({ conversaciones, seleccionada, onSeleccionar, setConversaciones }) => {
  const { usuario } = useUsuario(); // ✅ usamos el contexto

  const handleEliminarConversacion = useCallback(async (otraPersonaId) => {
    if (!window.confirm('¿Eliminar esta conversación?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/mensajes/finalizar/${otraPersonaId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });

      if (res.ok) {
        toast.success('Conversación eliminada');
        setConversaciones(prev => prev.filter(c => c.otra_persona?.id !== otraPersonaId));
        if (seleccionada?.otra_persona?.id === otraPersonaId) onSeleccionar(null);
      } else {
        toast.error('Error al eliminar conversación');
      }
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar');
    }
  }, [seleccionada, setConversaciones, onSeleccionar]);

  return (
    <div className="w-full h-full flex flex-col bg-white shadow-md border-r border-gray-200">
      <div className="sticky top-0 z-20 bg-gradient-to-b from-white/70 to-white/40 backdrop-blur-md px-4 py-3 border-b border-violet-300 shadow-sm">
        <h2 className="text-lg font-bold text-violet-700">Tus conversaciones</h2>
      </div>

      <ScrollArea className="h-[calc(100vh-4rem)]">
        <div className="divide-y divide-gray-100">
          {conversaciones.length === 0 ? (
            <p className="text-gray-500 p-4 text-sm">Aún no tienes conversaciones.</p>
          ) : (
            conversaciones.map((conv) => {
              const otra = conv.otra_persona;
              const nombreMostrar = otra.nombrenegocio || otra.nombre || 'Usuario';
              const ultimo = conv.ultimo_mensaje || {};

              return (
                <div
                  key={conv.id || otra.id}
                  onClick={() => onSeleccionar(conv)}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all hover:bg-violet-100 ${seleccionada?.otra_persona?.id === otra.id ? 'bg-violet-200' : ''}`}
                >
                  <Avatar>
                    <AvatarImage src={otra.avatar || ''} />
                    <AvatarFallback>{nombreMostrar.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-violet-800 truncate">{nombreMostrar}</p>
                    {conv.no_leidos > 0 && (
                      <span className="inline-block bg-violet-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        {conv.no_leidos} nuevo{conv.no_leidos > 1 ? 's' : ''}
                      </span>
                    )}
                    <p className="text-sm text-gray-500 truncate">{ultimo.contenido || 'Sin mensajes aún'}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {ultimo?.creado_en && (
                      <span className="text-xs text-gray-400 whitespace-nowrap">
                        {new Date(ultimo.creado_en).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                    <TrashIcon
                      title="Eliminar conversación"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEliminarConversacion(otra.id);
                      }}
                      className="w-4 h-4 text-red-500 hover:text-red-600 cursor-pointer"
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export default memo(ListaConversaciones);
