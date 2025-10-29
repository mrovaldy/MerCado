// src/pages/DashboardNegocio/ConfiguracionNegocio.jsx
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Configuracion() {
  const [formData, setFormData] = useState({
    nombreNegocio: '',
    tipoNegocio: '',
    descripcion: '',
    telefono: '',
    email: '',
    direccion: '',
    provincia: '',
    municipio: '',
    logo: '',
    portada: ''
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí va la lógica para guardar los datos (fetch/axios)
    console.log('Datos enviados:', formData);
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-violet-700">Configuración del Negocio</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sección 1: Datos del Negocio */}
        <Card>
          <CardHeader>
            <CardTitle>Datos del negocio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input name="nombreNegocio" value={formData.nombreNegocio} onChange={handleChange} placeholder="Nombre del negocio" />
            <Input name="tipoNegocio" value={formData.tipoNegocio} onChange={handleChange} placeholder="Tipo de negocio" />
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

        <Button type="submit" className="bg-violet-600 text-white hover:bg-violet-700">
          Guardar cambios
        </Button>
      </form>
    </div>
  );
}
