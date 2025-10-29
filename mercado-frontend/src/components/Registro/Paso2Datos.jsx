import { useState } from 'react';

const provinciasCuba = [
  'Pinar del Río', 'Artemisa', 'La Habana', 'Mayabeque', 'Matanzas',
  'Cienfuegos', 'Villa Clara', 'Sancti Spíritus', 'Ciego de Ávila',
  'Camagüey', 'Las Tunas', 'Holguín', 'Granma', 'Santiago de Cuba',
  'Guantánamo', 'Isla de la Juventud'
];

const municipiosPorProvincia = {
  'Santiago de Cuba': ['Santiago de Cuba', 'Segundo Frente', 'Palma Soriano'],
};

const tiposNegocio = [
  'Tienda de alimentos', 'Restaurante / Cafetería', 'Taller de reparación',
  'Ropa y accesorios', 'Servicios técnicos', 'Transporte / Taxi',
  'Barbería / Peluquería', 'Educación / Clases particulares',
  'Servicios informáticos', 'Hospedaje / Casa renta',
  'Remesas y divisas', 'Envío de paquetes', 'Otro'
];

export default function Paso2Datos({ avanzar, retroceder, datos, actualizarDatos }) {
  const [errores, setErrores] = useState({});

  const municipiosDisponibles = municipiosPorProvincia[datos.provincia] || [];

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevosErrores = {};
    if (!datos.nombre) nuevosErrores.nombre = 'Este campo es obligatorio.';
    if (datos.tipo === 'cuenta_comercial') {
      if (!datos.nombreNegocio) nuevosErrores.nombreNegocio = 'Nombre del negocio es obligatorio.';
      if (!datos.tipoNegocio) nuevosErrores.tipoNegocio = 'Selecciona un tipo de negocio.';
      if (!datos.descripcion) nuevosErrores.descripcion = 'La descripción es obligatoria.';
    }
    if (!datos.provincia) nuevosErrores.provincia = 'Selecciona una provincia.';
    if (!datos.municipio) nuevosErrores.municipio = 'Selecciona un municipio.';
    if (!datos.direccion) nuevosErrores.direccion = 'Este campo es obligatorio.';

    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      avanzar();
    }
  };

  const activarGeolocalizacion = () => {
    if (!navigator.geolocation) {
      alert('La geolocalización no es compatible con tu navegador.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
          const data = await response.json();

          const direccion = data?.display_name || '';
          const provincia = provinciasCuba.find((prov) => direccion.includes(prov)) || '';
          const municipio = Object.values(municipiosPorProvincia['Santiago de Cuba'] || [])
            .find((m) => direccion.includes(m)) || '';

          actualizarDatos({
            direccion,
            provincia,
            municipio
          });
        } catch (error) {
          console.error('Error obteniendo dirección:', error);
          alert('No se pudo obtener la dirección automáticamente.');
        }
      },
      () => alert('No se pudo obtener tu ubicación.')
    );
  };

  const inputClass = (campo) =>
    `w-full border px-3 py-2 rounded ${errores[campo] ? 'border-red-500' : 'border-gray-300'}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold text-primary">Paso 2: Datos personales / negocio</h2>

      <div>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre completo o del responsable"
          value={datos.nombre}
          onChange={(e) => actualizarDatos({ nombre: e.target.value })}
          className={inputClass('nombre')}
        />
        {errores.nombre && <p className="text-red-500 text-sm">{errores.nombre}</p>}
      </div>

      <input
        type="text"
        name="telefono"
        placeholder="Teléfono (opcional)"
        value={datos.telefono}
        onChange={(e) => actualizarDatos({ telefono: e.target.value })}
        className="w-full border px-3 py-2 rounded"
      />

    

      {datos.tipo === 'cuenta_comercial' && (
        <>
          <input
            type="text"
            name="nombreNegocio"
            placeholder="Nombre del negocio"
            value={datos.nombreNegocio}
            onChange={(e) => actualizarDatos({ nombreNegocio: e.target.value })}
            className={inputClass('nombreNegocio')}
          />
          {errores.nombreNegocio && <p className="text-red-500 text-sm">{errores.nombreNegocio}</p>}

          <select
            name="tipoNegocio"
            value={datos.tipoNegocio}
            onChange={(e) => actualizarDatos({ tipoNegocio: e.target.value })}
            className={inputClass('tipoNegocio')}
          >
            <option value="">Tipo de negocio</option>
            {tiposNegocio.map((tipo) => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>
          {errores.tipoNegocio && <p className="text-red-500 text-sm">{errores.tipoNegocio}</p>}

          <textarea
            name="descripcion"
            placeholder="Descripción del negocio"
            value={datos.descripcion}
            onChange={(e) => actualizarDatos({ descripcion: e.target.value })}
            className={inputClass('descripcion')}
            rows={3}
          />
          {errores.descripcion && <p className="text-red-500 text-sm">{errores.descripcion}</p>}
        </>
      )}

      {/* Provincia y Municipio */}
      <select
        name="provincia"
        value={datos.provincia}
        onChange={(e) => actualizarDatos({ provincia: e.target.value, municipio: '' })}
        className={inputClass('provincia')}
      >
        <option value="">Selecciona tu provincia</option>
        {provinciasCuba.map((prov) => (
          <option key={prov} value={prov}>{prov}</option>
        ))}
      </select>
      {errores.provincia && <p className="text-red-500 text-sm">{errores.provincia}</p>}

      <select
        name="municipio"
        value={datos.municipio}
        onChange={(e) => actualizarDatos({ municipio: e.target.value })}
        className={inputClass('municipio')}
        disabled={!datos.provincia}
      >
        <option value="">Selecciona tu municipio</option>
        {municipiosDisponibles.map((mun) => (
          <option key={mun} value={mun}>{mun}</option>
        ))}
      </select>
      {errores.municipio && <p className="text-red-500 text-sm">{errores.municipio}</p>}

      <div>
        <input
          type="text"
          name="direccion"
          placeholder="Dirección exacta"
          value={datos.direccion}
          onChange={(e) => actualizarDatos({ direccion: e.target.value })}
          className={inputClass('direccion')}
        />
        {errores.direccion && <p className="text-red-500 text-sm">{errores.direccion}</p>}
      </div>

      {/* Botón de geolocalización */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={activarGeolocalizacion}
          className="text-sm text-blue-600 hover:underline"
        >
          Activar geolocalización
        </button>
      </div>

      {/* Navegación */}
      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={retroceder}
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
        >
          Atrás
        </button>

        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-violet-800"
        >
          Siguiente
        </button>
      </div>
    </form>
  );
}
