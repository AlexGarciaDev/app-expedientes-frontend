import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { useAuth } from '../context/AuthContext';
import type { Expediente } from '../types/expedientes/expediente';
import { ExpedientesFilters } from '../components/expedientes/ExpedientesFilters';
import { ExpedientesTable } from '../components/expedientes/ExpedientesTable';
import { EnviarRevisionDialog } from '../components/expedientes/EnviarRevisionDialog';
import type { HistorialItem } from '../types/expedientes/expediente';
import api from '../api/client';
import {
  listarExpedientes,
  enviarExpedienteRevision,
} from '../api/expedientes.service';
import { formatDateParam, formatFechaHora } from '../utils/date';

export default function ExpedientesListPage() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useRef<Toast>(null);

  // roles
  const rol = usuario?.IdRol ?? 0;
  const esTecnico = rol === 1;
  const esCoordinador = rol === 2;

  // filtros y datos
  const [fechaDesde, setFechaDesde] = useState<Date | null>(null);
  const [fechaHasta, setFechaHasta] = useState<Date | null>(null);
  const [expedientes, setExpedientes] = useState<Expediente[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string>('');
  const [buscado, setBuscado] = useState(false);

  // modal enviar a revisión
  const [mostrarModalRevision, setMostrarModalRevision] = useState(false);
  const [expedienteRevision, setExpedienteRevision] = useState<Expediente | null>(null);
  const [comentarioRevision, setComentarioRevision] = useState(
    'Se remite para revisión por parte del tecnico.',
  );
  const [enviandoRevision, setEnviandoRevision] = useState(false);

  const [mostrarModalHistorial, setMostrarModalHistorial] = useState(false);
  const [expedienteHistorial, setExpedienteHistorial] = useState<Expediente | null>(null);
  const [historial, setHistorial] = useState<HistorialItem[]>([]);
  const [cargandoHistorial, setCargandoHistorial] = useState(false);

  const abrirModalRevision = (expediente: Expediente) => {
    setExpedienteRevision(expediente);
    setComentarioRevision('Se remite para revisión por parte del tecnico.');
    setMostrarModalRevision(true);
  };

  const cerrarModalRevision = () => {
    setMostrarModalRevision(false);
    setExpedienteRevision(null);
    setComentarioRevision('Se remite para revisión por parte del tecnico.');
  };

  const handleBuscar = async () => {
    if (!usuario) return;
    setError('');
    setCargando(true);

    try {
      const resp = await listarExpedientes({
        idUsuario: esCoordinador ? null : usuario.IdUsuario,
        fechaDesde: formatDateParam(fechaDesde),
        fechaHasta: formatDateParam(fechaHasta),
      });

      if (resp.success && resp.data) {
        setExpedientes(resp.data.expedientes);
      } else {
        setExpedientes([]);
        setError(resp.message || 'No fue posible obtener los expedientes');
      }
    } catch (err: any) {
      console.error('Error al listar expedientes:', err);
      const msg =
        err?.response?.data?.message ??
        err.message ??
        'Error de conexión con el servidor';
      setError(msg);
      setExpedientes([]);
    } finally {
      setCargando(false);
      setBuscado(true);
    }
  };

  const handleEditar = (expediente: Expediente) => {
    navigate(`/expedientes/${expediente.IdExpediente}`);
  };

  const handleEnviarRevision = async () => {
    if (!expedienteRevision) return;

    const comentario = comentarioRevision.trim();
    if (!comentario) {
      toast.current?.show({
        severity: 'warn',
        summary: 'Comentario requerido',
        detail: 'Debe ingresar un comentario para enviar a revisión.',
        life: 3000,
      });
      return;
    }

    setEnviandoRevision(true);

    try {
      const resp = await enviarExpedienteRevision({
        idExpediente: expedienteRevision.IdExpediente,
        idEstadoRevision: 2, // EN_REVISION
        comentario,
      });

      if (resp?.success) {
        toast.current?.show({
          severity: 'success',
          summary: 'Enviado a revisión',
          detail:
            resp.message || 'El expediente fue enviado a revisión correctamente.',
          life: 2500,
        });

        cerrarModalRevision();
        await handleBuscar();
      } else {
        const msg =
          resp?.message || 'No fue posible enviar el expediente a revisión.';
        toast.current?.show({
          severity: 'error',
          summary: 'Error',
          detail: msg,
          life: 3500,
        });
      }
    } catch (err: any) {
      console.error('Error al enviar a revisión:', err);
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
      setEnviandoRevision(false);
    }
  };

  const handleVerHistorial = async (expediente: Expediente) => {
    setExpedienteHistorial(expediente);
    setMostrarModalHistorial(true);
    setCargandoHistorial(true);
    setHistorial([]);

    try {
      const resp = await api.get(`/expedientes/${expediente.IdExpediente}/historial`);

      if (resp.data?.success) {
        const items: HistorialItem[] = resp.data.data?.historial ?? [];
        setHistorial(items);
      } else {
        const msg =
          resp.data?.message || 'No fue posible obtener el historial del expediente.';
        toast.current?.show({
          severity: 'warn',
          summary: 'Sin datos',
          detail: msg,
          life: 3000,
        });
      }
    } catch (err: any) {
      console.error('Error al obtener historial:', err);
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
      setCargandoHistorial(false);
    }
  };

  const cerrarModalHistorial = () => {
    setMostrarModalHistorial(false);
    setExpedienteHistorial(null);
    setHistorial([]);
  }

  return (
    <div className="p-3">
      <Toast ref={toast} />

      {/* Encabezado + usuario */}
      <div className="flex justify-content-between align-items-center mb-3">
        <h2>Expedientes</h2>
        <div className="flex align-items-center gap-2">
          <span>{usuario?.NombreCompleto ?? usuario?.Usuario}</span>
          <Button
            label="Salir"
            icon="pi pi-sign-out"
            className="p-button-text p-button-danger"
            onClick={logout}
          />
        </div>
      </div>

      {/* Filtros y acciones */}
      <ExpedientesFilters
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        esTecnico={esTecnico}
        onFechaDesdeChange={setFechaDesde}
        onFechaHastaChange={setFechaHasta}
        onBuscar={handleBuscar}
        cargando={cargando}
        onNuevo={() => navigate('/expedientes/nuevo')}
      />

      {error && (
        <div className="p-error mt-2" style={{ fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      {/* Tabla de expedientes */}
      <div className="card">
        <ExpedientesTable
          expedientes={expedientes}
          cargando={cargando}
          buscado={buscado}
          esTecnico={esTecnico}
          esCoordinador={esCoordinador}
          onEditar={handleEditar}
          onEnviarRevision={abrirModalRevision}
          onVerificaCod={handleEditar}
          onVerHistorial={handleVerHistorial}
        />
      </div>

      {/* Modal enviar a revisión */}
      <EnviarRevisionDialog
        visible={mostrarModalRevision}
        expediente={expedienteRevision}
        comentario={comentarioRevision}
        onComentarioChange={setComentarioRevision}
        onHide={cerrarModalRevision}
        onSubmit={handleEnviarRevision}
        loading={enviandoRevision}
      />


      <Dialog
        header="Historial de expediente"
        visible={mostrarModalHistorial}
        style={{ width: '800px', maxWidth: '95vw' }}
        modal
        onHide={cerrarModalHistorial}
      >
        <div className="mb-3">
          {expedienteHistorial ? (
            <>
              <p>
                Expediente:{' '}
                <strong>{expedienteHistorial.CodigoExpediente}</strong>
              </p>
              <p>
                Estado actual:{' '}
                <strong>{expedienteHistorial.EstadoExpediente}</strong>
              </p>
            </>
          ) : (
            <p>No se ha seleccionado un expediente.</p>
          )}
        </div>

        {cargandoHistorial && (
          <div className="flex align-items-center justify-content-center" style={{ minHeight: '120px' }}>
            <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem' }} />
          </div>
        )}

        {!cargandoHistorial && historial.length === 0 && (
          <p>No hay registros de historial para este expediente.</p>
        )}

        {!cargandoHistorial && historial.length > 0 && (
          <DataTable
            value={historial}
            responsiveLayout="scroll"
            size="small"
          >
            <Column
              header="#"
              body={(_, options) => options.rowIndex + 1}
              style={{ width: '3rem' }}
            />
            <Column
              field="fechaAccion"
              header="Fecha / hora"
              body={(row: HistorialItem) => formatFechaHora(row.fechaAccion)}
              style={{ width: '10rem' }}
            />
            <Column field="estadoExpediente" header="Estado" style={{ width: '8rem' }} />
            <Column field="tipoAccion" header="Acción" style={{ width: '8rem' }} />
            <Column field="usuarioAccion" header="Usuario" style={{ width: '10rem' }} />
            <Column
              field="descripcionAccion"
              header="Descripción"
            />
          </DataTable>
        )}
      </Dialog>

    </div>
  );
}
