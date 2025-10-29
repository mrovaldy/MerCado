import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  Home as HomeIcon,
  Megaphone as MegaphoneIcon,
  Heart as HeartIcon,
  DollarSign as DollarSignIcon,
  Briefcase as BriefcaseIcon,
  Settings as SettingsIcon,
  Rocket as RocketIcon,
  LogOut as LogOutIcon,
  PlusCircle as PlusCircleIcon,
  Menu as MenuIcon, // Icon for opening the sidebar
  X as XIcon // Icon for closing the sidebar
} from 'lucide-react';

// Component for individual sidebar items
const SidebarItem = ({ to, icon: Icon, label, isActive, onClick }) => (
  <Link
    to={to}
    onClick={onClick} // Pass onClick for mobile menu closing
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

export default function DashboardUsuarioLayout() {
  const [nombre, setNombre] = useState('Mi Cuenta');
  const [plan, setPlan] = useState('free');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State for mobile sidebar
  const navigate = useNavigate();

  // Determine current path for active link highlighting
  const currentPath = location.pathname;

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    if (usuario?.nombre) setNombre(usuario.nombre);
    if (usuario?.plan) setPlan(usuario.plan);

    // Close sidebar on route change for mobile
    if (window.innerWidth < 1024) { // Assuming lg breakpoint for desktop
      setIsSidebarOpen(false);
    }
  }, [location.pathname]); // Re-run when path changes to update active link and potentially close sidebar

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    navigate('/home');
  };

  const esPremium = plan === 'premium' || plan === 'trial';

  const handleSidebarItemClick = () => {
    if (window.innerWidth < 1024) { // Only close sidebar if on mobile
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans"> {/* Added font-sans and bg-gray-100 */}
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white
          shadow-xl transform transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:shadow-md lg:rounded-none
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          flex flex-col p-5
        `}
      >
        <h2 className="text-2xl font-extrabold text-violet-700 mb-8 text-center border-b pb-4 border-violet-100">
          {nombre}
        </h2>

        <nav className="flex-grow space-y-2">
          <SidebarItem
            to="/dashboard-usuario"
            icon={HomeIcon}
            label="Inicio"
            isActive={currentPath === '/dashboard-usuario'}
            onClick={handleSidebarItemClick}
          />
          <SidebarItem
            to="publicaciones"
            icon={MegaphoneIcon}
            label="Publicaciones y anuncios"
            isActive={currentPath.startsWith('/dashboard-usuario/publicaciones')}
            onClick={handleSidebarItemClick}
          />
          {esPremium && (
            <SidebarItem
              to="proponer-servicio"
              icon={PlusCircleIcon}
              label="Proponer servicio"
              isActive={currentPath.startsWith('/dashboard-usuario/proponer-servicio')}
              onClick={handleSidebarItemClick}
            />
          )}
          <SidebarItem
            to="guardados"
            icon={HeartIcon}
            label="Guardados"
            isActive={currentPath.startsWith('/dashboard-usuario/guardados')}
            onClick={handleSidebarItemClick}
          />
          <SidebarItem
            to="cambio-divisas"
            icon={DollarSignIcon}
            label="Cambio de divisas"
            isActive={currentPath.startsWith('/dashboard-usuario/cambio-divisas')}
            onClick={handleSidebarItemClick}
          />
          <SidebarItem
            to="ofertas-empleo"
            icon={BriefcaseIcon}
            label="Ofertas de empleo"
            isActive={currentPath.startsWith('/dashboard-usuario/ofertas-empleo')}
            onClick={handleSidebarItemClick}
          />
          <SidebarItem
            to="configuracion"
            icon={SettingsIcon}
            label="Configuración"
            isActive={currentPath.startsWith('/dashboard-usuario/configuracion')}
            onClick={handleSidebarItemClick}
          />
          <SidebarItem
            to="plan"
            icon={RocketIcon}
            label="Plan y suscripción"
            isActive={currentPath.startsWith('/dashboard-usuario/plan')}
            onClick={handleSidebarItemClick}
          />
        </nav>

        {plan === 'free' && (
          <div className="mt-4 bg-yellow-50 text-yellow-800 text-sm p-3 rounded-lg border border-yellow-200"> {/* Enhanced styling */}
            Estás en el plan gratuito.
            <Link to="plan" className="text-violet-600 font-semibold hover:underline ml-1">
              ¡Mejorar plan!
            </Link>
          </div>
        )}

        {/* Logout Button */}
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0"> {/* Added min-w-0 */}
        {/* Mobile Header for Menu Toggle */}
        <header className="lg:hidden sticky top-0 bg-white shadow-sm p-4 flex items-center justify-between z-30">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-gray-600 hover:text-violet-600 transition-colors"
          >
            {isSidebarOpen ? <XIcon size={24} /> : <MenuIcon size={24} />} {/* Toggle icon */}
          </button>
          <h1 className="text-xl font-semibold text-gray-800">Dashboard de Usuario</h1>
          <div></div> {/* Placeholder for right alignment, if needed */}
        </header>

        <main className="flex-1 bg-gray-50 p-4 sm:p-6 overflow-y-auto"> {/* Adjusted padding */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}