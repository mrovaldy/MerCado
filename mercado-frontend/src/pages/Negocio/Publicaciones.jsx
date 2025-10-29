
import { useState, useEffect } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function Publicaciones() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [tipopublicacion, setTipoPublicacion] = useState('vendo');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState(null);
  const [publicacionEditando, setPublicacionEditando] = useState(null);
  const [mensajeToast, setMensajeToast] = useState('');
  const [tipoToast, setTipoToast] = useState(''); // 'exito' o 'error'

  const mostrarToast = (mensaje, tipo = 'exito') => {
    setMensajeToast(mensaje);
    setTipoToast(tipo);
    setTimeout(() => {
      setMensajeToast('');
    }, 3000);
  };
  
  const negocio = JSON.parse(localStorage.getItem('usuario'));
  const negocioId = negocio?.id;

  const obtenerPublicaciones = async () => {
    try {
      const respuesta = await fetch(`http://localhost:5000/api/publicaciones/${negocioId}`);
      const data = await respuesta.json();
      setPublicaciones(data);
    } catch (error) {
      console.error('Error al cargar publicaciones:', error);
    }
  };

  useEffect(() => {
    obtenerPublicaciones();
  }, [negocioId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('descripcion', descripcion);
    formData.append('precio', precio);
    formData.append('tipopublicacion', tipopublicacion);
    if (imagen) {
      formData.append('imagen', imagen);
    }
    setPublicaciones([]); // Limpiar para evitar acumulación

    try {
      let url = 'http://localhost:5000/api/publicaciones';
      let method = 'POST';

      if (publicacionEditando) {
        url = `http://localhost:5000/api/publicaciones/${publicacionEditando.id}`;
        method = 'PUT';
      } else {
        formData.append('negocioId', negocioId);
      }

      const respuesta = await fetch(url, {
        method,
        body: formData,
      });

      if (!respuesta.ok) throw new Error('Error al guardar publicación');
      if (publicacionEditando) {
        mostrarToast('Publicación editada correctamente');
      } else {
        mostrarToast('Publicación creada correctamente');
      }
      

      setTitulo('');
      setDescripcion('');
      setPrecio('');
      setImagen(null);
      setPublicacionEditando(null);
      setMostrarFormulario(false);
      obtenerPublicaciones();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const eliminarPublicacion = async (id) => {
    const confirmar = window.confirm('¿Eliminar esta publicación?');
    if (!confirmar) return;
  
    try {
      const respuesta = await fetch(`http://localhost:5000/api/publicaciones/${id}`, {
        method: 'DELETE',
      });
  
      if (!respuesta.ok) {
        const error = await respuesta.json();
        console.error('Error al eliminar:', error);
        mostrarToast('Error al eliminar publicación', 'error');
        return;
      }
     
      mostrarToast('Publicación eliminada correctamente');
      obtenerPublicaciones();
    } catch (error) {
      console.error('Error de red:', error);
      mostrarToast('Error de red al eliminar', 'error');
    }
  };
  

  return (
    <div>
      {mensajeToast && (
  <div
    className={`mb-4 px-4 py-2 rounded shadow text-white w-fit ${
      tipoToast === 'exito' ? 'bg-green-600' : 'bg-red-600'
    }`}
  >
    {mensajeToast}
  </div>
)}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-violet-700">Mis Publicaciones</h1>
        <button
          onClick={() => {
            setMostrarFormulario(!mostrarFormulario);
            setPublicacionEditando(null);
            setTitulo('');
            setDescripcion('');
            setPrecio('');
            setImagen(null);
            setTipoPublicacion('vendo');
          }}
          className="flex items-center gap-2 bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
        >
          <PlusIcon className="w-5 h-5" />
          {mostrarFormulario ? 'Cancelar' : 'Nueva publicación'}
        </button>
      </div>

      {mostrarFormulario && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo de publicación</label>
            <select
              value={tipopublicacion}
              onChange={(e) => setTipoPublicacion(e.target.value)}
              className="border rounded px-4 py-2 w-full"
            >
              <option value="vendo">Vendo</option>
              <option value="busco">Busco</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="mt-1 w-full border-gray-300 rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Descripción</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="mt-1 w-full border-gray-300 rounded p-2"
              rows="3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Precio</label>
            <input
              type="text"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              className="mt-1 w-full border-gray-300 rounded p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Imagen</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImagen(e.target.files[0])}
              className="mt-1"
            />
          </div>

          <button
            type="submit"
            className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
          >
            Guardar publicación
          </button>
        </form>
      )}

      {publicaciones.length === 0 ? (
        <p className="text-gray-600 mt-6">No tienes publicaciones aún.</p>
      ) : (
        <div className="grid gap-4 mt-6">
          {publicaciones.map((pub) => (
            <div key={pub.id} className="bg-white p-4 rounded shadow">
              {pub.imagen && (
                <img
                  src={`http://localhost:5000/uploads/${pub.imagen}`}
                  alt={pub.titulo}
                  className="w-full h-48 object-cover rounded mb-3"
                />
              )}
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800">{pub.titulo}</h2>
                {pub.precio && (
                  <span className="text-violet-600 font-semibold">${pub.precio}</span>
                )}
              </div>
              <p className="text-sm text-gray-600">{pub.descripcion}</p>

              <p className="text-xs text-violet-700 mt-2 font-medium">
      Personas interesadas: {pub.cantidadInteres}
    </p>

              <p className="text-xs text-gray-400">
                Publicado el {new Date(pub.fecha).toLocaleDateString()}
              </p>

              <div className="flex justify-end gap-3 mt-2">
                <button
                  onClick={() => {
                    setPublicacionEditando(pub);
                    setTitulo(pub.titulo);
                    setDescripcion(pub.descripcion);
                    setPrecio(pub.precio);
                    setTipoPublicacion(pub.tipopublicacion || 'vendo');
                    setMostrarFormulario(true);
                  }}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarPublicacion(pub.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
