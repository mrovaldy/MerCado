// src/components/Dashboard/Header.jsx
export default function Header() {
    return (
      <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-semibold text-violet-800">Panel de control</h1>
        <div>
          {/* Aquí puede ir un botón de logout, imagen del usuario, etc. */}
          <button className="text-sm bg-violet-600 text-white px-3 py-1 rounded hover:bg-violet-700">
            Cerrar sesión
          </button>
        </div>
      </header>
    );
  }
  