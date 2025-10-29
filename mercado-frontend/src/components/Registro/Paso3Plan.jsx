import { toast } from 'sonner';

export default function Paso3Plan({ datos, retroceder, actualizarDatos }) {
  const handleSeleccionPlan = (planDeseado) => {
    actualizarDatos({ planDeseado });
  };
  const datosAEnviar = { ...datos };

  if (datos.tipo === 'cuenta_comercial') {
    delete datosAEnviar.planDeseado; // no enviarlo, lo maneja el backend
  }
  
  const handleConfirmar = async () => {
    try {
      const respuesta = await fetch('http://localhost:5000/api/registro-completo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosAEnviar),
      });

      const resultado = await respuesta.json();
      if (!respuesta.ok) {
        console.log('❗ Error detallado del backend:', resultado.errores);
        toast.error(resultado.mensaje || 'Error al registrar.');
        return;
      }
      

      if (respuesta.ok) {
        toast.success('¡Registro completado con éxito!');

        setTimeout(() => {
          if (datos.tipo === 'cuenta_basica' && datos.planDeseado === 'premium') {
            window.location.href = '/pago-suscripcion';
          } else {
            window.location.href = '/login';
          }
        }, 1500);
      } else {
        toast.error(resultado.mensaje || 'Error al registrar.');
        console.error(resultado);
      }
    } catch (error) {
      toast.error('Error del servidor.');
      console.error(error);
    }
  };

  const PlanCard = ({ nombre, descripcion, value, color }) => {
    const seleccionado = datos.planDeseado === value;

    return (
      <div
        onClick={() => handleSeleccionPlan(value)}
        className={`cursor-pointer border-2 rounded-lg p-6 transition-all shadow-md hover:scale-105
          ${seleccionado ? `border-${color}-600 bg-${color}-100` : 'border-gray-300 bg-white'}`}
      >
        <h3 className={`text-xl font-bold mb-2 text-${color}-700`}>{nombre}</h3>
        <p className="text-sm text-gray-600">{descripcion}</p>
        {seleccionado && (
          <div className={`mt-4 text-${color}-800 font-semibold`}>
            Plan seleccionado
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">
      <h2 className="text-xl font-bold text-primary">Paso 3: Plan y Confirmación</h2>

      {/* Confirmación de datos */}
      <div className="space-y-1 text-sm border border-gray-200 p-4 rounded bg-gray-50">
        <p><strong>Email:</strong> {datos.email}</p>
        <p><strong>Nombre:</strong> {datos.nombre}</p>
        <p><strong>Tipo de cuenta:</strong> {datos.tipo}</p>
        {datos.tipo === 'cuenta_comercial' && (
          <>
            <p><strong>Nombre del negocio:</strong> {datos.nombreNegocio}</p>
            <p><strong>Tipo de negocio:</strong> {datos.tipoNegocio}</p>
            <p><strong>Descripción:</strong> {datos.descripcion}</p>
          </>
        )}
        <p><strong>Provincia:</strong> {datos.provincia}</p>
        <p><strong>Municipio:</strong> {datos.municipio}</p>
        <p><strong>Dirección:</strong> {datos.direccion}</p>
        <p><strong>Teléfono:</strong> {datos.telefono || 'No proporcionado'}</p>
      </div>

      {/* Selección de plan solo si es cuenta_basica */}
      {datos.tipo === 'cuenta_basica' && (
        <div>
          <h3 className="font-semibold mb-2">Selecciona un plan:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PlanCard
              nombre="Gratis"
              descripcion="Publicaciones limitadas. Acceso básico a las funciones principales."
              value="free"
              color="gray"
            />
            <PlanCard
              nombre="Premium"
              descripcion="Publicaciones ilimitadas, SmartPromo, visibilidad destacada, soporte preferencial."
              value="premium"
              color="violet"
            />
          </div>
        </div>
      )}

      {/* Botones */}
      <div className="flex justify-between pt-4">
        <button
          onClick={retroceder}
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
        >
          Atrás
        </button>

        <button
          onClick={handleConfirmar}
          className="bg-primary text-white px-4 py-2 rounded hover:bg-violet-800"
        >
          Confirmar registro
        </button>
      </div>
    </div>
  );
}
