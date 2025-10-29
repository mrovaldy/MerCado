// src/components/perfil/PublicacionesPerfil.jsx
const PublicacionesPerfil = ({ publicaciones }) => {
    return (
      <div>
        <h3 className="text-lg font-semibold text-violet-600 mb-4">Publicaciones recientes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publicaciones.map((publi) => (
            <div key={publi.id} className="border rounded shadow-sm p-3">
              <img src={publi.imagen} alt={publi.titulo} className="w-full h-40 object-cover rounded" />
              <h4 className="text-md font-bold mt-2">{publi.titulo}</h4>
              <p className="text-sm text-gray-600">{publi.precio}</p>
              <p className="text-xs text-gray-400">{new Date(publi.fecha).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }
  
  export default PublicacionesPerfil