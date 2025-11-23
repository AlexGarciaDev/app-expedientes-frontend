export interface Expediente {
  IdExpediente: number;
  CodigoExpediente: string;
  FechaCreacion: string;
  FechaUltimaActualizacion?: string;
  IdUsuario: number;
  Usuario: string;
  NombreCompleto: string;
  NombreDepartamento: string;
  NombreMunicipio: string;
  NombreSede: string;
  EstadoExpediente: string;
  CantidadIndicios: number;
}

export interface ListExpedientesResponse {
  success: boolean;
  data?: {
    expedientes: Expediente[];
  };
  message?: string;
}

export interface ListarExpedientesParams {
  idUsuario: number | null;
  fechaDesde?: string;
  fechaHasta?: string;
}



// Creación de expedientes
export interface Expediente {
  IdExpediente: number;
  CodigoExpediente: string;
  FechaCreacion: string;
  FechaUltimaActualizacion?: string;
  IdUsuario: number;
  Usuario: string;
  NombreCompleto: string;
  NombreDepartamento: string;
  NombreMunicipio: string;
  NombreSede: string;
  EstadoExpediente: string;
  CantidadIndicios: number;
}

export interface ListExpedientesResponse {
  success: boolean;
  data?: {
    expedientes: Expediente[];
  };
  message?: string;
}

// Indicio usado para CREAR expediente
export interface IndicioCrear {
  descripcionObjeto: string;
  color: string;
  tamano: string;
  peso: string;
  ubicacion: string;
}


export interface IndicioDetalleApi {
  IdIndicio: number;
  DescripcionObjeto: string;
  Color: string;
  Tamano: string;
  Peso: string;
  Ubicacion: string;
  IdEstado: number;
  EstadoIndicio: string;
}

// ACCIONES: N = nuevo, U = update, D = delete
export type AccionIndicio = 'N' | 'U' | 'D' | null;

export interface IndicioEdit {
  IdIndicio?: number | null;

  descripcionObjeto: string;
  color: string;
  tamano: string;
  peso: string;
  ubicacion: string;

  accion?: AccionIndicio;
  eliminado?: boolean;
}



// Interface de historial de expedientes.
export interface HistorialItem {
  idHistorial: number;
  idExpediente: number;
  idEstadoExpediente: number;
  estadoExpediente: string;
  tipoAccion: string;
  descripcionAccion: string | null;
  idUsuarioAccion: number;
  usuarioAccion: string;
  nombreUsuarioAccion: string;
  fechaAccion: string;
}


export interface ExpedienteDetalle {
  IdExpediente: number;
  CodigoExpediente: string;
  FechaCreacion: string;
  EstadoExpediente: string;
  NombreDepartamento: string;
  NombreMunicipio: string;
  NombreSede: string;
}


export interface DetalleResponse {
  success: boolean;
  data?: {
    expediente: ExpedienteDetalle;
    indicios: IndicioDetalleApi[];
  };
  message?: string;
}