import ResumenClientes from './ResumenClientes';
import ListaClientes from './ListaClientes';
import ListaSeguidores from './ListaSeguidores';
import CuentasSeguidas from './CuentasSeguidas';
import MisProveedores from './MisProveedores';
import useUsuario from '@/hooks/useUsuario'; // ✅ Nuevo hook global

export default function ClientesYComunidadGeneral() {
  const { usuario } = useUsuario(); // ✅ Obtener el usuario desde el contexto global

  if (!usuario) return null; // O un loader: return <p>Cargando...</p>;

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-violet-700">Clientes y Comunidad</h1>

      {usuario.tipo === 'cuenta_comercial' && (
        <>
          <ResumenClientes />
          <ListaClientes />
          <ListaSeguidores />
          <CuentasSeguidas />
          <MisProveedores />
        </>
      )}

      {usuario.tipo === 'cuenta_basica' && (
        <>
          <CuentasSeguidas />
          <MisProveedores />
        </>
      )}
    </div>
  );
}
