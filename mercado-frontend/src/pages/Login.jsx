import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useUsuario from '../hooks/useUsuario'; // ✅ importar el hook

export default function Login() {
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUsuario } = useUsuario(); // ✅ acceder al setUsuario del contexto

  const manejarLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identificador: email, contraseña }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token); // ✅ guardamos solo el token
        setUsuario(data.usuario); // ✅ guardamos el usuario en el contexto

        if (data.usuario.tipo === 'usuario') {
          navigate('/dashboard-usuario');
        } else {
          navigate('/dashboard-negocio');
        }
      } else {
        setError(data.mensaje || 'Error al iniciar sesión.');
      }
    } catch (err) {
      setError('Error de conexión con el servidor.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Iniciar sesión</h2>
      <form onSubmit={manejarLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" className="w-full bg-violet-600 text-white py-2 rounded hover:bg-violet-700">
          Entrar
        </button>
      </form>
    </div>
  );
}
