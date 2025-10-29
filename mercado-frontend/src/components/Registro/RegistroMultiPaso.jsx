import { useState } from 'react';
import Paso1Correo from './Paso1Correo';
import Paso2Datos from './Paso2Datos';
import Paso3Plan from './Paso3Plan';

export default function RegistroMultiPaso() {
  const [paso, setPaso] = useState(1);

  const [datos, setDatos] = useState({
    email: '',
    contraseña: '',
    confirmar: '',
    tipo: '', // 'cuenta_basica' o 'cuenta_comercial'
    planDeseado: 'free',
    nombre: '',
    telefono: '',
    provincia: '',
    municipio: '',
    direccion: '',
    nombreNegocio: '',
    tipoNegocio: '',
    descripcion: '',
  });

  const avanzar = () => setPaso((p) => p + 1);
  const retroceder = () => setPaso((p) => p - 1);

  const actualizarDatos = (nuevosDatos) => {
    setDatos({ ...datos, ...nuevosDatos });
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="flex justify-center space-x-3 mb-6">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`w-4 h-4 rounded-full transition-all duration-200 ${
              paso === n ? 'bg-primary scale-125' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      {paso === 1 && (
        <Paso1Correo avanzar={avanzar} datos={datos} actualizarDatos={actualizarDatos} />
      )}
      {paso === 2 && (
        <Paso2Datos
          avanzar={avanzar}
          retroceder={retroceder}
          datos={datos}
          actualizarDatos={actualizarDatos}
        />
      )}
      {paso === 3 && (
        <Paso3Plan
          retroceder={retroceder}
          datos={datos}
          actualizarDatos={actualizarDatos}
        />
      )}
    </div>
  );
}
