// src/pages/DashboardNegocio/ConfiguracionNegocio.jsx
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';


export default function Configuracion() {
  const [formData, setFormData] = useState({
    nombrenegocio: '',
    tiponegocio: '',
    descripcion: '',
    telefono: '',
    email: '',
    direccion: '',
    provincia: '',
    municipio: '',
    logo: '',
    portada: '',
    plan: 'gratis',
    fechaActivacion: '',
    fechaExpiracion: '',
    nuevaContrasena: '',
    confirmarContrasena: '',
    mostrarperfil: true,
    permitir_mensajes: true,
    activar_geolocalizacion: false,
    permitir_seguimiento: true,
    mostrarhorario: false,
    modulo_empleados: false,
    visibilidad_empleo: true,
    recibir_solicitudes: true,
    limite_empleados: 3,
    recibir_notificaciones: true,
    mostrarenresultados: true,
    mensajes_directos: true,
    seguimiento_usuarios: true,
    alertas_publicaciones: false,
  });

  useEffect(() => {
    const obtenerDatosNegocio = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/negocio/configuracion', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
  
        const data = await res.json();
  
        setFormData((prev) => ({
          ...prev,
          nombrenegocio: data.nombrenegocio || '',
          tiponegocio: data.tiponegocio || '',
          descripcion: data.descripcion || '',
          telefono: data.telefono || '',
          email: data.email || '',
          direccion: data.direccion || '',
          provincia: data.provincia || '',
          municipio: data.municipio || '',
          plan: data.plan || '',
          fecha_activacion: data.fecha_activacion || '',
          fecha_expiracion: data.fecha_expiracion || '',
          mostrarperfil: data.mostrarperfil ?? true,
          permitir_mensajes: data.permitir_mensajes ?? true,
          activar_geolocalizacion: data.activar_geolocalizacion ?? false,
          permitir_seguimiento: data.permitirSeguimiento ?? true,
          mostrarhorario: data.mostrarhorario ?? false,
          recibir_notificaciones: data.recibir_notificaciones ?? true,
          mostrarenresultados: data.mostrarenresultados ?? true,
          mensajes_directos: data.mensajes_directos ?? true,
          seguimiento_usuarios: data.seguimiento_usuarios ?? true,
          alertas_publicaciones: data.alertas_publicaciones ?? false,
          modulo_empleados: data.modulo_empleados ?? false,
          visibilidad_empleo: data.visibilidad_empleo ?? true,
          recibir_solicitudes: data.recibir_solicitudes ?? true,
          limite_empleados: data.limite_empleados ?? 3
        }));
      } catch (error) {
        console.error('Error al cargar los datos del negocio:', error);
      }
    };
  
    obtenerDatosNegocio();
  }, []);
  
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
  
    try {
      const res = await fetch('http://localhost:5000/api/negocio/configuracion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
  
      if (res.ok) {
        toast.success('Cambios guardados correctamente');
      } else {
        const error = await res.json();
        toast.error('Error al guardar: ' + (error?.mensaje || ''));
      }
    } catch (error) {
      console.error('Error al guardar:', error);
      toast.error('Hubo un problema al guardar los cambios');
    }
  };
  
  const handleChangePassword = async () => {
    if (formData.nuevaContrasena !== formData.confirmarContrasena) {
      return alert('Las contraseñas no coinciden.');
    }
  
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/negocio/cambiar-contrasena', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          nuevaContrasena: formData.nuevaContrasena,
          confirmarContrasena: formData.confirmarContrasena
        })
      });
  
      const data = await res.json();
      alert(data.mensaje);
      setFormData((prev) => ({
        ...prev,
        nuevaContrasena: '',
        confirmarContrasena: ''
      }));
    } catch (err) {
      console.error('Error al cambiar contraseña:', err);
      alert('No se pudo cambiar la contraseña.');
    }
  };
  
console.log('Form Data:', formData); 
  return (
    <div className="p-4 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sección 1: Datos del Negocio */}
        <Card>
          <CardHeader>
            <CardTitle className="text-violet-700">Datos del negocio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input name="nombreNegocio" value={formData.nombrenegocio} onChange={handleChange} placeholder="Nombre del negocio" />
            <Input name="tipoNegocio" value={formData.tiponegocio} onChange={handleChange} placeholder="Tipo de negocio" />
            <Textarea name="descripcion" value={formData.descripcion} onChange={handleChange} placeholder="Descripción pública" />
            <Input name="telefono" value={formData.telefono} onChange={handleChange} placeholder="Teléfono o WhatsApp" />
            <Input name="email" value={formData.email} onChange={handleChange} placeholder="Correo electrónico" />
            <Input name="direccion" value={formData.direccion} onChange={handleChange} placeholder="Dirección exacta" />
            <Input name="provincia" value={formData.provincia} onChange={handleChange} placeholder="Provincia" />
            <Input name="municipio" value={formData.municipio} onChange={handleChange} placeholder="Municipio" />
            <div className="space-y-2">
              <label>Logo del negocio</label>
              <Input type="file" name="logo" onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label>Imagen de portada</label>
              <Input type="file" name="portada" onChange={handleChange} />
            </div>
          </CardContent>
        </Card>

        <Card>
  <CardHeader>
    <CardTitle className="text-violet-700">Plan y Suscripción</CardTitle>
    <p className="text-sm text-muted-foreground">Gestiona tu suscripción actual y accede a beneficios premium.</p>
  </CardHeader>
  <CardContent className="space-y-4">
    <div className="flex items-center justify-between">
      <span className="font-semibold">Tipo de plan:</span>
      <span className="capitalize">{formData.plan}</span>
    </div>

    <div className="flex items-center justify-between">
      <span>Fecha de activación:</span>
      <span>{formData.fechaActivacion || 'No disponible'}</span>
    </div>

    <div className="flex items-center justify-between">
      <span>Fecha de expiración:</span>
      <span>{formData.fechaExpiracion || 'No disponible'}</span>
    </div>

    <div className="flex justify-end">
      <Button
        type="button"
        className="bg-green-600 text-white hover:bg-green-700"
        onClick={() => alert("Aquí iría la lógica para cambiar o renovar plan.")}
      >
        Cambiar o renovar plan
      </Button>
    </div>
  </CardContent>
</Card>

<Card>
  <CardHeader>
    <CardTitle className="text-violet-700">Seguridad de la cuenta</CardTitle>
    <p className="text-sm text-muted-foreground">Administra el acceso y seguridad de tu cuenta comercial.</p>
  </CardHeader>

  <CardContent className="space-y-4">
    <div className="space-y-2">
      <label className="text-sm">Cambiar contraseña</label>
      <Input type="password" name="nuevaContrasena" placeholder="Nueva contraseña" onChange={handleChange} />
    </div>

    <div className="space-y-2">
      <label className="text-sm">Confirmar nueva contraseña</label>
      <Input type="password" name="confirmarContrasena" placeholder="Confirmar nueva contraseña" onChange={handleChange} />
    </div>

    <div className="flex justify-end">
      <Button type="button" variant="outline" className="hover:bg-violet-100" onClick={handleChangePassword}>
        Actualizar contraseña
      </Button>
    </div>

    <hr className="my-4" />

    <div className="space-y-2">
      <p className="font-semibold">Dispositivos activos</p>
      <p className="text-sm text-muted-foreground">Esta función estará disponible próximamente.</p>
    </div>

    <div className="flex justify-end">
      <Button type="button" variant="outline" onClick={() => alert('Cierre de sesión en todos los dispositivos')}>
        Cerrar sesión en todos los dispositivos
      </Button>
    </div>

    <hr className="my-4" />

    <div className="space-y-2">
      <p className="font-semibold text-red-600">Eliminar cuenta</p>
      <p className="text-sm text-muted-foreground">Esta acción no se puede deshacer. Todos tus datos serán eliminados.</p>
      <Button type="button" variant="destructive" onClick={() => alert('Función de eliminación activada')}>
        Eliminar cuenta
      </Button>
    </div>
  </CardContent>
</Card>

<Card>
  <CardHeader>
    <CardTitle className="text-violet-700">Preferencias del negocio</CardTitle>
    <p className="text-sm text-muted-foreground">Configura cómo se muestra y comporta tu cuenta en la plataforma.</p>
  </CardHeader>

  <CardContent className="space-y-4">
    <div className="flex items-center justify-between">
      <span>Mostrar perfil públicamente</span>
      <input
        type="checkbox"
        checked={formData.mostrarperfil}
        onChange={() =>
          setFormData((prev) => ({ ...prev, mostrarperfil: !prev.mostrarperfil }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Permitir mensajes directos</span>
      <input
        type="checkbox"
        checked={formData.permitir_mensajes}
        onChange={() =>
          setFormData((prev) => ({ ...prev, permitir_mensajes: !prev.permitir_mensajes }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Activar geolocalización de ofertas</span>
      <input
        type="checkbox"
        checked={formData.activar_geolocalizacion}
        onChange={() =>
          setFormData((prev) => ({ ...prev, activar_geolocalizacion: !prev.activar_geolocalizacion }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Permitir que sigan mi cuenta</span>
      <input
        type="checkbox"
        checked={formData.permitirSeguimiento}
        onChange={() =>
          setFormData((prev) => ({ ...prev, permitir_seguimiento: !prev.permitirSeguimiento }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Mostrar horario de atención</span>
      <input
        type="checkbox"
        checked={formData.mostrarhorario}
        onChange={() =>
          setFormData((prev) => ({ ...prev, mostrarhorario: !prev.mostrarhorario }))
        }
      />
    </div>
  </CardContent>
</Card>

<Card>
  <CardHeader>
    <CardTitle className="text-violet-700">Gestión de empleados y ofertas de empleo</CardTitle>
    <p className="text-sm text-muted-foreground">Controla cómo gestionas tu equipo y cómo se publican tus ofertas laborales.</p>
  </CardHeader>

  <CardContent className="space-y-4">
    <div className="flex items-center justify-between">
      <span>Activar módulo de empleados</span>
      <input
        type="checkbox"
        checked={formData.modulo_empleados}
        onChange={() =>
          setFormData((prev) => ({ ...prev, modulo_empleados: !prev.modulo_empleados }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Mostrar ofertas de empleo públicamente</span>
      <input
        type="checkbox"
        checked={formData.visibilidad_empleo}
        onChange={() =>
          setFormData((prev) => ({ ...prev, visibilidad_empleo: !prev.visibilidad_empleo }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Permitir recibir solicitudes de usuarios</span>
      <input
        type="checkbox"
        checked={formData.recibir_solicitudes}
        onChange={() =>
          setFormData((prev) => ({ ...prev, recibir_solicitudes: !prev.recibir_solicitudes }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Límite de empleados (según tu plan):</span>
      <span>{formData.limite_empleados}</span>
    </div>
  </CardContent>
</Card>

<Card>
  <CardHeader>
    <CardTitle className="text-violet-700">Notificaciones y Visibilidad</CardTitle>
    <p className="text-sm text-muted-foreground">Controla cómo aparece tu cuenta y qué tipo de alertas deseas recibir.</p>
  </CardHeader>

  <CardContent className="space-y-4">
    <div className="flex items-center justify-between">
      <span>Recibir notificaciones por correo</span>
      <input
        type="checkbox"
        checked={formData.recibir_notificaciones}
        onChange={() =>
          setFormData((prev) => ({ ...prev, recibir_notificaciones: !prev.recibir_notificaciones }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Mostrar perfil en resultados públicos</span>
      <input
        type="checkbox"
        checked={formData.mostrarenresultados}
        onChange={() =>
          setFormData((prev) => ({ ...prev, mostrarenresultados: !prev.mostrarenresultados }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Permitir mensajes directos</span>
      <input
        type="checkbox"
        checked={formData.mensajes_directos}
        onChange={() =>
          setFormData((prev) => ({ ...prev, mensajes_directos: !prev.mensajes_directos }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Activar seguimiento de actividad de usuarios</span>
      <input
        type="checkbox"
        checked={formData.seguimiento_usuarios}
        onChange={() =>
          setFormData((prev) => ({ ...prev, seguimiento_usuarios: !prev.seguimiento_usuarios }))
        }
      />
    </div>

    <div className="flex items-center justify-between">
      <span>Alertas sobre nuevas publicaciones o solicitudes</span>
      <input
        type="checkbox"
        checked={formData.alertas_publicaciones}
        onChange={() =>
          setFormData((prev) => ({ ...prev, alertas_publicaciones: !prev.alertas_publicaciones }))
        }
      />
    </div>
  </CardContent>
</Card>



        <Button type="submit" className="bg-violet-600 text-white hover:bg-violet-700">
          Guardar cambios
        </Button>
      </form>
    </div>
  );
}
