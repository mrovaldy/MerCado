import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useUsuario from '@/hooks/useUsuario';
import {
  Truck as TruckIcon,
  Home as HomeIcon,
  Megaphone as MegaphoneIcon,
  Boxes as BoxesIcon,
  CreditCard as CreditCardIcon,
  Users as UsersIcon,
  BarChart as BarChartIcon,
  FileText as FileTextIcon,
  DollarSign as DollarSignIcon,
  Settings as SettingsIcon,
  BadgeCheck as BadgeCheckIcon,
  UserCog as UserCogIcon,
  Rocket as RocketIcon,
  LogOut as LogOutIcon,
  Menu as MenuIcon,
  X as XIcon,
} from 'lucide-react';

// Componente reutilizable para los elementos del sidebar
const SidebarItem = ({ to, icon: Icon, label, isActive, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`
      flex items-center p-3 rounded-lg text-gray-700
      hover:bg-violet-100 hover:text-violet-700 transition-colors duration-200
      ${isActive ? 'bg-violet-600 text-white shadow-md' : ''}
      ${isActive ? 'hover:bg-violet-700' : ''}
      font-medium text-base
    `}
  >
    <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-violet-500'}`} />
    {label}
  </Link>
);

export default function DashboardNegocioLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { usuario, setUsuario } = useUsuario();

  const currentPath = location.pathname;

  // Cierra el sidebar en móviles al cambiar de ruta
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [location]);

  // Protege el acceso: solo cuenta comercial
  useEffect(() => {
    if (usuario && usuario.tipo !== 'cuenta_comercial') {
      navigate('/');
    }
  }, [usuario, navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    setUsuario(null);
    navigate('/home');
  };

  const handleSidebarItemClick = () => {
    // Asegura que el sidebar se cierre en móviles al hacer clic en un enlace
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  if (!usuario) {
    return null; // O un loader: return <p>Cargando...</p>;
  }

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white
        shadow-xl transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:shadow-md
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col p-5
      `}>
        {/* Título del negocio */}
        <h2 className="text-2xl font-extrabold text-violet-700 mb-8 text-center border-b pb-4 border-violet-100">
          {usuario.nombrenegocio?.trim() || 'Mi Negocio'}
        </h2>

        {/* Contenedor de navegación con scroll independiente */}
        <div className="flex-grow overflow-y-auto pr-2 -mr-2"> {/* pr-2 -mr-2 para ocultar la barra de scroll */}
          <nav className="space-y-2">
            <SidebarItem to="/dashboard-negocio" icon={HomeIcon} label="Inicio" isActive={currentPath === '/dashboard-negocio'} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/publicaciones" icon={MegaphoneIcon} label="Publicaciones" isActive={currentPath.startsWith('/dashboard-negocio/publicaciones')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/inventario" icon={BoxesIcon} label="Inventario" isActive={currentPath.startsWith('/dashboard-negocio/inventario')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/ventas" icon={CreditCardIcon} label="Ventas" isActive={currentPath.startsWith('/dashboard-negocio/ventas')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/clientes" icon={UsersIcon} label="Clientes y comunidad" isActive={currentPath.startsWith('/dashboard-negocio/clientes')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/estadisticas" icon={BarChartIcon} label="Estadísticas" isActive={currentPath.startsWith('/dashboard-negocio/estadisticas')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/reportes" icon={FileTextIcon} label="Reportes" isActive={currentPath.startsWith('/dashboard-negocio/reportes')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/caja" icon={DollarSignIcon} label="Caja y movimientos" isActive={currentPath.startsWith('/dashboard-negocio/caja')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/precios" icon={BadgeCheckIcon} label="Precios y márgenes" isActive={currentPath.startsWith('/dashboard-negocio/precios')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/plan" icon={RocketIcon} label="Plan y suscripción" isActive={currentPath.startsWith('/dashboard-negocio/plan')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/empleados" icon={UserCogIcon} label="Empleados" isActive={currentPath.startsWith('/dashboard-negocio/empleados')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/cambio-divisas" icon={DollarSignIcon} label="Cambio de divisas" isActive={currentPath.startsWith('/dashboard-negocio/cambio-divisas')} onClick={handleSidebarItemClick} />
            <SidebarItem to="/dashboard-negocio/configuracion" icon={SettingsIcon} label="Configuración" isActive={currentPath.startsWith('/dashboard-negocio/configuracion')} onClick={handleSidebarItemClick} />
            {/* Corregido para usar SidebarItem estándar, elimina la inconsistencia visual */}
            <SidebarItem to="/dashboard-negocio/domicilios" icon={TruckIcon} label="Servicios de entrega" isActive={currentPath.startsWith('/dashboard-negocio/domicilios')} onClick={handleSidebarItemClick} />
          </nav>
        </div>

        {/* Botón de cerrar sesión, fijo en la parte inferior */}
        <div className="mt-auto pt-6 border-t border-gray-100">
          <button
            onClick={cerrarSesion}
            className="flex items-center p-3 w-full rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition-colors duration-200 font-medium text-base"
          >
            <LogOutIcon className="w-5 h-5 mr-3 text-red-500" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 bg-white shadow-sm p-4 flex items-center justify-between z-30">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-gray-600 hover:text-violet-600 transition-colors"
          >
            {isSidebarOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
          <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
          <div /> {/* Placeholder para centrar el título si es necesario */}
        </header>

        {/* Contenido principal con scroll independiente */}
        <main className="flex-1 bg-gray-50 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}