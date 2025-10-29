import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function GestionEmpleados() {
  const [empleados, setEmpleados] = useState([]);
  const [nuevoEmpleado, setNuevoEmpleado] = useState({
    nombre: '',
    cargo: '',
    fecha: '',
    contacto: ''
  });

  useEffect(() => {
    const fetchEmpleados = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/empleados', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await res.json();
        setEmpleados(data);
      } catch (error) {
        toast.error('Error al cargar empleados');
      }
    };

    fetchEmpleados();
  }, []);

  const agregarEmpleado = async () => {
    const { nombre, cargo, fecha, contacto } = nuevoEmpleado;
    if (!nombre || !cargo || !fecha) {
      toast.error('Completa los campos obligatorios');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/empleados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(nuevoEmpleado),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje);

      setEmpleados([...empleados, data]);
      setNuevoEmpleado({ nombre: '', cargo: '', fecha: '', contacto: '' });
      toast.success('Empleado registrado');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const eliminarEmpleado = async (id) => {
    const confirmar = confirm('¿Eliminar este empleado?');
    if (!confirmar) return;

    try {
      const res = await fetch(`http://localhost:5000/api/empleados/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!res.ok) throw new Error('Error al eliminar');

      setEmpleados(empleados.filter(emp => emp.id !== id));
      toast.success('Empleado eliminado');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="p-4 mt-6 border-t pt-6">
      <h3 className="text-xl font-bold mb-4">Registro de Empleados Contratados</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Nombre completo *"
          value={nuevoEmpleado.nombre}
          onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, nombre: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Cargo *"
          value={nuevoEmpleado.cargo}
          onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, cargo: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="date"
          placeholder="Fecha de ingreso *"
          value={nuevoEmpleado.fecha}
          onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, fecha: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Contacto (opcional)"
          value={nuevoEmpleado.contacto}
          onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, contacto: e.target.value })}
          className="border p-2 rounded"
        />
      </div>

      <button
        onClick={agregarEmpleado}
        className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
      >
        Agregar empleado
      </button>

      <div className="mt-6">
        {empleados.length === 0 ? (
          <p className="text-gray-500">No hay empleados registrados.</p>
        ) : (
          <ul className="space-y-2">
            {empleados.map((emp) => (
              <li key={emp.id} className="flex justify-between items-center border p-3 rounded bg-white">
                <div>
                  <p className="font-semibold">{emp.nombre}</p>
                  <p className="text-sm text-gray-600">{emp.cargo} • {emp.fecha}</p>
                  {emp.contacto && <p className="text-sm text-gray-500">Contacto: {emp.contacto}</p>}
                </div>
                <button
                  onClick={() => eliminarEmpleado(emp.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
