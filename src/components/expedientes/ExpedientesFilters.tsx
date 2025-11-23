import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';

interface Props {
  fechaDesde: Date | null;
  fechaHasta: Date | null;
  esTecnico: boolean;
  onFechaDesdeChange: (value: Date | null) => void;
  onFechaHastaChange: (value: Date | null) => void;
  onBuscar: () => void;
  cargando: boolean;
  onNuevo: () => void;
}

export const ExpedientesFilters: React.FC<Props> = ({
  fechaDesde,
  fechaHasta,
  esTecnico,
  onFechaDesdeChange,
  onFechaHastaChange,
  onBuscar,
  cargando,
  onNuevo,
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-3">
      <div className="flex flex-column">
        <label htmlFor="fechaDesde" className="mb-1">
          Fecha desde
        </label>
        <Calendar
          id="fechaDesde"
          value={fechaDesde}
          onChange={(e) => onFechaDesdeChange(e.value as Date | null)}
          dateFormat="dd/mm/yy"
          showIcon
        />
      </div>

      <div className="flex flex-column">
        <label htmlFor="fechaHasta" className="mb-1">
          Fecha hasta
        </label>
        <Calendar
          id="fechaHasta"
          value={fechaHasta}
          onChange={(e) => onFechaHastaChange(e.value as Date | null)}
          dateFormat="dd/mm/yy"
          showIcon
        />
      </div>

      <div className="flex flex-column justify-content-end">
        <Button
          label="Buscar expedientes"
          icon="pi pi-search"
          onClick={onBuscar}
          loading={cargando}
        />
      </div>

      <div className="flex flex-column justify-content-end">
        {esTecnico && (
            <Button
              label="Nuevo expediente"
              icon="pi pi-plus"
              onClick={onNuevo}
            />
          )
        }
      </div>
    </div>
  );
};
