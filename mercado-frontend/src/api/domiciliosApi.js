// src/api/domiciliosApi.js
import apiClient from './ApiClient'; // Importa la instancia configurada

export const obtenerPerfilRepartidor = async () => {
  // Ahora usa apiClient, que ya tiene el baseURL y el token
  const { data } = await apiClient.get("/api/domicilios/perfil-repartidor");
  return data;
};

// Si 'obtenerRepartidoresActivos' también necesita autenticación, usa apiClient
// Si es una ruta pública, podrías usar axios.get directamente o especificarlo.
export const obtenerRepartidoresActivos = async (provincia, municipio) => {
  // Asumo que esta ruta podría necesitar provincia y municipio como parámetros de consulta
  const { data } = await apiClient.get("/api/domicilios/repartidores-activos", {
    params: { provincia, municipio } // Asegúrate de que tu backend los espera así
  });
  return data;
};

// Añade aquí también la función para obtener el perfil del conductor, si la necesitas en ServiciosDeEntrega
export const obtenerPerfilConductor = async () => {
  const { data } = await apiClient.get("/api/transporte/mis-datos");
  return data;
};