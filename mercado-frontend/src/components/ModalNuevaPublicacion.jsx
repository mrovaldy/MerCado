import { jwtDecode } from 'jwt-decode';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { XMarkIcon, PlusCircleIcon, PhotoIcon } from '@heroicons/react/24/outline';

export default function ModalNuevaPublicacion({ visible, onClose, onPublicar }) {
  const [tipopublicacion, setTipopublicacion] = useState('vendo');
  const [items, setItems] = useState([
    { titulo: '', descripcion: '', precio: '', imagen: null, imagenPreview: null },
  ]);
  const [modo, setModo] = useState('publicacion');
  const [presupuesto, setPresupuesto] = useState('');
  const [duracion, setDuracion] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const token = localStorage.getItem('token');
  let negocioId = null;
  if (token) {
    try {
      const decoded = jwtDecode(token);
      negocioId = decoded.id;
    } catch (error) {
      console.error('Error al decodificar el token:', error);
    }
  }

  const handleImagenChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    // Verificar si es HEIC o formato no soportado
    if (file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic') {
      toast.error('Formato HEIC no soportado. Por favor convierte tu imagen a JPG o PNG.');
      return;
    }

    // Crear preview de la imagen
    const reader = new FileReader();
    reader.onload = (event) => {
      const nuevos = [...items];
      nuevos[index].imagen = file;
      nuevos[index].imagenPreview = event.target.result;
      setItems(nuevos);
    };
    reader.readAsDataURL(file);
  };

  const agregarItem = () => {
    if (items.length < 10) {
      setItems([...items, { titulo: '', descripcion: '', precio: '', imagen: null, imagenPreview: null }]);
    } else {
      toast.warning('Máximo 10 productos o servicios por publicación');
    }
  };

  const eliminarItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    } else {
      toast.warning('Debe haber al menos un producto o servicio');
    }
  };

  const actualizarItem = (index, campo, valor) => {
    const nuevos = [...items];
    nuevos[index][campo] = valor;
    setItems(nuevos);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('tipopublicacion', tipopublicacion);
    formData.append('negocioId', negocioId);
    formData.append('items', JSON.stringify(items.map(({ imagen, imagenPreview, ...rest }) => rest)));
    formData.append('es_promocion', modo === 'promocion' ? 'true' : 'false');
    formData.append('es_anuncio', modo === 'anuncio' ? 'true' : 'false');

    if (modo === 'anuncio') {
      formData.append('presupuesto', presupuesto);
      formData.append('duracion_dias', duracion);
    }

    items.forEach((item, i) => {
      if (item.imagen) {
        formData.append(`items[${i}][imagen]`, item.imagen);
      }
    });

    try {
      const endpoint =
        modo === 'anuncio'
          ? 'http://localhost:5000/api/publicaciones/anuncios'
          : modo === 'promocion'
          ? 'http://localhost:5000/api/publicaciones/promociones'
          : 'http://localhost:5000/api/publicaciones';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const contentType = res.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text();
        toast.error('Respuesta inesperada del servidor');
        console.error(text);
        return;
      }

      const data = await res.json();
      if (res.ok) {
        toast.success('¡Publicado correctamente!');
        onPublicar(data);
        onClose();
      } else {
        toast.error(data.error || 'Error al publicar');
      }
    } catch (error) {
      toast.error('Error del servidor');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-2 md:px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-md shadow-xl relative max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Nueva publicación</h2>
              <button 
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex justify-center gap-2">
                {['vendo', 'busco'].map((t) => (
                  <button 
                    key={t} 
                    type="button" 
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                      tipopublicacion === t 
                        ? 'bg-violet-600 text-white border-violet-600 shadow-sm' 
                        : 'text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setTipopublicacion(t)}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={index} className="relative border border-gray-200 p-4 rounded-xl bg-white space-y-3 shadow-sm">
                    {items.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => eliminarItem(index)} 
                        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors shadow-md"
                      >
                        <XMarkIcon className="w-4 h-4" />
                      </button>
                    )}
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                      <input 
                        type="text" 
                        placeholder="Ej: Camiseta de algodón" 
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition" 
                        value={item.titulo} 
                        onChange={(e) => actualizarItem(index, 'titulo', e.target.value)} 
                        required 
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                      <textarea 
                        placeholder="Describe tu producto o servicio..." 
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition" 
                        value={item.descripcion} 
                        onChange={(e) => actualizarItem(index, 'descripcion', e.target.value)} 
                        required 
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Precio (opcional)</label>
                      <input 
                        type="number" 
                        placeholder="Ej: 19.99" 
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition" 
                        value={item.precio} 
                        onChange={(e) => actualizarItem(index, 'precio', e.target.value)} 
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Imagen</label>
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-violet-500 hover:bg-violet-50 transition">
                        {item.imagenPreview ? (
                          <div className="relative w-full h-full rounded-lg overflow-hidden">
                            <img 
                              src={item.imagenPreview} 
                              alt="Preview" 
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                              <PhotoIcon className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <PhotoIcon className="w-8 h-8 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500">Sube una imagen</p>
                          </div>
                        )}
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleImagenChange(e, index)} 
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                type="button" 
                onClick={agregarItem} 
                className="flex items-center justify-center w-full py-2 border border-dashed border-gray-300 rounded-lg text-violet-600 hover:bg-violet-50 transition-colors"
              >
                <PlusCircleIcon className="w-5 h-5 mr-2" />
                Añadir otro producto o servicio
              </button>

              <div className="flex justify-center gap-2 flex-wrap mt-2">
                {['publicacion', 'promocion', 'anuncio'].map((m) => (
                  <button 
                    key={m} 
                    type="button" 
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                      modo === m 
                        ? 'bg-green-600 text-white border-green-600 shadow-sm' 
                        : 'text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setModo(m)}
                  >
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                ))}
              </div>

              {modo === 'anuncio' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Presupuesto</label>
                    <input 
                      type="number" 
                      placeholder="Ej: 500" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" 
                      value={presupuesto} 
                      onChange={(e) => setPresupuesto(e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Duración (días)</label>
                    <input 
                      type="number" 
                      placeholder="Ej: 7" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" 
                      value={duracion} 
                      onChange={(e) => setDuracion(e.target.value)} 
                      required 
                    />
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full bg-violet-600 text-white py-3 rounded-lg hover:bg-violet-700 transition flex items-center justify-center ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Publicando...
                  </>
                ) : 'Publicar'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}