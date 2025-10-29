import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

export default function RegistroServicio() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const tipo = params.get('tipo'); // 'domicilio' o 'transporte'

  const [formulario, setFormulario] = useState({
    tipo_servicio: tipo || '',
    transporte: '',
    capacidad_pasajeros: '',
    horario_disponibilidad: '',
    zona_operacion: '',
    observaciones: '',
    activo: true,
  });

  useEffect(() => {
    if (!tipo || (tipo !== 'domicilio' && tipo !== 'transporte')) {
      toast.error('Tipo de servicio inválido');
      navigate('/');
    }
  }, [tipo, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!formulario.transporte || !formulario.horario_disponibilidad || !formulario.zona_operacion) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }
  
    // Armar el cuerpo de datos para el backend
    const payload = {
      transporte: formulario.transporte,
      cobertura: [formulario.zona_operacion],
      disponibilidad: [formulario.horario_disponibilidad],
      comentarios: formulario.observaciones || '',
    };
  
    const endpoint =
      tipo === 'domicilio'
        ? 'http://localhost:5000/api/domicilios/registrar-repartidor'
        : 'http://localhost:5000/api/transportes/registrar-conductor';
  
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(payload),
      });
  
      const data = await res.json();
  
      if (res.ok) {
        toast.success('Servicio registrado correctamente');
        navigate('/dashboard-usuario'); // o '/dashboard-negocio'
      } else {
        toast.error(data.error || 'Error al registrar servicio');
      }
    } catch (error) {
      toast.error('Error al conectar con el servidor');
      console.error(error);
    }
  };
  
  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold text-violet-700 mb-4">
        Registro de servicio: {tipo === 'domicilio' ? 'Entrega a domicilio' : 'Transporte'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">

        {/* Tipo de transporte */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de transporte</label>
          <select
            name="transporte"
            value={formulario.transporte}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          >
            <option value="">Selecciona...</option>
            <option value="bicicleta">Bicicleta</option>
            <option value="moto">Moto</option>
            <option value="carro">Carro</option>
            <option value="a pie">A pie</option>
            <option value="mototaxi">Mototaxi</option>
            <option value="taxi">Taxi</option>
            <option value="camioneta">Camioneta</option>
          </select>
        </div>

        {/* Capacidad (solo transporte) */}
        {tipo === 'transporte' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad de pasajeros</label>
            <input
              type="number"
              name="capacidad_pasajeros"
              value={formulario.capacidad_pasajeros}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              min="1"
              placeholder="Ej: 4"
            />
          </div>
        )}

        {/* Horario */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Horario de disponibilidad</label>
          <input
            type="text"
            name="horario_disponibilidad"
            value={formulario.horario_disponibilidad}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Ej: 08:00 - 18:00"
            required
          />
        </div>

        {/* Zona */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Zona de operación</label>
          <input
            type="text"
            name="zona_operacion"
            value={formulario.zona_operacion}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Ej: Centro Habana, 10 de Octubre..."
            required
          />
        </div>

        {/* Observaciones */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones (opcional)</label>
          <textarea
            name="observaciones"
            value={formulario.observaciones}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            rows={3}
            placeholder="Ej: Solo entrego después de las 5 PM"
          />
        </div>

        {/* Activo */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="activo"
            checked={formulario.activo}
            onChange={handleChange}
          />
          <label className="text-sm text-gray-700">Disponible ahora</label>
        </div>

        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-700 text-white py-2 rounded-md font-semibold transition"
        >
          Registrar servicio
        </button>
      </form>
    </div>
  );
}
