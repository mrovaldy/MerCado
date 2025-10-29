import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Inyecta el token manualmente justo antes de cada request.
 */
function setAuthHeader() {
  const token = localStorage.getItem('token');
  if (token) {
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common['Authorization'];
  }
}

// 🔄 Usar antes de cada request
export const fetchAfiliaciones = async () => {
  try {
    setAuthHeader();
    const { data } = await API.get('/afiliaciones/mis-afiliaciones');
    return data.afiliados || [];
  } catch (error) {
    console.error('Error al obtener afiliaciones:', error);
    throw error;
  }
};

export const afiliarRepartidor = async (repartidorId) => {
  try {
    setAuthHeader();
    const { data } = await API.post('/afiliaciones/afiliarse', {
      repartidor_id: repartidorId,
    });
    return data;
  } catch (error) {
    console.error('Error al afiliar repartidor:', error);
    throw error;
  }
};

export const desafiliarRepartidor = async (repartidorId) => {
  try {
    setAuthHeader();
    const { data } = await API.delete(`/afiliaciones/eliminar/${repartidorId}`);
    return data;
  } catch (error) {
    console.error('Error al desafiliar repartidor:', error);
    throw error;
  }
};

export const fetchRepartidoresAfiliados = async () => {
  try {
    setAuthHeader();
    const { data } = await API.get('/afiliaciones/mis-afiliados');
    return data.afiliados || [];
  } catch (error) {
    console.error('Error al obtener repartidores afiliados:', error);
    throw error;
  }
};
