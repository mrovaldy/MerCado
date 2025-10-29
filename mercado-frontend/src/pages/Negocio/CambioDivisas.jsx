// src/pages/Negocio/CambioDivisas.jsx
import { useState } from 'react';
import ListaDivisas from '../../components/Divisas/ListaDivisas';
import FormularioDivisaModal from '../../components/Divisas/FormularioDivisaModal';

export default function CambioDivisas() {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [divisaEnEdicion, setDivisaEnEdicion] = useState(null);

  const abrirModal = (divisa = null) => {
    setDivisaEnEdicion(divisa);
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setDivisaEnEdicion(null);
  };

  return (
    <div className="p-4 space-y-6">
      <ListaDivisas onEditar={abrirModal} />
      {mostrarModal && (
        <FormularioDivisaModal
          divisa={divisaEnEdicion}
          onClose={cerrarModal}
        />
      )}
    </div>
  );
}
