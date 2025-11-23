export interface Usuario {
  IdUsuario: number;
  Usuario: string;
  NombreCompleto: string;
  Email?: string | null;
  IdRol: number;
  Departamento?: string;
  Municipio?: string;
  Sede?: string;
}

export interface LoginApiResponse {
  success: boolean;
  data?: {
    token: string;
    expiresAt: string;
    usuario: Usuario;
  };
  message?: string;
}
