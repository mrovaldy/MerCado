// src/pages/Negocio/InicioNegocio.jsx
import { Outlet } from 'react-router-dom';
import DashboardNegocioLayout from '../Layouts/DashboardNegocioLayout';

export default function InicioNegocio() {
  return (
    <DashboardNegocioLayout>
      <Outlet />
    </DashboardNegocioLayout>
  );
}
