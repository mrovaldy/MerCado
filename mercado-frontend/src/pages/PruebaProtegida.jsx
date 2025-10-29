import { useEffect, useState } from 'react';

export default function PruebaProtegida() {
  const [mensaje, setMensaje] = useState('');
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      setMensaje('No hay token. Inicia sesión primero.');
      return;
    }

    fetch('http://localhost:5000/protegida', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.mensaje) setMensaje(data.mensaje);
        if (data.usuario) setUsuario(data.usuario);
      })
      .catch(err => {
        setMensaje('Error al acceder a la ruta protegida');
        console.error(err);
      });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Prueba de Ruta Protegida</h1>
      <p className="mt-4">{mensaje}</p>
      {usuario && (
        <div className="mt-4 text-sm">
          <pre>{JSON.stringify(usuario, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}