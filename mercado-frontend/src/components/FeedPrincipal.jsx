export default function FeedPrincipal() {
    return (
      <main className="flex-1 p-6 bg-secondary min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Publicaciones</h1>
        <div className="space-y-4">
          <div className="p-4 bg-white rounded shadow">
            <p>Esta es una publicación de prueba.</p>
          </div>
          <div className="p-4 bg-white rounded shadow">
            <p>Otra publicación destacada aquí.</p>
          </div>
        </div>
      </main>
    );
  }