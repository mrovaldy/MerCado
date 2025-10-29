// src/pages/Negocio/InicioUsuario.jsx
import { Outlet } from 'react-router-dom';
import DashboardUsuarioLayout from '@/Layouts/DashboardUsuarioLayout';

export default function InicioNegocio() {
  return (
    <DashboardUsuarioLayout>
      <Outlet />
    </DashboardUsuarioLayout>
  );
}
