import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PagoSuscripcion() {
  const navigate = useNavigate();

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    if (!usuario || usuario.plan !== 'premium' || usuario.estado_cuenta !== 'pendiente_pago') {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 rounded shadow space-y-6">
      <h2 className="text-2xl font-bold text-primary">Activar tu plan Premium</h2>

      <p className="text-gray-700">
        Tu cuenta ha sido creada exitosamente como <strong>cuenta básica premium</strong>.
        Para activar todas las funciones, debes completar el pago.
      </p>

      <div className="bg-violet-50 border-l-4 border-violet-400 p-4 rounded">
        <p className="text-sm text-violet-700 mb-1">
          <strong>Plan Premium:</strong> Acceso completo sin anuncios, publicaciones ilimitadas, SmartPromo, y prioridad en búsquedas.
        </p>
        <p className="text-lg font-semibold text-violet-900">$1.00 USD / mes</p>
      </div>

      <h3 className="font-semibold mt-4">Métodos de pago disponibles:</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="border border-gray-300 rounded p-4 hover:bg-gray-50">
          <img src="https://www.logo.wine/a/logo/PayPal/PayPal-Logo.wine.svg" alt="PayPal" className="h-6 mb-2" />
          <p className="text-sm">Pagar con PayPal</p>
        </button>
        <button className="border border-gray-300 rounded p-4 hover:bg-gray-50">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Zelle_logo.svg/2560px-Zelle_logo.svg.png" alt="Zelle" className="h-6 mb-2" />
          <p className="text-sm">Transferencia vía Zelle</p>
        </button>
        <button className="border border-gray-300 rounded p-4 hover:bg-gray-50">
          <p className="font-semibold text-sm">Tarjeta bancaria (Stripe)</p>
          <p className="text-xs text-gray-500">Próximamente</p>
        </button>
        <button className="border border-gray-300 rounded p-4 hover:bg-gray-50">
          <p className="font-semibold text-sm">Transferencia internacional</p>
          <p className="text-xs text-gray-500">Información al confirmar</p>
        </button>
      </div>

      <div className="text-sm text-gray-600 mt-6">
        <p>Una vez realizado el pago, tu cuenta será activada automáticamente o mediante validación manual.</p>
        <p>Si tienes dudas, contáctanos vía email o desde tu panel una vez ingreses.</p>
      </div>
    </div>
  );
}
