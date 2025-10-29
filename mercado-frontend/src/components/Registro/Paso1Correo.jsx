import { useState } from 'react';

export default function Paso1Correo({ avanzar, datos, actualizarDatos }) {
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!datos.tipo) {
      setError('Debes seleccionar un tipo de cuenta.');
      return;
    }

    const tieneLetra = /[a-zA-Z]/.test(datos.contraseña);
    const tieneSimbolo = /[^a-zA-Z0-9]/.test(datos.contraseña);

    if (!datos.email.includes('@')) {
      setError('El correo electrónico no es válido.');
      return;
    }

    if (datos.contraseña.length < 6 || !tieneLetra || !tieneSimbolo) {
      setError('La contraseña debe tener al menos 6 caracteres, incluir al menos una letra y un símbolo.');
      return;
    }

    if (datos.contraseña !== datos.confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    avanzar();
  };

  const handleGoogle = () => {
    alert('Función de Google próximamente...');
  };

  const handleTipoChange = (e) => {
    const nuevoTipo = e.target.value;
    actualizarDatos({
      tipo: nuevoTipo,
      planDeseado: nuevoTipo === 'cuenta_comercial' ? 'trial' : 'free'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold text-primary">Paso 1: Crear cuenta</h2>

      {/* Tipo de cuenta */}
      <label className="block font-medium">Tipo de cuenta:</label>
      <select
        value={datos.tipo}
        onChange={handleTipoChange}
        className="w-full border px-3 py-2 rounded"
        required
      >
        <option value="">Selecciona una opción</option>
        <option value="cuenta_basica">Cuenta Básica</option>
        <option value="cuenta_comercial">Cuenta Comercial</option>
      </select>

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Correo electrónico"
        value={datos.email}
        onChange={(e) => actualizarDatos({ email: e.target.value })}
        className="w-full border px-3 py-2 rounded"
        required
      />

      {/* Contraseña */}
      <input
        type="password"
        name="contraseña"
        placeholder="Contraseña"
        value={datos.contraseña}
        onChange={(e) => actualizarDatos({ contraseña: e.target.value })}
        className="w-full border px-3 py-2 rounded"
        required
      />
      <p className="text-sm text-gray-500">
        La contraseña debe tener al menos 6 caracteres, una letra y un símbolo.
      </p>

      {/* Confirmar contraseña */}
      <input
        type="password"
        name="confirmar"
        placeholder="Confirmar contraseña"
        value={datos.confirmar}
        onChange={(e) => actualizarDatos({ confirmar: e.target.value })}
        className="w-full border px-3 py-2 rounded"
        required
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        className="w-full bg-primary text-white py-2 rounded hover:bg-violet-800"
      >
        Siguiente
      </button>

      <hr className="my-4" />

      <button
        type="button"
        onClick={handleGoogle}
        className="w-full border text-gray-700 py-2 rounded hover:bg-gray-100 flex items-center justify-center gap-2"
      >
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
        Registrarse con Google
      </button>
    </form>
  );
}
