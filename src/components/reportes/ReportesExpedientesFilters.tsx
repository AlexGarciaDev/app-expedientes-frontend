import { Card } from 'primereact/card';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';

interface EstadoOption {
  label: string;
  value: number | null;
}

interface Props {
  fechaDesde: Date | null;
  fechaHasta: Date | null;
  estado: number | null;
  cargando: boolean;
  onFechaDesdeChange: (d: Date | null) => void;
  onFechaHastaChange: (d: Date | null) => void;
  onEstadoChange: (e: number | null) => void;
  onGenerar: () => void;
}

export const estadoOptions: EstadoOption[] = [
  { label: 'Todos', value: null },
  { label: 'Creado/Borrador', value: 1 },
  { label: 'En revisión', value: 2 },
  { label: 'Aprobado', value: 4 },
  { label: 'Rechazado', value: 3 }
];

export const ReportesExpedientesFilters: React.FC<Props> = ({
  fechaDesde,
  fechaHasta,
  estado,
  cargando,
  onFechaDesdeChange,
  onFechaHastaChange,
  onEstadoChange,
  onGenerar
}) => {
  return (
    <Card title="Filtros de búsqueda" className="mb-3">
      <div className="grid">
        <div className="col-12 md:col-3">
          <label className="block mb-1">Fecha desde</label>
          <Calendar
            value={fechaDesde}
            onChange={(e) => onFechaDesdeChange(e.value as Date | null)}
            dateFormat="dd/mm/yy"
            showIcon
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-3">
          <label className="block mb-1">Fecha hasta</label>
          <Calendar
            value={fechaHasta}
            onChange={(e) => onFechaHastaChange(e.value as Date | null)}
            dateFormat="dd/mm/yy"
            showIcon
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-3">
          <label className="block mb-1">Estado expediente</label>
          <Dropdown
            value={estado}
            options={estadoOptions}
            onChange={(e) => onEstadoChange(e.value)}
            optionLabel="label"
            optionValue="value"
            placeholder="Seleccione estado"
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-3 flex align-items-end">
          <Button
            label="Generar PDF"
            icon="pi pi-file-pdf"
            className="w-full"
            loading={cargando}
            onClick={onGenerar}
          />
        </div>
      </div>
    </Card>
  );
};
