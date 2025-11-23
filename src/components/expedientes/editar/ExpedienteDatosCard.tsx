import { Card } from 'primereact/card';
import type { Usuario } from '../../../types/auth';

interface ExpedienteDetalle {
  IdExpediente: number;
  CodigoExpediente: string;
  FechaCreacion: string;
  EstadoExpediente: string;
  NombreDepartamento: string;
  NombreMunicipio: string;
  NombreSede: string;
}

interface Props {
  expediente: ExpedienteDetalle;
  usuario: Usuario | null;
  formatFecha: (iso: string) => string;
}

export const ExpedienteDatosCard: React.FC<Props> = ({
  expediente,
  usuario,
  formatFecha,
}) => {
  return (
    <Card title="Datos del expediente">
      <div className="grid">
        <div className="col-12 md:col-4">
          <span className="block font-semibold mb-1">Código</span>
          <span>{expediente.CodigoExpediente}</span>
        </div>

        <div className="col-12 md:col-4">
          <span className="block font-semibold mb-1">Fecha de creación</span>
          <span>{formatFecha(expediente.FechaCreacion)}</span>
        </div>

        <div className="col-12 md:col-4">
          <span className="block font-semibold mb-1">Estado</span>
          <span>{expediente.EstadoExpediente}</span>
        </div>

        <div className="col-12 md:col-4 mt-3">
          <span className="block font-semibold mb-1">Departamento</span>
          <span>{expediente.NombreDepartamento}</span>
        </div>

        <div className="col-12 md:col-4 mt-3">
          <span className="block font-semibold mb-1">Municipio</span>
          <span>{expediente.NombreMunicipio}</span>
        </div>

        <div className="col-12 md:col-4 mt-3">
          <span className="block font-semibold mb-1">Sede</span>
          <span>{expediente.NombreSede}</span>
        </div>

        <div className="col-12 mt-3">
          <span className="block font-semibold mb-1">Usuario en sesión</span>
          <span>{usuario?.NombreCompleto ?? usuario?.Usuario}</span>
        </div>
      </div>
    </Card>
  );
};
