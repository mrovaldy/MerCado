import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BloqueNotificarme from '@/components/BloqueNotificarme';

function ResultadosBusqueda({ resultados }) {
  const { cuentas = [], publicaciones = [], inventario = [] } = resultados;
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('usuario'));
    setUsuario(stored);
  }, []);

  const tieneAccesoNotificarme = usuario?.plan === 'premium' || usuario?.tipo === 'cuenta_comercial';

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 px-2">
        {/* CUENTAS */}
        <div className="bg-white border rounded-lg shadow-sm overflow-y-auto max-h-[60vh] p-4">
          <h2 className="text-lg font-semibold text-violet-700 mb-2 border-b pb-1">Cuentas</h2>
          {cuentas.length > 0 ? (
            <ul className="space-y-2">
              {cuentas.map((c) => (
                <li key={c.id} className="p-3 border rounded shadow-sm bg-white">
                  <Link to={`/perfil/${c.id}`} className="font-bold text-violet-700 hover:underline">
                    {c.nombreNegocio || c.nombre}
                  </Link>
                  <p className="text-sm text-gray-600">
                    {c.direccion ? `${c.direccion}, ` : ''}{c.municipio}, {c.provincia}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">Sin resultados</p>
          )}
        </div>

        {/* PUBLICACIONES */}
        <div className="bg-white border rounded-lg shadow-sm overflow-y-auto max-h-[60vh] p-4">
          <h2 className="text-lg font-semibold text-violet-700 mb-2 border-b pb-1">Publicaciones</h2>
          {publicaciones.length > 0 ? (
            <ul className="space-y-3">
              {publicaciones.map((p) => (
                <li key={p.id} className="list-none p-3 border rounded shadow-sm bg-white">
                  <p className={`inline-block text-xs font-semibold px-2 py-1 rounded ${
                    p.tipopublicacion === 'vendo' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {p.tipopublicacion?.toUpperCase()}
                  </p>
                  <p className="font-bold">{p.titulo}</p>
                  <p className="text-sm">{p.descripcion}</p>
                  <p className="text-sm text-violet-700 font-bold">
                    Precio: {p.precio ? `$${p.precio}` : '—'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {p.nombrenegocio} — {p.direccion}, {p.municipio}, {p.provincia}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">Sin resultados</p>
          )}
        </div>

        {/* INVENTARIO */}
        <div className="bg-white border rounded-lg shadow-sm overflow-y-auto max-h-[60vh] p-4">
          <h2 className="text-lg font-semibold text-violet-700 mb-2 border-b pb-1">Lo tienen</h2>
          {inventario.length > 0 ? (
            <ul className="space-y-2">
              {inventario.map((i) => (
                <li key={i.id} className="p-3 border rounded shadow-sm bg-white">
                  <p className="font-bold">{i.nombre}</p>
                  <p className="text-sm text-gray-600">{i.descripcion}</p>
                  <p className="text-sm text-violet-700 font-bold">Precio: ${i.precio}</p>
                  {i.nombrenegocio && (
                    <p className="text-sm text-violet-700 font-semibold mt-1">{i.nombrenegocio}</p>
                  )}
                  <p className="text-xs text-gray-500">
                    {i.direccion ? `${i.direccion}, ` : ''}{i.municipio}, {i.provincia}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">Sin resultados</p>
          )}
        </div>
      </div>

      {/* BLOQUE: Notificarme si aparece */}
      <div className="mt-10 px-4 md:px-8">
        {tieneAccesoNotificarme ? (
          <BloqueNotificarme tipoCuenta={usuario?.tipo} />
        ) : (
          <p className="text-center text-sm text-gray-500 mt-6">
            Esta funcionalidad está disponible solo para cuentas premium o comerciales.
          </p>
        )}
      </div>
    </>
  );
}

export default ResultadosBusqueda;
