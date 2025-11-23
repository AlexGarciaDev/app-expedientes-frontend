import api from './client';
import type { ListExpedientesResponse, DetalleResponse, IndicioEdit,IndicioCrear } from '../types/expedientes/expediente';

export interface ListarExpedientesParams {
  idUsuario: number | null;
  fechaDesde?: string;
  fechaHasta?: string;
}

export async function listarExpedientes(
  params: ListarExpedientesParams,
): Promise<ListExpedientesResponse> {
  const resp = await api.get<ListExpedientesResponse>('/expedientes', { params });
  return resp.data;
}

interface ApiBaseResponse {
  success: boolean;
  message?: string;
  [key: string]: any;
}

export interface EnviarRevisionPayload {
  idExpediente: number;
  idEstadoRevision: number;
  comentario: string;
}


// ---------------------------------------------
// OBTENER DETALLE DE EXPEDIENTE
// ---------------------------------------------
export async function obtenerExpedienteDetalle(id: number) {
  const resp = await api.get(`/expedientes/${id}`);
  return resp.data as DetalleResponse;
}

// ---------------------------------------------
// GUARDAR INDICIOS (CREAR / EDITAR / BORRAR)
// ---------------------------------------------
export async function guardarIndiciosExpediente(
  idExpediente: number,
  indicios: IndicioEdit[]
) {
  const resp = await api.put(`/expedientes/${idExpediente}/indicios`, {
    indicios,
  });

  return resp.data;
}

// ---------------------------------------------
// ENVIAR A REVISIÓN (TÉCNICO)
// ---------------------------------------------
export async function enviarExpedienteRevision(payload: {
  idExpediente: number;
  idEstadoRevision: number; // normalmente 2 = EN_REVISION
  comentario: string;
}) {
  const resp = await api.post('/expedientes/enviar-revision', payload);
  return resp.data;
}




export type AccionIndicioApi = 'N' | 'U' | 'D';

export interface IndicioCambiosPayload {
  idIndicio: number | null;
  accion: 'N' | 'U' | 'D';
  descripcionObjeto?: string;
  color?: string;
  tamano?: string;
  peso?: number | null;
  ubicacion?: string;
}

export interface GuardarCambiosExpedientePayload {
  idExpediente: number;
  idEstadoExpedienteNuevo: number;
  idEstadoRegistroNuevo: number;
  idEstadoIndicioActivo: number;
  idEstadoIndicioEliminado: number;
  indicios: IndicioCambiosPayload[];
}
/**
 * Guardar altas / modificaciones / bajas de indicios
 * Endpoint de ejemplo: POST /expedientes/guardar-indicios
 * Ajusta la URL y método (POST/PUT) según tu backend real.
 */
export async function guardarCambiosExpediente(
  payload: {
        idExpediente: number,
        idEstadoExpedienteNuevo: number, // o expediente.IdEstadoExpediente si aplica
        idEstadoRegistroNuevo: number,
        idEstadoIndicioActivo: number,
        idEstadoIndicioEliminado: number,
        indicios: object,
      },
): Promise<ApiBaseResponse> {
  const resp = await api.put<ApiBaseResponse>(
    '/expedientes', // <-- CAMBIA AQUÍ si tu endpoint es otro
    payload,
  );
  return resp.data;
}


// ---------------------------------------------
// REVISIÓN DEL COORDINADOR: APROBAR / RECHAZAR
// ---------------------------------------------
export async function resolverRevisionExpediente(payload: {
  idExpediente: number;
  idEstadoExpedienteNuevo: number;
  comentario: string;
}) {
  const resp = await api.post('/expedientes/resolver-expediente', payload);
  return resp.data;
}


// =========================================================
// CREAR EXPEDIENTE (CreatePage)
// =========================================================

export interface CrearExpedientePayload {
  idEstadoExpediente: number;
  idEstadoRegistro: number;
  idEstadoIndicio: number;
  indicios: IndicioCrear[];
}

export async function crearExpediente(
  payload: CrearExpedientePayload,
): Promise<ApiBaseResponse> {
  const resp = await api.post<ApiBaseResponse>('/expedientes', payload);
  return resp.data;
}