export interface ApiBaseResponse {
  success: boolean;
  message?: string;
  [key: string]: any;
}