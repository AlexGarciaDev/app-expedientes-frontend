import { Card } from 'primereact/card';
import type { Usuario } from '../../../types/auth';

interface Props {
  fecha: Date;
  usuario: Usuario | null;
}

function formatFecha(fecha: Date): string {
  const d = fecha.getDate().toString().padStart(2, '0');
  const m = (fecha.getMonth() + 1).toString().padStart(2, '0');
  const y = fecha.getFullYear().toString();
  return `${d}/${m}/${y}`;
}

export const ExpedienteCreateHeaderCard: React.FC<Props> = ({ fecha, usuario }) => {
  return (
    <Card title="Datos del expediente">
      <div className="grid">
        <div className="col-12 md:col-4">
          <span className="block font-semibold mb-1">Fecha de creación</span>
          <span>{formatFecha(fecha)}</span>
        </div>

        <div className="col-12 md:col-8">
          <span className="block font-semibold mb-1">Ubicación del usuario</span>
          <div>
            <span>
              Departamento:{' '}
              <strong>{(usuario as any)?.Departamento ?? 'No disponible'}</strong>
            </span>
            <br />
            <span>
              Municipio:{' '}
              <strong>{(usuario as any)?.Municipio ?? 'No disponible'}</strong>
            </span>
            <br />
            <span>
              Sede:{' '}
              <strong>{(usuario as any)?.Sede ?? 'No disponible'}</strong>
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
