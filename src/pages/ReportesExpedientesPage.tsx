import { useState, useRef } from 'react';
import { Toast } from 'primereact/toast';

import { useAuth } from '../context/AuthContext';

import {
  ReportesExpedientesFilters
} from '../components/reportes/ReportesExpedientesFilters';

import {
  ReportesExpedientesViewer
} from '../components/reportes/ReportesExpedientesViewer';

import {
  generarReporteExpedientes
} from '../api/reportes.service';

function formatDateParam(date: Date | null): string | undefined {
  if (!date) return undefined;
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function ReportesExpedientesPage() {
  const { usuario } = useAuth();
  const toast = useRef<Toast>(null);

  const [fechaDesde, setFechaDesde] = useState<Date | null>(null);
  const [fechaHasta, setFechaHasta] = useState<Date | null>(null);
  const [estado, setEstado] = useState<number | null>(null);

  const [cargando, setCargando] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleGenerarReporte = async () => {
    setCargando(true);
    setPdfUrl(null);

    try {
      const fDesde = formatDateParam(fechaDesde);
      const fHasta = formatDateParam(fechaHasta);

      const params: any = {};

      if (fDesde) params.fechaDesde = fDesde;
      if (fHasta) params.fechaHasta = fHasta;
      if (estado !== null) params.idEstadoExpediente = estado;
      if (usuario?.IdUsuario) params.idUsuario = usuario.IdUsuario;

      const resp = await generarReporteExpedientes(params);

      if (resp.success && resp.pdfBase64) {
        const url = `data:application/pdf;base64,${resp.pdfBase64}`;
        setPdfUrl(url);

        toast.current?.show({
          severity: 'success',
          summary: 'Reporte generado',
          detail: resp.message || 'El reporte se generó correctamente.',
          life: 2500
        });
      } else {
        toast.current?.show({
          severity: 'warn',
          summary: 'Sin datos',
          detail: resp.message || 'No fue posible generar el reporte.',
          life: 3000
        });
      }
    } catch (err: any) {
      console.error('Error reporte:', err);
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail:
          err?.response?.data?.message ??
          err.message ??
          'Error de conexión con el servidor',
        life: 3000
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="p-3">
      <Toast ref={toast} />

      <h2 className="mb-3">Reporte de expedientes</h2>

      <ReportesExpedientesFilters
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        estado={estado}
        cargando={cargando}
        onFechaDesdeChange={setFechaDesde}
        onFechaHastaChange={setFechaHasta}
        onEstadoChange={setEstado}
        onGenerar={handleGenerarReporte}
      />

      <ReportesExpedientesViewer pdfUrl={pdfUrl} />
    </div>
  );
}
