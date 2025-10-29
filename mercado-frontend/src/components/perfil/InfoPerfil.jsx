// src/components/perfil/InfoPerfil.jsx
const InfoPerfil = ({ perfil }) => {
    return (
      <div className="flex items-center gap-4 border-b pb-4">
        <img src={perfil.avatar} alt="Avatar" className="w-20 h-20 rounded-full object-cover" />
        <div>
          <h2 className="text-2xl font-bold">{perfil.nombre}</h2>
          <p className="text-sm text-gray-600">
            {perfil.tipo} - {perfil.direccion}, {perfil.municipio}, {perfil.provincia}
          </p>
        </div>
      </div>
    )
  }
  
  export default InfoPerfil