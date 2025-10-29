import { useState } from 'react';

export default function Registro() {
  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
    telefono: '',
    contraseña: '',
  });

  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');
  
    if (!datos.email && !datos.telefono) {
      setMensaje('Debes ingresar un correo electrónico o un número de teléfono.');
      return;
    }
  
    try {
      const res = await fetch('http://localhost:3001/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
  
      const data = await res.json();
      if (res.ok) {
        setMensaje('Registro exitoso');
      } else {
        setMensaje(data.mensaje || 'Error en el registro');
      }
    } catch (error) {
      setMensaje('Error al conectar con el servidor');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center text-primary">Registro</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={datos.nombre}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico (opcional)"
          value={datos.email}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="text"
          name="telefono"
          placeholder="Teléfono (opcional)"
          value={datos.telefono}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="password"
          name="contraseña"
          placeholder="Contraseña"
          value={datos.contraseña}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded hover:bg-violet-800"
        >
          Registrarse
        </button>
      </form>
      {mensaje && <p className="mt-4 text-center text-sm">{mensaje}</p>}
    </div>
  );
}