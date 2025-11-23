import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { ProgressSpinner } from 'primereact/progressspinner';

import { useAuth } from '../context/AuthContext';
import type {
  IndicioEdit,
  AccionIndicio,
  IndicioDetalleApi,
} from '../types/expedientes/expediente';

import { ExpedienteDatosCard } from '../components/expedientes/editar/ExpedienteDatosCard';
import { IndiciosCard } from '../components/expedientes/editar/IndiciosCard';
import { IndicioModalDialog } from '../components/expedientes/editar/IndicioModalDialog';
import { RevisarExpedienteDialog } from '../components/expedientes/editar/RevisarExpedienteDialog';

import {
  obtenerExpedienteDetalle,
  guardarCambiosExpediente,
  resolverRevisionExpediente,
} from '../api/expedientes.service';

// --- Tipos locales para detalle de expediente / respuesta API ---

interface ExpedienteDetalle {
  IdExpediente: number;
  CodigoExpediente: string;
  FechaCreacion: string;
  EstadoExpediente: string;
  NombreDepartamento: string;
  NombreMunicipio: string;
  NombreSede: string;
}

interface DetalleResponse {
  success: boolean;
  data?: {
    expediente: ExpedienteDetalle;
    indicios: IndicioDetalleApi[];
  };
  message?: string;
}

function formatFecha(fechaIso: string): string {
  const d = new Date(fechaIso);
  if (Number.isNaN(d.getTime())) return fechaIso;
  const dd = d.getDate().toString().padStart(2, '0');
  const mm = (d.getMonth() + 1).toString().padStart(2, '0');
  const yy = d.getFullYear().toString();
  return `${dd}/${mm}/${yy}`;
}

export default function ExpedienteEditPage() {
  const { idExpediente } = useParams<{ idExpediente: string }>();
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const toast = useRef<Toast>(null);

  // banderas de rol
  const rol = usuario?.IdRol ?? 0;
  const esTecnico = rol === 1;
  const esCoordinador = rol === 2;

  const [expediente, setExpediente] = useState<ExpedienteDetalle | null>(null);
  const [indicios, setIndicios] = useState<IndicioEdit[]>([]);
  const [cargandoDetalle, setCargandoDetalle] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  // Modal de indicios
  const [mostrarModal, setMostrarModal] = useState(false);
  const [indiceEditando, setIndiceEditando] = useState<number | null>(null);
  const [indicioModal, setIndicioModal] = useState<IndicioEdit>({
    IdIndicio: null,
    descripcionObjeto: '',
    color: '',
    tamano: '',
    peso: '',
    ubicacion: '',
    accion: null,
    eliminado: false,
  });

  // Constantes y estado para revisión coordinador
  const ESTADO_EN_REVISION = 'EN_REVISION';
  const ID_ESTADO_APROBADO = 4;
  const ID_ESTADO_RECHAZADO = 3;

  const [mostrarModalCoord, setMostrarModalCoord] = useState(false);
  const [expedienteCoord, setExpedienteCoord] = useState<ExpedienteDetalle | null>(null);
  const [accionCoord, setAccionCoord] = useState<'APROBAR' | 'RECHAZAR'>('APROBAR');
  const [comentarioCoord, setComentarioCoord] = useState('');
  const [procesandoCoord, setProcesandoCoord] = useState(false);

  // --------------------------------------------------
  // Carga de detalle de expediente
  // --------------------------------------------------
  useEffect(() => {
    if (!idExpediente) {
      setError('No se proporcionó un id de expediente válido.');
      setCargandoDetalle(false);
      return;
    }

    const fetchDetalle = async () => {
      setCargandoDetalle(true);
      setError('');

      try {
        const resp: DetalleResponse = await obtenerExpedienteDetalle(
          Number(idExpediente),
        );

        if (resp.success && resp.data) {
          const { expediente, indicios } = resp.data;

          setExpediente(expediente);

          const indiciosEdit: IndicioEdit[] = indicios.map((i) => ({
            IdIndicio: i.IdIndicio,
            descripcionObjeto: i.DescripcionObjeto,
            color: i.Color,
            tamano: i.Tamano,
            peso: i.Peso,
            ubicacion: i.Ubicacion,
            accion: null,
            eliminado: i.IdEstado === 2, // ANULADO
          }));

          setIndicios(indiciosEdit);
        } else {
          setError(
            resp.message ||
              'No fue posible obtener el detalle del expediente.',
          );
        }
      } catch (err: any) {
        console.error('Error al obtener detalle del expediente:', err);
        const msg =
          err?.response?.data?.message ??
          err.message ??
          'Error de conexión con el servidor';
        setError(msg);
      } finally {
        setCargandoDetalle(false);
      }
    };

    fetchDetalle();
  }, [idExpediente]);

  // --------------------------------------------------
  // Helpers modal indicio (nuevo / editar)
  // --------------------------------------------------
  const abrirModalNuevo = () => {
    setError('');
    setIndiceEditando(null);
    setIndicioModal({
      IdIndicio: null,
      descripcionObjeto: '',
      color: '',
      tamano: '',
      peso: '',
      ubicacion: '',
      accion: null,
      eliminado: false,
    });
    setMostrarModal(true);
  };

  const abrirModalEditar = (rowIndex: number) => {
    const ind = indicios[rowIndex];
    if (!ind) return;
    setError('');
    setIndiceEditando(rowIndex);
    setIndicioModal({ ...ind });
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setMostrarModal(false);
  };

  const handleChangeModal = (campo: keyof IndicioEdit, valor: any) => {
    setIndicioModal((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const handleGuardarIndicioModal = () => {
    if (!indicioModal.descripcionObjeto?.trim()) {
      setError('La descripción del objeto es obligatoria.');
      return;
    }

    if (indiceEditando === null) {
      // NUEVO
      setIndicios((prev) => [
        ...prev,
        {
          ...indicioModal,
          IdIndicio: null,
          accion: 'N',
          eliminado: false,
        },
      ]);
    } else {
      // EDITAR EXISTENTE
      setIndicios((prev) =>
        prev.map((ind, idx) => {
          if (idx !== indiceEditando) return ind;

          let nuevaAccion: AccionIndicio = ind.accion ?? null;
          if (ind.IdIndicio && ind.accion !== 'N') {
            // indicio ya en BD y se edita => U
            nuevaAccion = 'U';
          }

          return {
            ...ind,
            ...indicioModal,
            accion: nuevaAccion,
          };
        }),
      );
    }

    setError('');
    setMostrarModal(false);
  };

  const handleEliminarRestaurar = (rowIndex: number) => {
    setIndicios((prev) => {
      const ind = prev[rowIndex];
      if (!ind) return prev;

      // Si es nuevo (no existe en BD), lo eliminamos definitivamente
      if (!ind.IdIndicio && ind.accion === 'N') {
        return prev.filter((_, idx) => idx !== rowIndex);
      }

      // Toggle eliminar / restaurar
      const nuevoEliminado = !ind.eliminado;

      return prev.map((item, idx) => {
        if (idx !== rowIndex) return item;
        return {
          ...item,
          eliminado: nuevoEliminado,
          accion: nuevoEliminado ? 'D' : null, // si desmarcan eliminar, queda sin acción
        };
      });
    });
  };

  // --------------------------------------------------
  // Guardar cambios de indicios (técnico)
  // --------------------------------------------------
  const handleGuardarCambios = async () => {
    if (!expediente) return;

    setGuardando(true);
    setError('');

    try {
      // Solo enviamos los indicios que tienen una acción (N, U o D)
      const indiciosParaEnviar = indicios
        .filter((ind) => ind.accion && ind.accion !== null)
        .map((ind) => {
          if (ind.accion === 'D') {
            // para borrar solo se necesita idIndicio + accion
            return {
              idIndicio: ind.IdIndicio,
              accion: 'D' as const,
            };
          }

          // N o U: enviamos todos los campos
          return {
            idIndicio: ind.IdIndicio ?? null,
            accion: ind.accion as 'N' | 'U',
            descripcionObjeto: ind.descripcionObjeto,
            color: ind.color,
            tamano: ind.tamano,
            peso: ind.peso,
            ubicacion: ind.ubicacion,
          };
        });

      const payload = {
        idExpediente: expediente.IdExpediente,
        idEstadoExpedienteNuevo: 1, // o expediente.IdEstadoExpediente si aplica
        idEstadoRegistroNuevo: 1,
        idEstadoIndicioActivo: 1,
        idEstadoIndicioEliminado: 2,
        indicios: indiciosParaEnviar,
      };

      const resp = await guardarCambiosExpediente(payload);

      console.log();

      if (resp?.success) {
        toast.current?.show({
          severity: 'success',
          summary: 'Cambios guardados',
          detail:
            resp?.message ||
            'Los datos del expediente se actualizaron correctamente.',
          life: 2500,
        });

        setTimeout(() => {
          navigate('/expedientes');
        }, 2000);
      } else {
        const msg =
          resp?.message || 'No fue posible guardar los cambios del expediente.';
        setError(msg);
        toast.current?.show({
          severity: 'error',
          summary: 'Error',
          detail: msg,
          life: 3500,
        });
      }
    } catch (err: any) {
      console.error('Error al guardar cambios del expediente:', err);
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
    } finally {
      setGuardando(false);
    }
  };

  // --------------------------------------------------
  // Revisión coordinador (aprobar / rechazar)
  // --------------------------------------------------
  const abrirModalRevisionCoordinador = (exp: ExpedienteDetalle) => {
    setExpedienteCoord(exp);
    setAccionCoord('APROBAR');
    setComentarioCoord('');
    setMostrarModalCoord(true);
  };

  const cerrarModalRevisionCoordinador = () => {
    setMostrarModalCoord(false);
    setExpedienteCoord(null);
    setComentarioCoord('');
  };

  const handleResolverRevision = async () => {
    if (!expedienteCoord) return;

    const comentario = comentarioCoord.trim();
    if (!comentario) {
      toast.current?.show({
        severity: 'warn',
        summary: 'Comentario requerido',
        detail: 'Debe ingresar un comentario para aprobar o rechazar el expediente.',
        life: 3000,
      });
      return;
    }

    setProcesandoCoord(true);

    try {
      const idEstadoExpedienteNuevo =
        accionCoord === 'APROBAR' ? ID_ESTADO_APROBADO : ID_ESTADO_RECHAZADO;

      const payload = {
        idExpediente: expedienteCoord.IdExpediente,
        idEstadoExpedienteNuevo,
        comentario,
      };

      const resp = await resolverRevisionExpediente(payload);

      console.log(resp);

      if (resp?.success) {
        setTimeout(() => {
          setProcesandoCoord(false);
          cerrarModalRevisionCoordinador();

          toast.current?.show({
            severity: 'success',
            summary:
              accionCoord === 'APROBAR'
                ? 'Expediente aprobado'
                : 'Expediente rechazado',
            detail: resp?.message || 'La acción se realizó correctamente.',
            life: 2500,
          });

          navigate('/expedientes');
        }, 2500);
      } else {
        const msg =
          resp?.message ||
          'No fue posible procesar la resolución del expediente.';
        toast.current?.show({
          severity: 'error',
          summary: 'Error',
          detail: msg,
          life: 3500,
        });
      }
    } catch (err: any) {
      console.error('Error al resolver revisión:', err);
      const msg =
        err?.response?.data?.message ??
        err.message ??
        'Error de conexión con el servidor';
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: msg,
        life: 4000,
      });
    } finally {
      setProcesandoCoord(false);
    }
  };

  // --------------------------------------------------
  // Render
  // --------------------------------------------------
  return (
    <div className="p-3">
      <Toast ref={toast} />

      <div className="flex justify-content-between align-items-center mb-3">
        <h2>Editar expediente</h2>
        <Button
          label="Volver a expedientes"
          icon="pi pi-arrow-left"
          className="p-button-text"
          onClick={() => navigate('/expedientes')}
        />
      </div>

      {cargandoDetalle && (
        <div className="flex flex-column align-items-center justify-content-center py-6">
          <ProgressSpinner style={{ width: '50px', height: '50px' }} />
          <span className="mt-3">Cargando detalle del expediente...</span>
        </div>
      )}

      {!cargandoDetalle && error && (
        <div className="p-error mb-3" style={{ fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      {!cargandoDetalle && expediente && (
        <>
          <ExpedienteDatosCard
            expediente={expediente}
            usuario={usuario}
            formatFecha={formatFecha}
          />

          <IndiciosCard
            indicios={indicios}
            esTecnico={esTecnico}
            esCoordinador={esCoordinador && expediente.EstadoExpediente === ESTADO_EN_REVISION}
            error={error}
            guardando={guardando}
            onAgregar={abrirModalNuevo}
            onEditar={abrirModalEditar}
            onEliminarRestaurar={handleEliminarRestaurar}
            onGuardarCambios={handleGuardarCambios}
            onAbrirRevisionCoordinador={() =>
              expediente && abrirModalRevisionCoordinador(expediente)
            }
          />
        </>
      )}

      {/* Modal agregar / editar indicio */}
      <IndicioModalDialog
        visible={mostrarModal}
        indiceEditando={indiceEditando}
        indicio={indicioModal}
        error={error}
        onChangeCampo={handleChangeModal}
        onHide={cerrarModal}
        onGuardar={handleGuardarIndicioModal}
      />

      {/* Modal revisión coordinador */}
      <RevisarExpedienteDialog
        visible={mostrarModalCoord}
        expediente={
          expedienteCoord && {
            CodigoExpediente: expedienteCoord.CodigoExpediente,
            EstadoExpediente: expedienteCoord.EstadoExpediente,
          }
        }
        accion={accionCoord}
        comentario={comentarioCoord}
        loading={procesandoCoord}
        onAccionChange={setAccionCoord}
        onComentarioChange={setComentarioCoord}
        onHide={cerrarModalRevisionCoordinador}
        onSubmit={handleResolverRevision}
      />

      {/* Overlay de carga al guardar */}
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
            <span className="mt-3">Guardando cambios...</span>
          </div>
        </div>
      )}
    </div>
  );
}
