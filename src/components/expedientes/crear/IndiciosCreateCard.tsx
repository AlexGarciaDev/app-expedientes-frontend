import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import type { IndicioCrear } from '../../../types/expedientes/expediente';

interface Props {
  indicios: IndicioCrear[];
  error: string;
  guardando: boolean;
  onAgregar: () => void;
  onEliminar: (index: number) => void;
  onGuardarExpediente: () => void;
}

export const IndiciosCreateCard: React.FC<Props> = ({
  indicios,
  error,
  guardando,
  onAgregar,
  onEliminar,
  onGuardarExpediente,
}) => {
  return (
    <Card title="Indicios" className="mt-3">
      <div className="mb-3 flex justify-content-between align-items-center">
        <span>Listado de indicios asociados al expediente.</span>
        <Button label="Agregar indicio" icon="pi pi-plus" onClick={onAgregar} />
      </div>

      <DataTable
        value={indicios}
        emptyMessage="No se han agregado indicios."
        responsiveLayout="scroll"
      >
        <Column field="descripcionObjeto" header="Descripción" />
        <Column field="color" header="Color" />
        <Column field="tamano" header="Tamaño" />
        <Column field="peso" header="Peso" />
        <Column field="ubicacion" header="Ubicación" />
        
        <Column
          header="Acciones"
          body={(_, options) => (
            <Button
              icon="pi pi-trash"
              className="p-button-text p-button-danger"
              onClick={() => onEliminar(options.rowIndex)}
            />
          )}
          style={{ width: '6rem' }}
        />
        
      </DataTable>

      {error && (
        <div className="p-error mt-2" style={{ fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <div className="mt-3 flex justify-content-end">
        <Button
          label="Guardar expediente"
          icon="pi pi-save"
          onClick={onGuardarExpediente}
          loading={guardando}
          disabled={indicios.length === 0}
        />
      </div>
    </Card>
  );
};
