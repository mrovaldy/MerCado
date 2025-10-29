// src/context/AuthProvider.jsx
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);

  // ✅ Al montar, rehidrata desde localStorage
  useEffect(() => {
    const tokenGuardado = localStorage.getItem('token');
    const usuarioGuardado = localStorage.getItem('usuario');

    if (tokenGuardado) {
      setToken(tokenGuardado);
      if (usuarioGuardado) {
        setUsuario(JSON.parse(usuarioGuardado));
      } else {
        // Si no hay usuario en localStorage, lo carga desde el backend
        cargarUsuarioDesdeToken(tokenGuardado);
      }
    }
  }, []);

  const cargarUsuarioDesdeToken = async (token) => {
    try {
      const res = await axios.get('http://localhost:5000/api/perfil/mi-perfil', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data?.usuario) {
        setUsuario(res.data.usuario);
        setToken(token);
        localStorage.setItem('usuario', JSON.stringify(res.data.usuario));
        console.log('✅ Usuario cargado desde token:', res.data.usuario);
      } else {
        console.warn('⚠️ No se encontró el usuario en la respuesta.');
      }
    } catch (error) {
      console.error('❌ Error al cargar perfil:', error.response?.data || error.message);
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      setUsuario(null);
      setToken(null);
    }
  };

  return (
    <AuthContext.Provider value={{ usuario, token, setUsuario, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

import { useContext } from 'react';
export const useUsuario = () => useContext(AuthContext);