export default function BarraLateral() {
    return (
      <aside className="w-64 min-h-screen bg-white border-r p-6">
        <h2 className="text-xl font-bold mb-8 text-primary">MerCado</h2>
        <nav className="space-y-4">
          <a href="#" className="block text-gray-700 hover:text-primary">Inicio</a>
          <a href="#" className="block text-gray-700 hover:text-primary">Empresas</a>
          <a href="#" className="block text-gray-700 hover:text-primary">Mi perfil</a>
          <a href="#" className="block text-gray-700 hover:text-primary">Cerrar sesión</a>
        </nav>
      </aside>
    );
  }