import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { ProgressSpinner } from 'primereact/progressspinner';

import { useAuth } from '../context/AuthContext';
import type { IndicioCrear } from '../types/expedientes/expediente';
import { crearExpediente } from '../api/expedientes.service';

import { ExpedienteCreateHeaderCard } from '../components/expedientes/crear/ExpedienteCreateHeaderCard';
import { IndiciosCreateCard } from '../components/expedientes/crear/IndiciosCreateCard';
import { IndicioCrearDialog } from '../components/expedientes/crear/IndicioCrearDialog';

export default function ExpedienteCreatePage() {
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const toast = useRef<Toast>(null);

  const [fechaActual] = useState(new Date());

  const INDICIO_INICIAL: IndicioCrear = {
    descripcionObjeto: '',
    color: '',
    tamano: '',
    peso: '',
    ubicacion: '',
  };

  const [indicios, setIndicios] = useState<IndicioCrear[]>([]);
  const [nuevoIndicio, setNuevoIndicio] =
    useState<IndicioCrear>(INDICIO_INICIAL);

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);

  const handleChangeNuevo = (campo: keyof IndicioCrear, valor: any) => {
    setNuevoIndicio((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const abrirModal = () => {
    setError('');
    setNuevoIndicio(INDICIO_INICIAL);
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setError('');
    setMostrarModal(false);
    setNuevoIndicio(INDICIO_INICIAL);
  };

  const handleAgregarIndicio = () => {
    if (!nuevoIndicio.descripcionObjeto.trim()) {
      setError('La descripción del objeto es obligatoria.');
      return;
    }

    if (!nuevoIndicio.peso.trim()) {
      setError('El peso es obligatorio');
      return;
    }

    // Validar que sea número (entero o decimal con punto)
    const esNumeroValido = /^[0-9]+(\.[0-9]+)?$/.test(nuevoIndicio.peso.trim());
    if (!esNumeroValido) {
      setError('El peso debe ser un número válido (usa punto para decimales)');
      return;
    }

    setIndicios((prev) => [...prev, { ...nuevoIndicio }]);

    cerrarModal();
  };

  const handleEliminarIndicio = (indice: number) => {
    setIndicios((prev) => prev.filter((_, i) => i !== indice));
  };

  const handleGuardarExpediente = async () => {
    if (!usuario) {
      setError('No hay usuario autenticado.');
      return;
    }

    if (indicios.length === 0) {
      setError('Debe agregar al menos un indicio.');
      return;
    }

    setGuardando(true);
    setError('');

    try {
      const body = {
        idEstadoExpediente: 1,
        idEstadoRegistro: 1,
        idEstadoIndicio: 1,
        indicios,
      };


      const resp = await crearExpediente(body);

      if (resp?.success) {
        setTimeout(() => {
          setGuardando(false);
          setIndicios([]);
          setNuevoIndicio(INDICIO_INICIAL);
          setMostrarModal(false);

          toast.current?.show({
            severity: 'success',
            summary: 'Expediente creado',
            detail: resp.message || 'El expediente se creó correctamente.',
            life: 2000,
          });
        }, 2500);
      } else {
        const msg =
          resp?.message || 'No fue posible crear el expediente.';
        setError(msg);
        toast.current?.show({
          severity: 'error',
          summary: 'Error',
          detail: msg,
          life: 3000,
        });
        setGuardando(false);
      }
    } catch (err: any) {
      console.error('Error al crear expediente:', err);

      const msg =
        err?.response?.data?.message ??
        err.message ??
        'Error de conexión con el servidor';

      setError(msg);

      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: msg,
        life: 4000,
      });

      setGuardando(false);
    }
  };

  return (
    <div className="p-3">
      <Toast ref={toast} />

      <div className="flex justify-content-between align-items-center mb-3">
        <h2>Nuevo expediente</h2>
        <Button
          label="Volver a expedientes"
          icon="pi pi-arrow-left"
          className="p-button-text"
          onClick={() => navigate('/expedientes')}
        />
      </div>

      <ExpedienteCreateHeaderCard fecha={fechaActual} usuario={usuario} />

      <IndiciosCreateCard
        indicios={indicios}
        error={error}
        guardando={guardando}
        onAgregar={abrirModal}
        onEliminar={handleEliminarIndicio}
        onGuardarExpediente={handleGuardarExpediente}
      />

      <IndicioCrearDialog
        visible={mostrarModal}
        indicio={nuevoIndicio}
        error={error}
        onChangeCampo={handleChangeNuevo}
        onHide={cerrarModal}
        onGuardar={handleAgregarIndicio}
      />

      {guardando && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <div
            className="surface-card p-4 border-round shadow-2 flex flex-column align-items-center"
            style={{ minWidth: '260px' }}
          >
            <ProgressSpinner style={{ width: '40px', height: '40px' }} />
            <span className="mt-3">Guardando expediente...</span>
          </div>
        </div>
      )}
    </div>
  );
}
