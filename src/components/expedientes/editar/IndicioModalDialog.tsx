import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import type { IndicioEdit } from '../../../types/expedientes/expediente';

interface Props {
  visible: boolean;
  indiceEditando: number | null;
  indicio: IndicioEdit;
  error: string;
  onChangeCampo: (campo: keyof IndicioEdit, valor: any) => void;
  onHide: () => void;
  onGuardar: () => void;
}

export const IndicioModalDialog: React.FC<Props> = ({
  visible,
  indiceEditando,
  indicio,
  error,
  onChangeCampo,
  onHide,
  onGuardar,
}) => {
  return (
    <Dialog
      header={indiceEditando === null ? 'Agregar indicio' : 'Editar indicio'}
      visible={visible}
      style={{ width: '700px', maxWidth: '95vw' }}
      modal
      onHide={onHide}
    >
      <div className="grid">
        <div className="col-12">
          <label className="block mb-1">Descripción del objeto*</label>
          <InputTextarea
            value={indicio.descripcionObjeto}
            onChange={(e) => onChangeCampo('descripcionObjeto', e.target.value)}
            className="w-full"
            autoResize
            rows={3}
            maxLength={500}
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Color</label>
          <InputText
            value={indicio.color}
            onChange={(e) => onChangeCampo('color', e.target.value)}
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Tamaño</label>
          <InputText
            value={indicio.tamano}
            onChange={(e) => onChangeCampo('tamano', e.target.value)}
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Peso (kg)</label>
          <InputText
            value={indicio.peso ?? undefined}
            onChange={(e) => onChangeCampo('peso', e.target.value)}
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Ubicación</label>
          <InputText
            value={indicio.ubicacion}
            onChange={(e) => onChangeCampo('ubicacion', e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      {error && (
        <div className="p-error mt-2" style={{ fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <div className="mt-3 flex justify-content-end gap-2">
        <Button
          label="Cancelar"
          className="p-button-text"
          onClick={onHide}
        />
        <Button
          label="Guardar indicio"
          icon="pi pi-check"
          onClick={onGuardar}
        />
      </div>
    </Dialog>
  );
};
