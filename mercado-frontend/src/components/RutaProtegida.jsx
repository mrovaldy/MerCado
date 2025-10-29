import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

export default function RutaProtegida({ children, tipo }) {
  const token = localStorage.getItem('token');

  if (!token) {
    console.warn('🔐 No hay token, redirigiendo a login');
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    // Verificar expiración del token (opcional pero recomendado)
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      console.warn('🔓 Token expirado');
      return <Navigate to="/login" replace />;
    }

    // Validación múltiple de tipos de cuenta
    const tiposPermitidos = Array.isArray(tipo) ? tipo : [tipo];

    if (tipo && !tiposPermitidos.includes(decoded.tipo)) {
      console.warn(`⛔ Tipo no autorizado. Esperado: ${tiposPermitidos.join(', ')}, actual: ${decoded.tipo}`);
      return <Navigate to="/" replace />;
    }

    return children;
  } catch (error) {
    console.error('⚠️ Error al decodificar token:', error);
    return <Navigate to="/login" replace />;
  }
}
