// src/components/Dashboard/Sidebar.jsx
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-violet-800 text-white flex flex-col">
      <div className="p-6 text-xl font-bold border-b border-violet-600">
        MerCado
      </div>
      <nav className="flex-1 p-4 space-y-4">
        <Link to="/dashboard" className="block hover:text-violet-300">Inicio</Link>
        <Link to="/dashboard/publicaciones" className="block hover:text-violet-300">Mis publicaciones</Link>
        <Link to="/dashboard/perfil" className="block hover:text-violet-300">Mi perfil</Link>
        {/* Se pueden añadir más links aquí según el tipo de cuenta */}
      </nav>
    </aside>
  );
}