// src/api/apiClient.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000'; // Define tu URL base de la API aquí

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para añadir el token de autorización antes de cada solicitud
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Opcional: Interceptor para manejar errores de respuesta, como 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Por ejemplo, redirigir al login o limpiar el token
      console.warn('Unauthorized request. Redirecting to login or clearing token...');
      localStorage.removeItem('token');
      // window.location.href = '/login'; // Descomenta si quieres redirigir
    }
    return Promise.reject(error);
  }
);

export default apiClient;