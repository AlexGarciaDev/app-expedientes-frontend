import api from './client';

export interface ReporteExpedientesParams {
  fechaDesde?: string;
  fechaHasta?: string;
  idEstadoExpediente?: number;
  idUsuario?: number;
}

export interface ReportePdfResponse {
  success: boolean;
  message?: string;
  pdfBase64?: string;
}

export async function generarReporteExpedientes(
  params: ReporteExpedientesParams
): Promise<ReportePdfResponse> {
  const resp = await api.get(
    '/reportes/expedientes',
    { params }
  );

  return resp.data as ReportePdfResponse;
}
