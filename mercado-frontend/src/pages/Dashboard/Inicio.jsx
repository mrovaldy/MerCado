// src/pages/Dashboard/Inicio.jsx
import DashboardLayout from '../../layouts/DashboardLayout';

export default function InicioDashboard() {
  return (
    <DashboardLayout>
      <h2 className="text-xl font-bold mb-4">Bienvenido al panel de MerCado</h2>
      <p className="text-gray-700">Aquí encontrarás tus herramientas de gestión.</p>
    </DashboardLayout>
  );
}
