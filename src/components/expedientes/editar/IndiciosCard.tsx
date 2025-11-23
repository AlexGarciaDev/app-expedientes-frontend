import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import type { IndicioEdit } from '../../../types/expedientes/expediente';

interface Props {
  indicios: IndicioEdit[];
  esTecnico: boolean;
  esCoordinador: boolean;
  error: string;
  guardando: boolean;
  onAgregar: () => void;
  onEditar: (rowIndex: number) => void;
  onEliminarRestaurar: (rowIndex: number) => void;
  onGuardarCambios: () => void;
  onAbrirRevisionCoordinador: () => void;
}

export const IndiciosCard: React.FC<Props> = ({
  indicios,
  esTecnico,
  esCoordinador,
  error,
  guardando,
  onAgregar,
  onEditar,
  onEliminarRestaurar,
  onGuardarCambios,
  onAbrirRevisionCoordinador,
}) => {
  return (
    <Card title="Indicios" className="mt-3">
      <div className="mb-3 flex justify-content-between align-items-center">
        {esTecnico && <span>Edite, agregue o marque para eliminar los indicios.</span>}
        {esTecnico && (
          <Button
            label="Agregar indicio"
            icon="pi pi-plus"
            onClick={onAgregar}
          />
        )}
        {esCoordinador && (
          <span>Verifique los datos ingresados en indicios.</span>
        )}
      </div>

      <DataTable
        value={indicios}
        emptyMessage="No hay indicios registrados."
        responsiveLayout="scroll"
        rowClassName={(data: IndicioEdit) => {
          if (data.eliminado) return 'p-disabled';
          return '';
        }}
      >
        <Column field="descripcionObjeto" header="Descripción" />
        <Column field="color" header="Color" />
        <Column field="tamano" header="Tamaño" />
        <Column field="peso" header="Peso" />
        <Column field="ubicacion" header="Ubicación" />
        <Column
          header="Acciones"
          body={(_, options) => {
            const ind = indicios[options.rowIndex];
            const estaEliminado = ind?.eliminado;
            return (
              <div className="flex gap-2">
                {esTecnico && (
                  <Button
                    icon="pi pi-pencil"
                    className="p-button-rounded p-button-text"
                    tooltip="Editar indicio"
                    onClick={() => onEditar(options.rowIndex)}
                    disabled={estaEliminado}
                  />
                )}

                {esTecnico && (
                  <Button
                    icon={estaEliminado ? 'pi pi-undo' : 'pi pi-trash'}
                    className={
                      estaEliminado
                        ? 'p-button-rounded p-button-text'
                        : 'p-button-rounded p-button-text p-button-danger'
                    }
                    tooltip={
                      estaEliminado ? 'Restaurar indicio' : 'Eliminar indicio'
                    }
                    onClick={() => onEliminarRestaurar(options.rowIndex)}
                  />
                )}
              </div>
            );
          }}
          style={{ width: '10rem' }}
        />
      </DataTable>

      {error && (
        <div className="p-error mt-2" style={{ fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <div className="mt-3 flex justify-content-end">
        {esTecnico && (
          <Button
            label="Guardar cambios"
            icon="pi pi-save"
            onClick={onGuardarCambios}
            loading={guardando}
          />
        )}

        {esCoordinador && (
          <Button
            label="Revisar expediente (aprobar/rechazar)"
            icon="pi pi-save"
            onClick={onAbrirRevisionCoordinador}
            loading={guardando}
          />
        )}
      </div>
    </Card>
  );
};
