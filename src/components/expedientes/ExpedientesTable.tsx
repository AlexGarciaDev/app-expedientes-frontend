import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import type { Expediente } from '../../types/expedientes/expediente';

interface Props {
  expedientes: Expediente[];
  cargando: boolean;
  buscado: boolean;
  esTecnico: boolean;
  esCoordinador: boolean;
  onEditar: (expediente: Expediente) => void;
  onEnviarRevision: (expediente: Expediente) => void;
  onVerificaCod: (expediente: Expediente) => void;
  onVerHistorial: (expediente: Expediente) => void;
}

export const ExpedientesTable: React.FC<Props> = ({
  expedientes,
  cargando,
  buscado,
  esTecnico,
  esCoordinador,
  onEditar,
  onEnviarRevision,
  onVerificaCod,
  onVerHistorial,
}) => {
  const accionesBodyTemplate = (rowData: Expediente) => {
  const estado = rowData.EstadoExpediente ?? '';

  // Solo para TECNICO (no puede tocar EN_REVISION ni APROBADO)
  const estadosBloqueadosTecnico = ['EN_REVISION', 'APROBADO'];
  const yaBloqueadoTecnico = estadosBloqueadosTecnico.includes(estado);

  const puedeAprobarRechazar = estado === 'EN_REVISION';
  const puedeRevisarCoord = esCoordinador && puedeAprobarRechazar;

  return (
    <div className="flex gap-2">
      {esTecnico && (
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-text"
          tooltip="Editar"
          onClick={() => !yaBloqueadoTecnico && onEditar(rowData)}
          disabled={yaBloqueadoTecnico}
        />
      )}

      {esTecnico && (
        <Button
          icon="pi pi-send"
          className="p-button-rounded p-button-text"
          tooltip={
            yaBloqueadoTecnico
              ? 'El expediente ya está en revisión o aprobado.'
              : 'Enviar a revisión'
          }
          onClick={() => !yaBloqueadoTecnico && onEnviarRevision(rowData)}
          disabled={yaBloqueadoTecnico}
        />
      )}

      {puedeRevisarCoord && (
        <Button
          icon="pi pi-check-circle"
          className="p-button-rounded p-button-text"
          tooltip="Revisar expediente"
          onClick={() => onVerificaCod(rowData)}   // ← sin !yaEnRevision
        />
      )}

       {/* TODOS: Ver historial */}
        <Button
          icon="pi pi-clock"
          className="p-button-rounded p-button-text"
          tooltip="Ver historial de cambios"
          onClick={() => onVerHistorial(rowData)}
        />
    </div>
  );
};

  return (
    <DataTable
      value={expedientes}
      paginator
      rows={10}
      rowsPerPageOptions={[10, 20, 50]}
      loading={cargando}
      emptyMessage={
        buscado
          ? 'No se encontraron expedientes con los filtros seleccionados.'
          : 'Presione "Buscar expedientes" para cargar la información.'
      }
      dataKey="IdExpediente"
      responsiveLayout="scroll"
    >
      <Column
        header="Acciones"
        body={accionesBodyTemplate}
        style={{ width: '10rem' }}
      />
      <Column
        field="CodigoExpediente"
        header="Código"
        style={{ minWidth: '12rem' }}
      />
      <Column
        field="NombreDenunciante"
        header="Denunciante"
        style={{ minWidth: '12rem' }}
      />
      <Column
        field="FechaCreacion"
        header="Fecha creación"
        style={{ minWidth: '10rem' }}
      />
      <Column
        field="EstadoExpediente"
        header="Estado"
        style={{ minWidth: '8rem' }}
      />
      <Column
        field="NombreDepartamento"
        header="Departamento"
        style={{ minWidth: '10rem' }}
      />
      <Column
        field="NombreMunicipio"
        header="Municipio"
        style={{ minWidth: '10rem' }}
      />
      <Column
        field="NombreSede"
        header="Sede"
        style={{ minWidth: '10rem' }}
      />
      <Column
        field="CantidadIndicios"
        header="# Indicios"
        style={{ width: '6rem', textAlign: 'right' }}
      />
      
    </DataTable>
  );
};
