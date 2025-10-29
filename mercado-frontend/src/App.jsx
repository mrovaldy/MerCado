import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Suspense, lazy } from 'react';
import LayoutPublico from './components/LayoutPublico';

import RegistroMultiPaso from './components/Registro/RegistroMultiPaso';
import Login from './pages/Login';
import VistaPublicacion from './components/VistaPublicacion';
import InicioNegocio from './pages/InicioNegocio';
import ResumenNegocio from './pages/Negocio/ResumenNegocio';
import ResumenUsuario from './pages/ResumenUsuario';
import RutaProtegida from './components/RutaProtegida';
import Publicaciones from './pages/Negocio/Publicaciones';
import Inventario from './pages/Negocio/Inventario/Inventario';
import Estadisticas from './pages/Negocio/Estadisticas';
import Caja from './pages/Negocio/Caja';
import CambioDivisas from './pages/Negocio/CambioDivisas';
import ConfiguracionNegocio from './pages/Negocio/ConfiguracionNegocio';
import Empleados from './components/Empleados/Empleados';
import OfertasPublicas from './pages/OfertasPublicas';
import Resultados from './pages/Resultados';
import PagoSuscripcion from './pages/pagoSuscripcion';
import InicioUsuario from './pages/InicioUsuario';
import ClientesYComunidadGeneral from './components/Clientes/ClientesyComunidadGeneral';
import PerfilPublico from './components/perfil/PerfilPublico';
import MisIntereses from './components/MisIntereses';
import HistorialNotificaciones from '@/components/HistorialNotificaciones';
import Mensajes from './components/Mensajes/Mensajes';
import RegistroServicio from './pages/RegistroServicio';
import ServiciosEntrega from './components/Domicilio/ServiciosEntrega';

const Home = lazy(() => import('./pages/Home'));


<Route path="/notificaciones" element={<HistorialNotificaciones />} />


// 🔁 Componente con acceso a hooks como navigate y location
function AppWrapper() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <Toaster position="top-right" richColors />
      <Routes>

        <Route element={<LayoutPublico />}>
          {/* Página de inicio */}
          <Route
  path="/"
  element={
    <Suspense fallback={<div className="text-center mt-10">Cargando inicio...</div>}>
      <Home />
    </Suspense>
  }
/>
         
          {/* Vista de publicación */}
          <Route path="/publicacion/:id" element={<VistaPublicacion />} />
          {/* Registro y Login */}
          <Route path="/registro" element={<RegistroMultiPaso />} />
          <Route path="/login" element={<Login />} />
          {/* Mis intereses */}
          <Route path="/mis-intereses" element={<MisIntereses />} />
          

          {/* Ofertas públicas */}
          <Route path="/ofertas-empleo" element={<OfertasPublicas />} />
          <Route path="/resultados" element={<Resultados />} />
          <Route path="/pago-suscripcion" element={<PagoSuscripcion />} />
          <Route path="/registro-servicio" element={<RegistroServicio />} />
          <Route path="/perfil/:id" element={<PerfilPublico />} />
          
          {/* Cambio de divisas público */}

    
          <Route
            path="/mensajes"
            element={
              <RutaProtegida tipo={["cuenta_comercial", "cuenta_basica"]}>
                <Mensajes />
              </RutaProtegida>
            }
            />
          
          {/* Dashboard cuenta básica protegida */}
          <Route
            path="/dashboard-usuario"
            element={
              <RutaProtegida tipo="cuenta_basica">
                <InicioUsuario />
              </RutaProtegida>
            }
          >
            <Route index element={<ResumenUsuario />} />
            <Route path="publicaciones" element={<Publicaciones />} />
            <Route path="guardados" element={<Inventario />} />
            <Route path="cambio-divisas" element={<CambioDivisas />} />
            <Route path="clientes" element={<ClientesYComunidadGeneral />} />
            <Route path="ofertas-empleo" element={<OfertasPublicas />} />
            <Route path="configuracion" element={<ConfiguracionNegocio />} />
            <Route path="plan" element={<PagoSuscripcion />} />
            <Route path="proponer-servicio" element={<PagoSuscripcion />} />
          </Route>


          {/* Dashboard cuenta comercial protegida */}
          <Route
            path="/dashboard-negocio"
            element={
              <RutaProtegida tipo="cuenta_comercial">
                <InicioNegocio />
              </RutaProtegida>
            }
          >

            <Route index element={<ResumenNegocio />} />
            <Route path="publicaciones" element={<Publicaciones />} />
            <Route path="inventario" element={<Inventario />} />
            <Route path="estadisticas" element={<Estadisticas />} />
            <Route path="clientes" element={<ClientesYComunidadGeneral />} />
            <Route path="caja" element={<Caja />} />
            <Route path="cambio-divisas" element={<CambioDivisas />} />
            <Route path="configuracion" element={<ConfiguracionNegocio />} />
            <Route path="empleados" element={<Empleados />} />
            <Route path="domicilios" element={<ServiciosEntrega />} />
          </Route>
        </Route>


        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* ✅ Mostrar botón flotante solo en la página principal */}
 

      
    </>
  );
}

// Se encapsula el router con el wrapper que usa los hooks
function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
